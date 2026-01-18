import { Component, computed, inject, input } from '@angular/core';
import { Button } from '../../../components/button/button';
import { CartService } from '../../../services/cart';
import type { CartItemModel } from '../../../services/cart';

@Component({
  selector: 'app-cart-item',
  imports: [Button],
  template: `
    <article class="bg-white shadow-md border border-gray-200 rounded-xl p-6 flex items-center">
      <img
        [src]="safeImage()"
        [alt]="safeTitle()"
        class="w-12.5 h-12.5 object-contain rounded"
        decoding="async"
        loading="lazy"
        (error)="onImageError($event)"
      />

      <div class="flex flex-col ml-4">
        <h3 class="text-lg font-semibold">{{ safeTitle() }}</h3>
        <p>\${{ formattedPrice() }}</p>
        <p class="text-sm text-gray-600">Qty: {{ item().quantity }}</p>
      </div>

      <div class="flex-1"></div>
      <app-button
        label="Add"
        (clicked)="cartService.addToCart(item().product)"
      ></app-button>
      <app-button
        label="Remove"
        (clicked)="cartService.removeOne(item().product.id)"
      ></app-button>
    </article>
  `,
  styles: ``,
})
export class CartItemComponent {
  readonly item = input.required<Readonly<CartItemModel>>();
  readonly cartService = inject(CartService);

  private readonly fallbackImage = 'assets/images/general/no-image.png';

  onImageError(e: Event) {
    const img = e.target as HTMLImageElement;
    if (img.dataset['fallbackApplied'] === 'true') return;
    img.dataset['fallbackApplied'] = 'true';
    img.src = this.fallbackImage;
  }

  readonly safeTitle = computed(() => this.item().product.title ?? 'No Title');
  readonly safeImage = computed(() => this.item().product.image ?? this.fallbackImage);
  readonly safeStock = computed(() => this.item().product.stock ?? 0);
  readonly formattedPrice = computed(() => (this.item().product.price ?? 0).toFixed(2));
}
