import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../../models/products.models';
import { PrimaryButton } from "../../../components/primary-button/primary-button";
import { CartService } from '../../../services/cart';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButton],
  template: `
    <article
      class="relative flex flex-col border border-gray-200 rounded-lg p-4 shadow hover:shadow-lg transition "
    >
      <img
        [src]="safeImage()"
        alt="{{ safeTitle() }}"
        class="w-full h-48 object-cover mb-4 rounded"
        decoding="async"
        [attr.loading]="lazyLoad() ? 'lazy' : 'eager'"
        (error)="onImageError($event)"
      />
      <h2 class="text-lg font-semibold mb-2">{{ safeTitle() }}</h2>
      <p class="mb-2">\${{ formattedPrice() }}</p>
        <p
          class="absolute top-1 right-1 text-sm font-bold   py-2 px-3 rounded-full bg-white/90 border border-red-300"
          [class]="safeStock() > 0 ? 'text-green-600' : 'text-red-600' "
          >
          @if (safeStock() > 0) {
            {{ safeStock() }} left
          } @else {
            Out of Stock
          }
        </p>
      <app-primary-button label="Add to Cart" class="mt-4 w-full" (clicked)="cartService.addToCart(product())"/>
    </article>
  `,
  styles: ``,
})
export class ProductCard {
  readonly product = input.required<Readonly<Product>>();
  lazyLoad = input<boolean>(true);
  cartService = inject(CartService);
  private fallbackImage = 'assets/images/general/no-image.png';

  onImageError(e: Event) {
    const img = e.target as HTMLImageElement;
    if (img.dataset['fallbackApplied'] === 'true') return;

    img.dataset['fallbackApplied'] = 'true';
    img.src = this.fallbackImage;
  }

  safeTitle = computed(() => this.product()?.title ?? 'No Title');
  safeImage = computed(() => this.product()?.image ?? 'https://via.placeholder.com/150');
  safeStock = computed(() => this.product()?.stock ?? 0);
  formattedPrice = computed(() => (this.product()?.price ?? 0).toFixed(2));
}
