import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import * as OrderActions from '../../store/orders/order.actions';
import { selectActiveOrder } from '../../store/orders/order.selectors';
import { PaymentService } from '../../services';
import { PaymentStatus } from '../../models/enums.model';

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

  order$ = this.store.select(selectActiveOrder);
  paymentLoading = false;

  ngOnInit() {
    const orderNumber = this.route.snapshot.paramMap.get('orderNumber')!;
    this.store.dispatch(OrderActions.loadOrderByNumber({ orderNumber }));
    this.store.select(selectActiveOrder).subscribe(o => {
      if (!o && orderNumber) {
        // activeOrder may not be set if navigated directly; load by number
      }
    });
  }

  completePayment(orderId: number) {
    this.paymentLoading = true;
    this.paymentService.updatePaymentStatus(orderId, PaymentStatus.COMPLETED).subscribe({
      next: () => { this.paymentLoading = false; this.store.dispatch(OrderActions.loadOrderByNumber({ orderNumber: this.route.snapshot.paramMap.get('orderNumber')! })); },
      error: () => { this.paymentLoading = false; }
    });
  }
}
