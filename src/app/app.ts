import { Component, inject, injectAsync } from '@angular/core';
import { ConfettiService } from './confetti.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // confettiService = inject(ConfettiService);
  confettiService = injectAsync(() => import('./confetti.service').then((m) => m.ConfettiService));

  protected async triggerConfetti(): Promise<void> {
    // const confettiService = this.confettiService;
    const confettiService = await this.confettiService();
    confettiService.celebrate();
  }
}
