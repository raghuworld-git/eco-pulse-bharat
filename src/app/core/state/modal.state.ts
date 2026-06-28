import { signal, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ModalState {
  isOpen = signal(false);

  open() {
    this.isOpen.set(true);
    // Prevent background scrolling when modal is open
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen.set(false);
    document.body.style.overflow = '';
  }
}