import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/products.models';

export interface CartItemModel {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly cart = signal<Record<number, CartItemModel>>({});

  addToCart(product: Product) {
    this.cart.update(cart => {
      const existing = cart[product.id];

      return {
        ...cart,
        [product.id]: existing
          ? { ...existing, quantity: existing.quantity + 1 }
          : { product, quantity: 1 },
      };
    });
  }

  removeOne(productId: number) {
    this.cart.update(cart => {
      const item = cart[productId];
      if (!item) return cart;

      if (item.quantity <= 1) {
        const { [productId]: _, ...rest } = cart;
        return rest;
      }

      return {
        ...cart,
        [productId]: { ...item, quantity: item.quantity - 1 },
      };
    });
  }

  removeLine(productId: number) {
    this.cart.update(cart => {
      const { [productId]: _, ...rest } = cart;
      return rest;
    });
  }

  clear() {
    this.cart.set({});
  }

  readonly items = computed(() => Object.values(this.cart()));

  readonly numberOfItems = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly total = computed(() =>
    this.items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
  );
}
