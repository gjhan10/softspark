import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { Icon } from '../icon/icon';

/** Cierre de conversión de las páginas internas: banda Midnight a todo el ancho. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta ground-dark" aria-labelledby="cta-t">
      <svg class="trace" viewBox="0 0 600 300" aria-hidden="true" preserveAspectRatio="xMaxYMax slice">
        <defs>
          <linearGradient id="cta-g" x1="0" x2="1"><stop offset="0" stop-color="#267bff" /><stop offset=".55" stop-color="#8057f5" /><stop offset="1" stop-color="#45d5e8" /></linearGradient>
        </defs>
        <path d="M0 280 C 160 280 190 160 330 160 S 480 60 600 60" />
        <path d="M120 300 C 250 290 280 210 400 210 S 540 120 600 120" />
      </svg>
      <div class="container in">
        <div class="copy">
          <h2 id="cta-t">{{ title() }}</h2>
          <p>{{ text() }}</p>
        </div>
        <div class="btns">
          <a routerLink="/contacto" [queryParams]="tipo() ? { tipo: tipo() } : null" class="btn btn-primary btn-lg">{{ action() }} <app-icon name="arrow-right" [size]="18" class="icon-shift" /></a>
          @if (site.email) {
            <a [href]="'mailto:' + site.email" class="btn btn-secondary btn-lg"><app-icon name="mail" [size]="18" /> Escribir un correo</a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta { position: relative; overflow: hidden; padding-block: var(--section-gap); background: var(--navy); }
    .trace { position: absolute; right: 0; bottom: 0; width: min(55vw, 720px); height: 100%; fill: none; stroke: url(#cta-g); stroke-width: 1.3; opacity: .5; pointer-events: none; }
    .in { position: relative; display: grid; gap: var(--space-xl); align-items: end; }
    .copy { display: grid; gap: var(--space-md); max-width: 680px; }
    h2 { font-size: var(--text-section); }
    p { color: var(--color-ink-2); font-size: var(--text-lead); max-width: 52ch; }
    .btns { display: flex; flex-wrap: wrap; gap: var(--space-sm); }
    @media (min-width: 1000px) { .in { grid-template-columns: minmax(0, 1fr) auto; } }
    @media (max-width: 559px) { .btns .btn { width: 100%; } }
  `,
})
export class CtaBand {
  protected readonly site = SITE;
  readonly title = input('¿Tienes un desafío tecnológico? Construyamos la solución.');
  readonly text = input('Cuéntanos qué quieres lograr. Te ayudamos a definir el alcance y preparamos una propuesta a medida.');
  readonly action = input('Solicitar cotización');
  /** Tipo de proyecto que se preselecciona en el cotizador. */
  readonly tipo = input<string | null>(null);
}
