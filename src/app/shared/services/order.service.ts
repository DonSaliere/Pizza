import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { OrderForm } from '../models/order-form.model';

export interface OrderResponse {
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  submitOrder(form: OrderForm): Observable<OrderResponse> {
    console.log('Order submitted', form);

    return of({ success: true }).pipe(delay(400));
  }
}
