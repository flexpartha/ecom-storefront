import { Component, inject, OnInit, ChangeDetectionStrategy, signal, DestroyRef } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotalAmount, selectCartIsEmpty } from '../../store/cart.selectors';
//import { selectIsAuthenticated, selectCurrentUser } from '../../store/auth/auth.selectors';
import { selectOrderSubmitting, selectOrderError } from '../../store/orders/order.selectors';
import * as OrderActions from '../../store/orders/order.actions';
import { AuthService, CustomerService } from '../../services';
import { PaymentMethod } from '../../models/enums.model';
import { CartItem, CustomerResponse } from '../../models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import * as AuthActions from '../../store/auth/auth.actions';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CheckoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private customerService = inject(CustomerService);
  private destroyRef = inject(DestroyRef);
  private authService = inject(AuthService);
  //private changeDetectorRef = inject(ChangeDetectorRef);

  cartItems$ = this.store.select(selectCartItems);
  cartTotal$ = this.store.select(selectCartTotalAmount);
  cartEmpty$ = this.store.select(selectCartIsEmpty);
  submitting$ = this.store.select(selectOrderSubmitting);
  orderError$ = this.store.select(selectOrderError);

  step = signal(1);
  selectedPayment: PaymentMethod = PaymentMethod.CREDIT_CARD;
  contactError = signal('');
  //contactLoading = false;
  contactLoading = signal(false);
  customerId = signal<number | null>(null);
  cartItemsSnapshot = signal<CartItem[]>([]);

  paymentMethods = [
    { value: PaymentMethod.CREDIT_CARD, label: 'Credit Card', icon: '💳' },
    { value: PaymentMethod.DEBIT_CARD, label: 'Debit Card', icon: '💳' },
    { value: PaymentMethod.UPI, label: 'UPI', icon: '📱' },
    { value: PaymentMethod.NET_BANKING, label: 'Net Banking', icon: '🏦' },
    { value: PaymentMethod.WALLET, label: 'Wallet', icon: '👛' },
    { value: PaymentMethod.CASH_ON_DELIVERY, label: 'Cash on Delivery', icon: '💵' }
  ];

  contactForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['']
  });

  shippingForm = this.fb.group({
    street: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zip: ['', Validators.required],
    country: ['US', Validators.required],
    notes: ['']
  });

  ngOnInit() {
    this.cartItems$
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(items => this.cartItemsSnapshot.set(items));
  }

  nextStep() {
    if (this.step() === 1) {
      if (this.contactForm.invalid) { this.contactForm.markAllAsTouched(); return; }
      this.contactLoading.set(true);
      this.contactError.set('');
      const v = this.contactForm.value;
      this.customerService.createCustomer({ firstName: v.firstName!, lastName: v.lastName!, email: v.email!, phone: v.phone || undefined })
        .pipe(
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe({
          next: (customer: CustomerResponse) => {
            if (customer?.id) {
              this.continueWithCustomer(customer);
            } else {
              this.findCustomerByEmail(v.email!);
            }
          },
          error: (err) => {
            if (err.status === 409) {
              // Customer exists — try to find by email via getAllCustomers
              this.findCustomerByEmail(v.email!, err.error?.message || 'Email already registered.');
            } else {
              this.contactError.set(err.error?.message || 'Failed to save contact info.');
              this.contactLoading.set(false);
            }
          }
        });
    } else if (this.step() === 2) {
      if (this.shippingForm.invalid) { this.shippingForm.markAllAsTouched(); return; }
      this.step.set(3);
    } else if (this.step() === 3) {
      this.step.set(4);
    }
  }

  private findCustomerByEmail(email: string, notFoundMessage = 'Could not retrieve the saved contact information.') {
    this.customerService.getAllCustomers().pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: customers => {
        const normalizedEmail = email.trim().toLowerCase();
        const customer = customers.find(c => c.email?.trim().toLowerCase() === normalizedEmail);
        if (customer?.id) {
          this.continueWithCustomer(customer);
        } else {
          this.contactError.set(notFoundMessage);
          this.contactLoading.set(false);
        }
      },
      error: err => {
        this.contactError.set(err.error?.message || 'Failed to retrieve the saved contact information.');
        this.finishContactSave();
      }
    });
  }

  private continueWithCustomer(customer: CustomerResponse) {
    this.authService.linkCustomer(customer.id).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: () => {
        this.store.dispatch(AuthActions.restoreSession());

        this.customerId.set(customer.id);
        this.step.set(2);
        this.finishContactSave();
      },
      error: (err) => {
        this.contactError.set(
          err.error?.message || 'Could not link this customer to your account.'
        );
        this.finishContactSave();
      }
    });
  }

  private finishContactSave() {
    //this.contactLoading = false;
    this.contactLoading.set(false);
    //this.changeDetectorRef.markForCheck();
  }

  getShippingAddress(): string {
    const v = this.shippingForm.value;
    return `${v.street}, ${v.city}, ${v.state} ${v.zip}, ${v.country}`;
  }

  placeOrder() {
    const customerId = this.customerId();
    if (customerId === null) return;
    const items = this.cartItemsSnapshot().map(i => ({ productId: i.product.id, quantity: i.quantity }));
    this.store.dispatch(OrderActions.createOrder({
      request: {
        customerId,
        items,
        shippingAddress: this.getShippingAddress(),
        notes: this.shippingForm.value.notes || null,
        paymentMethod: this.selectedPayment
      }
    }));
  }
}
