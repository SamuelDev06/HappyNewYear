import { Component, OnDestroy, signal } from '@angular/core';

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  delay: number;
  hue: number;
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  protected readonly year = new Date().getFullYear() + 1;
  protected readonly countdown = signal<Countdown>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  protected readonly celebrationParticles = signal<ConfettiParticle[]>([]);
  protected readonly shareMessage = signal('');

  private readonly countdownInterval: ReturnType<typeof setInterval>;
  private celebrationTimeout: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    this.updateCountdown();
    this.countdownInterval = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.countdownInterval);
    if (this.celebrationTimeout) {
      clearTimeout(this.celebrationTimeout);
    }
  }

  protected celebrate(): void {
    this.celebrationParticles.set(
      Array.from({ length: 64 }, (_, id) => ({
        id,
        x: 8 + Math.random() * 84,
        y: 12 + Math.random() * 76,
        angle: Math.random() * 360,
        distance: 45 + Math.random() * 120,
        delay: Math.random() * 180,
        hue: Math.round(Math.random() * 360),
      })),
    );

    if (this.celebrationTimeout) {
      clearTimeout(this.celebrationTimeout);
    }
    this.celebrationTimeout = setTimeout(
      () => this.celebrationParticles.set([]),
      2400,
    );
  }

  protected async shareGreeting(): Promise<void> {
    const message = `Bonne année ${this.year} ! Je t’envoie mes meilleurs vœux ✨`;

    try {
      if (navigator.share) {
        await navigator.share({ title: `Bonne année ${this.year} !`, text: message });
      } else {
        await navigator.clipboard.writeText(`${message} ${window.location.href}`);
        this.shareMessage.set('Le lien de tes vœux a été copié !');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      this.shareMessage.set('Le partage a échoué. Réessaie dans un instant.');
    }
  }

  private updateCountdown(): void {
    const newYear = new Date(new Date().getFullYear() + 1, 0, 1);
    const remaining = Math.max(0, newYear.getTime() - Date.now());
    const seconds = Math.floor(remaining / 1000);

    this.countdown.set({
      days: Math.floor(seconds / 86_400),
      hours: Math.floor((seconds % 86_400) / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    });
  }
}
