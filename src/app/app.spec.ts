import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';

async function waitForGreeting(fixture: ComponentFixture<App>): Promise<void> {
  for (let attempt = 0; attempt < 150; attempt++) {
    fixture.detectChanges();
    if (fixture.nativeElement.querySelector('.message-stage .message-copy')) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  throw new Error('The greeting screen did not finish loading.');
}

async function waitForMainFireworks(
  fixture: ComponentFixture<App>,
): Promise<void> {
  for (let attempt = 0; attempt < 80; attempt++) {
    fixture.detectChanges();
    if (fixture.nativeElement.querySelector('.main-fireworks')) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  throw new Error('The new year firework sequence did not start.');
}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the new year greeting without a countdown', async () => {
    const fixture = TestBed.createComponent(App);
    await waitForGreeting(fixture);
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Bonne année');
    expect(compiled.querySelector('.brand-mark')?.textContent?.trim()).toBe('2027');
    expect(compiled.querySelector('.brand-mark .brand-star-orbit')).toBeTruthy();
    expect(compiled.querySelectorAll('.brand-mark .brand-digit')).toHaveLength(4);
    expect(compiled.querySelector('.hero-title')?.getAttribute('aria-label')).toBe(
      'Bonne année 2027',
    );
    expect(compiled.querySelectorAll('.hero-title .greeting-character')).toHaveLength(
      Array.from('Bonne année 2027').length,
    );
    expect(compiled.querySelector('.app-edge-fireworks')).toBeTruthy();
    expect(compiled.querySelectorAll('.message-firework')).toHaveLength(2);
    const portfolioSignature = compiled.querySelector('.footer-note .portfolio-signature');
    expect(portfolioSignature?.textContent).toContain('Conçu par');
    expect(portfolioSignature?.getAttribute('href')).toBe(
      'https://mon-premier-portfolio.vercel.app/',
    );
    const soundToggle = compiled.querySelector('.sound-toggle') as HTMLButtonElement;
    const soundtrack = compiled.querySelector('audio') as HTMLAudioElement;
    soundtrack.play = async () => {};
    expect(soundToggle.getAttribute('aria-pressed')).toBe('false');
    soundToggle.click();
    fixture.detectChanges();
    expect(soundToggle.getAttribute('aria-pressed')).toBe('true');
    soundToggle.click();
    fixture.detectChanges();
    expect(soundToggle.getAttribute('aria-pressed')).toBe('false');
    expect(compiled.querySelector('.countdown')).toBeNull();
  }, 10_000);

  it('should show the rounded vortex during preloading without binary codes', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.loading-screen')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.loading-swirl-fill')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.loading-brand')?.textContent?.trim()).toBe('2027');
    expect(fixture.nativeElement.querySelector('.loading-brand .brand-digit')).toBeNull();
    expect(fixture.nativeElement.querySelector('.loading-brand .brand-star-orbit')).toBeNull();
    expect(fixture.nativeElement.querySelector('.loading-code')).toBeNull();
  });

  it('should launch the new year fireworks before revealing its messages', async () => {
    const fixture = TestBed.createComponent(App);
    await waitForMainFireworks(fixture);
    expect(fixture.nativeElement.querySelectorAll('.main-firework-rocket')).toHaveLength(3);
    expect(fixture.nativeElement.querySelector('.hero-panel')).toBeNull();

    await new Promise((resolve) => setTimeout(resolve, 5100));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.hero-panel')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.message-copy')).toBeNull();
  }, 12_000);

  it('should transition between new year messages in sequence', async () => {
    const fixture = TestBed.createComponent(App);
    await waitForGreeting(fixture);
    const compiled = fixture.nativeElement as HTMLElement;
    const firstMessage = compiled.querySelector('.message-copy')?.textContent;
    await new Promise((resolve) => setTimeout(resolve, 5600));
    fixture.detectChanges();
    expect(compiled.querySelector('.message-copy')?.textContent).not.toBe(firstMessage);
    expect(compiled.querySelector('.message-copy-previous')).toBeTruthy();
  }, 20_000);

  it('should translate the greeting and switch to right-to-left Arabic', async () => {
    const fixture = TestBed.createComponent(App);
    await waitForGreeting(fixture);
    const compiled = fixture.nativeElement as HTMLElement;

    (compiled.querySelector('.language-toggle') as HTMLButtonElement).click();
    (Array.from(compiled.querySelectorAll('[role="menuitem"]')).find(
      (button) => button.textContent?.includes('English'),
    ) as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('h1')?.textContent).toContain('Happy New Year');
    expect(compiled.querySelector('.app-shell')?.getAttribute('lang')).toBe('en');
    expect(compiled.querySelector('.translation-spark')).toBeTruthy();
    await new Promise((resolve) => setTimeout(resolve, 2500));
    fixture.detectChanges();
    expect(compiled.querySelector('.message-copy')?.textContent).toContain('Midnight');

    (compiled.querySelector('.language-toggle') as HTMLButtonElement).click();
    const arabic = Array.from(compiled.querySelectorAll('[role="menuitem"]')).find(
      (button) => button.textContent?.includes('العربية'),
    ) as HTMLButtonElement;
    arabic.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.app-shell')?.getAttribute('dir')).toBe('rtl');
    expect(compiled.querySelector('h1')?.textContent).toContain('عام جديد سعيد');
    await new Promise((resolve) => setTimeout(resolve, 2500));
    fixture.detectChanges();
    expect(compiled.querySelector('.message-copy')?.textContent).toContain('يدق منتصف الليل');
  }, 20_000);
});
