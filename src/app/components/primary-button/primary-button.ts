import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  imports: [],
  template: `
    <button 
      class="bg-blue-500 text-white w-full px-5 py-2 rounded-xl shadow-md hover:opacity-80 transition disabled:opacity-50 disabled:cursor-not-allowed"
      (click)="clicked.emit()"
      [disabled]="isDisabled"
      >
      {{ label() }}
    </button>
  `,
  styles: `
  `,
})
export class PrimaryButton {
  label = input<string>("");
  isSaving = input<boolean>(false);
  isLoading = input<boolean>(false);
  clicked = output<void>();

  // Computed signal to determine if the button should be disabled (More like React useEffect);
  // Apparently Computed reruns once any of the used signals changes thus improves efficency of the application.
  private readonly _isDisabled = computed(() => this.isSaving() || this.isLoading());

  /* Disable the button if it's saving or loading.. exposing a getter for disabled.. */
  get isDisabled(): boolean {
    return this._isDisabled();
  }
}
