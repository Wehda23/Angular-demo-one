import { Component, computed, signal } from '@angular/core';
import { Product } from '../../models/products.models';
import { CommonModule } from '@angular/common';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, ProductCard],
  template: `
    <section class="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      @for (product of products(); track product.id; let itemOrder = $index) {
          <app-product-card
            [lazyLoad]="itemOrder >= eagerCount()"
            [product]="product"
          />
      }
    </section>

  `,
  styles: ``,
})
export class ProductList {

  private screenWidth = signal<number>(window.innerWidth);

  constructor () {
    window.addEventListener('resize', () => { this.screenWidth.set(window.innerWidth); });
  }

  eagerCount = computed(() => {
    const width = this.screenWidth();
    return width >= 1024 ? 8 : width >= 768 ? 6 : 4;
  });

  products = signal<Product[]>([
    { id: 1, title: 'Wireless Bluetooth Headphones', image: 'https://images.unsplash.com/photo-1518441902117-fb7c3f0b8b8d?auto=format&fit=crop&w=600&q=80', price: 89.99, stock: 42 },
    { id: 2, title: 'Smart Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', price: 249.99, stock: 18 },
    { id: 3, title: 'Mechanical Keyboard', image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80', price: 139.99, stock: 31 },
    { id: 4, title: 'Wireless Mouse', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80', price: 49.99, stock: 76 },
    { id: 5, title: 'USB-C Hub 7-in-1', image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=600&q=80', price: 34.99, stock: 54 },
    { id: 6, title: '4K Webcam', image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=600&q=80', price: 99.99, stock: 14 },
    { id: 7, title: 'Portable SSD 1TB', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=600&q=80', price: 159.99, stock: 22 },
    { id: 8, title: 'LED Desk Lamp', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80', price: 44.99, stock: 39 },
    { id: 9, title: 'Aluminum Laptop Stand', image: 'https://images.unsplash.com/photo-1587614382346-ac1c6b9b8d45?auto=format&fit=crop&w=600&q=80', price: 59.99, stock: 61 },
    { id: 10, title: 'Noise Cancelling Earbuds', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80', price: 149.99, stock: 20 },

    { id: 11, title: '27” 4K Monitor', image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=600&q=80', price: 329.99, stock: 9 },
    { id: 12, title: 'Ergonomic Office Chair', image: 'https://images.unsplash.com/photo-1598300053652-7b16f6d07c2b?auto=format&fit=crop&w=600&q=80', price: 279.99, stock: 12 },
    { id: 13, title: 'Wireless Charging Pad', image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=600&q=80', price: 29.99, stock: 88 },
    { id: 14, title: 'Desk Microphone USB', image: 'https://images.unsplash.com/photo-1590602849951-4f51dff2e6f6?auto=format&fit=crop&w=600&q=80', price: 79.99, stock: 27 },
    { id: 15, title: 'Gaming Headset', image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80', price: 119.99, stock: 33 },
    { id: 16, title: 'Monitor Arm Mount', image: 'https://images.unsplash.com/photo-1616627986820-6d8e4c2aaca5?auto=format&fit=crop&w=600&q=80', price: 79.99, stock: 19 },
    { id: 17, title: 'Laptop Sleeve 15”', image: 'https://images.unsplash.com/photo-1602524811619-6d4b3f92b6b5?auto=format&fit=crop&w=600&q=80', price: 24.99, stock: 72 },
    { id: 18, title: 'Ring Light 10”', image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=600&q=80', price: 39.99, stock: 41 },
    { id: 19, title: 'Power Bank 20000mAh', image: 'https://images.unsplash.com/photo-1622532801874-2c1f3b0f5f9e?auto=format&fit=crop&w=600&q=80', price: 49.99, stock: 65 },
    { id: 20, title: 'Cable Management Box', image: 'https://images.unsplash.com/photo-1616627452411-4c4a4d4f6b30?auto=format&fit=crop&w=600&q=80', price: 19.99, stock: 84 },

    { id: 21, title: 'Wireless Keyboard Compact', image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80', price: 59.99, stock: 47 },
    { id: 22, title: 'Webcam Privacy Cover', image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=600&q=80', price: 9.99, stock: 132 },
    { id: 23, title: 'Desk Organizer Tray', image: 'https://images.unsplash.com/photo-1587614382346-ac1c6b9b8d45?auto=format&fit=crop&w=600&q=80', price: 21.99, stock: 58 },
    { id: 24, title: 'Surge Protector Power Strip', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=600&q=80', price: 29.99, stock: 46 },
    { id: 25, title: 'Bluetooth Speaker', image: 'https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=600&q=80', price: 69.99, stock: 36 },
    { id: 26, title: 'Graphics Drawing Tablet', image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80', price: 199.99, stock: 16 },
    { id: 27, title: 'External Hard Drive 2TB', image: 'https://images.unsplash.com/photo-1602526219049-53a9db75b25a?auto=format&fit=crop&w=600&q=80', price: 109.99, stock: 24 },
    { id: 28, title: 'Phone Tripod Stand', image: 'https://images.unsplash.com/photo-1589987607627-616cac7bb2dd?auto=format&fit=crop&w=600&q=80', price: 27.99, stock: 0 },
    { id: 29, title: 'Smart LED Light Bulb', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80', price: 14.99, stock: 101 },
    { id: 30, title: 'Blue Light Glasses', image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=600&q=80', price: 19.99, stock: 94 },
  ]);

}
