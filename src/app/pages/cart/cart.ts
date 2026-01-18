import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart';
import { CartItemComponent } from './cart-item/cart-item';
import {CartItemModel} from "../../services/cart";
import { OrderSummary } from "./order-summary/order-summary";

@Component({
  selector: 'app-cart',
  imports: [CartItemComponent, OrderSummary],
  template: `
    <div class="p-6 flex flex-col gap-4">
      <h2 class="text-2xl">
        Shopping Cart
      </h2>

      @for (item of cartService.items(); track item.product.id) {
        <app-cart-item [item]="item" />
      }

      <app-order-summary />
    </div>
  `,
  styles: ``,
})
export class Cart {
  cartService = inject(CartService);
}
