import { Component, computed, inject } from '@angular/core';
import { CartService } from '../../../services/cart';
import { PrimaryButton } from "../../../components/primary-button/primary-button";

@Component({
  selector: 'app-order-summary',
  imports: [PrimaryButton],
  template: `
    <div class="p-6 border border-gray-200 rounded-lg shadow-md bg-slate-100">
      <h2 class="text-2xl font-semibold mb-4">Order Summary</h2>
      <div class="flex flex-col gap-4">
        <div class="flex gap-4 mt-2">
          <span class="text-lg">
            Total
          </span>
          <span class="text-lg font-bold">{{ "$" + total }}</span>
        </div>
        <app-primary-button label="Proceed to checkout"/>
      </div>
    </div>
  `,
  styles: ``,
})
export class OrderSummary {
  cartService = inject(CartService);
  
  get total() {
    return this.cartService.total().toFixed(2);
  }
}
