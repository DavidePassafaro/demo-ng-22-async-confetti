import { Injectable, Service } from '@angular/core';
import confetti from 'canvas-confetti';

// @Injectable({ providedIn: 'root' })
@Service()
export class ConfettiService {
  async celebrate() {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  }
}
