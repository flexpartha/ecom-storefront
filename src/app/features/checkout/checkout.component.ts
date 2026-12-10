import {  Component, inject, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotalAmount, selectCartIsEmpty } from '../../store/cart.selectors';
import { selectIsAuthenticated, selectCurrentUser } from '../../store/auth/auth.selectors';
import { selectOrderSubmitting, selectOrderError } from '../../store/orders/order.selectors';
import * as OrderActions from '../../store/orders/order.actions';
import { CustomerService } from '../../services';
import { PaymentMethod } from '../../models/enums.model';
import { CustomerResponse } from '../../models';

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
  //private changeDetectorRef = inject(ChangeDetectorRef);

  cartItems$ = this.store.select(selectCartItems);
  cartTotal$ = this.store.select(selectCartTotalAmount);
  cartEmpty$ = this.store.select(selectCartIsEmpty);
  submitting$ = this.store.select(selectOrderSubmitting);
  orderError$ = this.store.select(selectOrderError);

  step = signal(1);
  selectedPayment: PaymentMethod = PaymentMethod.CREDIT_CARD;
  contactError = '';
  //contactLoading = false;
  contactLoading = signal(false);
  customerId: number | null = null;
  cartItemsSnapshot: any[] = [];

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
    this.cartItems$.subscribe(items => this.cartItemsSnapshot = items);
  }

  nextStep() {
    if (this.step() === 1) {
      if (this.contactForm.invalid) { this.contactForm.markAllAsTouched(); return; }
      this.contactLoading.set(true);
      this.contactError = '';
      const v = this.contactForm.value;
      this.customerService.createCustomer({ firstName: v.firstName!, lastName: v.lastName!, email: v.email!, phone: v.phone || undefined }).subscribe({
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
            this.contactError = err.error?.message || 'Failed to save contact info.';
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
    this.customerService.getAllCustomers().subscribe({
      next: customers => {
        const normalizedEmail = email.trim().toLowerCase();
        const customer = customers.find(c => c.email?.trim().toLowerCase() === normalizedEmail);
        if (customer?.id) {
          this.continueWithCustomer(customer);
        } else {
          this.contactError = notFoundMessage;
          this.contactLoading.set(false);
        }
      },
      error: err => {
        this.contactError = err.error?.message || 'Failed to retrieve the saved contact information.';
        this.finishContactSave();
      }
    });
  }

  private continueWithCustomer(customer: CustomerResponse) {
    this.customerId = customer.id;
    this.step.set(2);
    this.finishContactSave();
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
    if (!this.customerId) return;
    const items = this.cartItemsSnapshot.map(i => ({ productId: i.product.id, quantity: i.quantity }));
    this.store.dispatch(OrderActions.createOrder({
      request: {
        customerId: this.customerId,
        items,
        shippingAddress: this.getShippingAddress(),
        notes: this.shippingForm.value.notes || null,
        paymentMethod: this.selectedPayment
      }
    }));
  }
}
