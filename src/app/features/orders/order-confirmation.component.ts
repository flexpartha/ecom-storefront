import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import * as OrderActions from '../../store/orders/order.actions';
import { selectTrackedOrder } from '../../store/orders/order.selectors';
import { PaymentService } from '../../services';
import { PaymentStatus } from '../../models/enums.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.scss']
})
export class OrderConfirmationComponent implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private paymentService = inject(PaymentService);
  private destroyRef = inject(DestroyRef);
  order$ = this.store.select(selectTrackedOrder);
  paymentLoading = signal(false);

  ngOnInit() {
    const orderNumber = this.route.snapshot.paramMap.get('orderNumber')!;
    this.store.dispatch(OrderActions.loadOrderByNumber({ orderNumber }));
  }

  completePayment(orderId: number) {
    this.paymentLoading.set(true);
    this.paymentService.updatePaymentStatus(orderId, PaymentStatus.COMPLETED).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: () => {
        this.paymentLoading.set(false);
        this.store.dispatch(OrderActions.paymentStatusUpdated({
          orderId,
          paymentStatus: PaymentStatus.COMPLETED
        }));
      },
      error: () => { this.paymentLoading.set(false); }
    });
  }
}
