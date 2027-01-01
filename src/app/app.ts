import {
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { Title } from '@angular/platform-browser';

type Language = 'fr' | 'en' | 'es' | 'de' | 'ar';

interface GreetingCopy {
  brand: string;
  pageTitle: string;
  languageLabel: string;
  enableSound: string;
  disableSound: string;
  soundPlaybackError: string;
  loadingLabel: string;
  eyebrow: string;
  headline: string;
  messages: string[];
  footer: string;
}

interface TranslationSpark {
  x: number;
  y: number;
  dx: number;
  dy: number;
}

const greetingCopy: Record<Language, GreetingCopy> = {
  fr: {
    brand: '2027',
    pageTitle: 'Bonne année 2027',
    languageLabel: 'Choisir la langue',
    enableSound: 'Activer le son',
    disableSound: 'Couper le son',
    soundPlaybackError: 'La lecture audio a échoué. Réessayez.',
    loadingLabel: 'La fête se prépare…',
    eyebrow: 'Un nouveau chapitre commence',
    headline: 'Bonne année',
    messages: [
      'Minuit sonne. 2027 s’éveille.',
      'Une nouvelle page s’ouvre devant nous.',
      'Des instants à vivre, des souvenirs à écrire.',
      'Douze mois pour créer, rire et s’émerveiller.',
      'Le premier chapitre commence maintenant.',
    ],
    footer: '© 2027',
  },
  en: {
    brand: '2027',
    pageTitle: 'Happy New Year 2027',
    languageLabel: 'Choose language',
    enableSound: 'Turn sound on',
    disableSound: 'Mute sound',
    soundPlaybackError: 'Audio playback failed. Please try again.',
    loadingLabel: 'Getting the celebration ready…',
    eyebrow: 'A brand-new chapter begins',
    headline: 'Happy New Year',
    messages: [
      'Midnight strikes. 2027 comes alive.',
      'A fresh page opens before us.',
      'Moments to live. Memories to make.',
      'Twelve months to create, laugh, and be amazed.',
      'The first chapter starts right now.',
    ],
    footer: '© 2027',
  },
  es: {
    brand: '2027',
    pageTitle: 'Feliz año nuevo 2027',
    languageLabel: 'Elegir idioma',
    enableSound: 'Activar sonido',
    disableSound: 'Silenciar sonido',
    soundPlaybackError: 'No se pudo reproducir el audio. Inténtalo de nuevo.',
    loadingLabel: 'Preparando la celebración…',
    eyebrow: 'Comienza un nuevo capítulo',
    headline: 'Feliz año nuevo',
    messages: [
      'Suena la medianoche. 2027 despierta.',
      'Una página nueva se abre ante nosotros.',
      'Momentos para vivir. Recuerdos para crear.',
      'Doce meses para crear, reír y asombrarnos.',
      'El primer capítulo empieza ahora.',
    ],
    footer: '© 2027',
  },
  de: {
    brand: '2027',
    pageTitle: 'Frohes neues Jahr 2027',
    languageLabel: 'Sprache auswählen',
    enableSound: 'Ton einschalten',
    disableSound: 'Ton ausschalten',
    soundPlaybackError: 'Audio konnte nicht abgespielt werden. Bitte erneut versuchen.',
    loadingLabel: 'Die Feier wird vorbereitet…',
    eyebrow: 'Ein neues Kapitel beginnt',
    headline: 'Frohes neues Jahr',
    messages: [
      'Mitternacht. 2027 erwacht.',
      'Ein neues Blatt liegt vor uns.',
      'Augenblicke zum Erleben. Erinnerungen zum Schaffen.',
      'Zwölf Monate zum Lachen, Gestalten und Staunen.',
      'Das erste Kapitel beginnt jetzt.',
    ],
    footer: '© 2027',
  },
  ar: {
    brand: '2027',
    pageTitle: 'عام جديد سعيد ٢٠٢٧',
    languageLabel: 'اختر اللغة',
    enableSound: 'تشغيل الصوت',
    disableSound: 'كتم الصوت',
    soundPlaybackError: 'تعذّر تشغيل الصوت. يُرجى المحاولة مرة أخرى.',
    loadingLabel: 'نستعد للاحتفال…',
    eyebrow: 'فصل جديد يبدأ الآن',
    headline: 'عام جديد سعيد',
    messages: [
      'يدق منتصف الليل… ويشرق عام ٢٠٢٧.',
      'صفحة جديدة تُفتح أمامنا.',
      'لحظات نعيشها وذكريات نصنعها.',
      'اثنا عشر شهرًا من الإبداع والضحك والدهشة.',
      'يبدأ الفصل الأول الآن.',
    ],
    footer: '© 2027',
  },
};

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  protected readonly year = 2027;
  protected readonly portfolioUrl = 'https://mon-premier-portfolio.vercel.app/';
  protected readonly languages: ReadonlyArray<{
    code: Language;
    label: string;
  }> = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'ar', label: 'العربية' },
  ];
  protected readonly language = signal<Language>('fr');
  protected readonly copy = computed(() => greetingCopy[this.language()]);
  protected readonly direction = computed(() =>
    this.language() === 'ar' ? 'rtl' : 'ltr',
  );
  protected readonly loadingProgress = signal(0);
  protected readonly isLoading = signal(true);
  protected readonly isFireworkIntro = signal(false);
  protected readonly isMainPageVisible = signal(false);
  protected readonly languageMenuOpen = signal(false);
  protected readonly soundEnabled = signal(false);
  protected readonly soundError = signal(false);
  protected readonly mainMessageTextVisible = signal(false);
  protected readonly mainMessageIndex = signal(0);
  protected readonly previousMessage = signal('');
  protected readonly isMessageTransitioning = signal(false);
  protected readonly greetingAnimationKey = signal(0);
  protected readonly messageFireworkKey = signal(0);
  protected readonly translationSpark = signal<TranslationSpark | null>(null);
  protected readonly headlineCharacters = computed(() =>
    Array.from(this.copy().headline),
  );
  protected readonly brandCharacters = computed(() =>
    Array.from(this.copy().brand),
  );
  protected readonly yearCharacters = computed(() =>
    Array.from(this.formatYear(this.year)),
  );
  protected readonly mainMessage = computed(
    () => this.copy().messages[this.mainMessageIndex()],
  );
  protected readonly mainMessageKey = computed(
    () => `${this.language()}-${this.mainMessageIndex()}`,
  );
  protected readonly mainFireworks = [
    { id: 0, x: 23, startY: 94, burstY: 27, hue: 203, delay: 0 },
    { id: 1, x: 50, startY: 98, burstY: 17, hue: 42, delay: 420 },
    { id: 2, x: 77, startY: 94, burstY: 30, hue: 330, delay: 840 },
  ];
  protected readonly mainFireworkSparks = Array.from({ length: 24 }, (_, id) => ({
    id,
    angle: id * 15,
    distance: id % 2 === 0 ? 132 : 104,
    delay: 1750 + Math.floor(id / 8) * 120,
  }));
  protected readonly messageFireworks = [
    { id: 0, x: 8, hue: 203 },
    { id: 1, x: 92, hue: 42 },
  ];
  protected readonly messageFireworkSparks = Array.from({ length: 16 }, (_, id) => ({
    id,
    angle: id * 22.5,
    distance: id % 2 === 0 ? 56 : 42,
    delay: id * 20,
  }));
  protected readonly pageEdgeFireworks = [
    { id: 0, x: 4, y: 28, hue: 203 },
    { id: 1, x: 96, y: 38, hue: 42 },
    { id: 2, x: 4, y: 73, hue: 330 },
    { id: 3, x: 96, y: 78, hue: 203 },
  ];
  protected readonly pageEdgeFireworkSparks = Array.from({ length: 12 }, (_, id) => ({
    id,
    angle: id * 30,
    distance: id % 2 === 0 ? 58 : 44,
    delay: id * 35,
  }));
  @ViewChild('messageStage') private messageStage?: ElementRef<HTMLElement>;
  @ViewChild('soundtrack') private soundtrack?: ElementRef<HTMLAudioElement>;

  private readonly loadingInterval: ReturnType<typeof setInterval>;
  private loadingTimeout: ReturnType<typeof setTimeout> | undefined;
  private mainMessageTimeout: ReturnType<typeof setTimeout> | undefined;
  private messageRevealTimeout: ReturnType<typeof setTimeout> | undefined;
  private mainMessageInterval: ReturnType<typeof setInterval> | undefined;
  private messageTransitionTimeout: ReturnType<typeof setTimeout> | undefined;
  private translationSparkTimeout: ReturnType<typeof setTimeout> | undefined;

  constructor(private readonly titleService: Title) {
    this.loadingInterval = setInterval(() => {
      const progress = Math.min(100, this.loadingProgress() + 5);
      this.loadingProgress.set(progress);

      if (progress === 100) {
        clearInterval(this.loadingInterval);
        this.loadingTimeout = setTimeout(() => {
          this.isLoading.set(false);
          this.isFireworkIntro.set(true);
          this.startMainFireworks();
        }, 400);
      }
    }, 100);
    this.titleService.setTitle(this.copy().pageTitle);
  }

  ngOnDestroy(): void {
    clearInterval(this.loadingInterval);
    if (this.loadingTimeout) {
      clearTimeout(this.loadingTimeout);
    }
    if (this.mainMessageTimeout) {
      clearTimeout(this.mainMessageTimeout);
    }
    if (this.mainMessageInterval) {
      clearInterval(this.mainMessageInterval);
    }
    if (this.messageRevealTimeout) {
      clearTimeout(this.messageRevealTimeout);
    }
    if (this.messageTransitionTimeout) {
      clearTimeout(this.messageTransitionTimeout);
    }
    if (this.translationSparkTimeout) {
      clearTimeout(this.translationSparkTimeout);
    }
  }

  protected toggleLanguageMenu(): void {
    this.languageMenuOpen.update((open) => !open);
  }

  protected closeLanguageMenu(): void {
    this.languageMenuOpen.set(false);
  }

  protected async toggleSound(): Promise<void> {
    const enabled = !this.soundEnabled();
    const audio = this.soundtrack?.nativeElement;

    this.soundEnabled.set(enabled);
    this.soundError.set(false);

    if (!audio) {
      return;
    }

    audio.muted = !enabled;
    const hasSource = Boolean(
      audio.currentSrc || audio.getAttribute('src') || audio.querySelector('source'),
    );
    if (!enabled || !hasSource) {
      return;
    }

    try {
      await audio.play();
    } catch {
      this.soundEnabled.set(false);
      audio.muted = true;
      this.soundError.set(true);
    }
  }

  protected selectLanguage(language: Language, event: MouseEvent): void {
    const languageButton = event.currentTarget;
    const target = this.messageStage?.nativeElement;

    if (this.messageRevealTimeout) {
      clearTimeout(this.messageRevealTimeout);
      this.messageRevealTimeout = undefined;
    }
    if (this.translationSparkTimeout) {
      clearTimeout(this.translationSparkTimeout);
    }
    if (this.messageTransitionTimeout) {
      clearTimeout(this.messageTransitionTimeout);
    }
    this.startMessageRotation();

    if (!(languageButton instanceof HTMLElement) || !target) {
      this.language.set(language);
      this.languageMenuOpen.set(false);
      this.mainMessageIndex.set(0);
      this.greetingAnimationKey.update((key) => key + 1);
      this.revealMainMessage();
      this.titleService.setTitle(this.copy().pageTitle);
      return;
    }

    const outgoingMessage = this.mainMessage();
    const origin = languageButton.getBoundingClientRect();
    const destination = target.getBoundingClientRect();
    const startX = origin.left + origin.width / 2;
    const startY = origin.top + origin.height / 2;
    const endX = destination.left + destination.width / 2;
    const endY = destination.top + destination.height / 2;

    this.language.set(language);
    this.languageMenuOpen.set(false);
    this.greetingAnimationKey.update((key) => key + 1);
    this.previousMessage.set(outgoingMessage);
    this.mainMessageIndex.set(0);
    this.isMessageTransitioning.set(true);
    this.mainMessageTextVisible.set(false);
    this.translationSpark.set({
      x: startX,
      y: startY,
      dx: endX - startX,
      dy: endY - startY,
    });
    this.translationSparkTimeout = setTimeout(() => {
      this.translationSpark.set(null);
      this.revealMainMessage();
    }, 2400);
    this.messageTransitionTimeout = setTimeout(
      () => this.isMessageTransitioning.set(false),
      1250,
    );
    this.titleService.setTitle(this.copy().pageTitle);
  }

  protected formatYear(value: number): string {
    return new Intl.NumberFormat(this.language(), {
      minimumIntegerDigits: 2,
      useGrouping: false,
    }).format(value);
  }

  private startMainFireworks(): void {
    this.mainMessageTimeout = setTimeout(() => {
      this.isFireworkIntro.set(false);
      this.isMainPageVisible.set(true);
      this.greetingAnimationKey.update((key) => key + 1);
      this.messageRevealTimeout = setTimeout(
        () => this.revealMainMessage(),
        1050,
      );
      this.startMessageRotation();
    }, 4900);
  }

  private startMessageRotation(): void {
    if (this.mainMessageInterval) {
      clearInterval(this.mainMessageInterval);
    }
    this.mainMessageInterval = setInterval(() => {
      this.previousMessage.set(this.mainMessage());
      this.isMessageTransitioning.set(true);
      this.mainMessageTextVisible.set(false);
      this.mainMessageIndex.update(
        (index) => (index + 1) % this.copy().messages.length,
      );
      if (this.messageRevealTimeout) {
        clearTimeout(this.messageRevealTimeout);
      }
      this.messageRevealTimeout = setTimeout(
        () => this.revealMainMessage(),
        700,
      );
      if (this.messageTransitionTimeout) {
        clearTimeout(this.messageTransitionTimeout);
      }
      this.messageTransitionTimeout = setTimeout(
        () => this.isMessageTransitioning.set(false),
        1200,
      );
    }, 5500);
  }

  private revealMainMessage(): void {
    this.mainMessageTextVisible.set(true);
    this.messageFireworkKey.update((key) => key + 1);
  }
}
