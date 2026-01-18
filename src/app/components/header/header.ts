import { Component, inject, signal } from '@angular/core';
import { PrimaryButton } from '../primary-button/primary-button';
import { CartService } from '../../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton, RouterLink],
  template: `
    <header class="bg-slate-300 px-4 py-3 shadow-md flex justify-between items-center">
      <button class="text-xl"
        routerLink="/"
      >
        {{ title() }}
      </button>
      <app-primary-button
        [label]="'Cart ( ' + cartService.numberOfItems() + ' )'" (btnClicked)="showButtonClick()"
        routerLink="/cart"
        />
    </header>
  `,
  styles: ``,
})
export class Header {
  protected readonly title = signal('My Store');

  cartService = inject(CartService)

  showButtonClick() {
    console.log('Cart button clicked');
  }
}
