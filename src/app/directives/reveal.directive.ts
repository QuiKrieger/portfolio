import { Directive, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';

/**
 * Blendet das Element beim ersten Erscheinen im Viewport sanft ein
 * (Klasse `is-visible`, siehe `.reveal` in styles.css). Nur einmalig —
 * beim Hoch-/Runterscrollen bleibt der Abschnitt danach sichtbar.
 * Respektiert `prefers-reduced-motion`.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      this.el.nativeElement.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.el.nativeElement.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
