import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { SERVICE_AREAS } from '../../data/areas.data';
import { Icon } from '../../shared/icon/icon';
import { NAV } from '../nav';

/** Pie oscuro (Midnight): la marca y su posicionamiento, el directorio del sitio y la fila legal. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <div class="top">
          <div class="brand-col">
            <a routerLink="/" class="brand" aria-label="SoftSpark, ir al inicio">
              <img src="brand/softspark-mark-192.webp" alt="" width="40" height="40" loading="lazy" />
              <span>SoftSpark</span>
            </a>
            <p class="pos">Software Engineering &amp; Digital Solutions</p>
            <p class="claim">Diseñamos, desarrollamos y optimizamos software para empresas, emprendedores y equipos que quieren crecer con tecnología.</p>
            @if (site.email) {
              <a class="mail" [href]="'mailto:' + site.email"><app-icon name="mail" [size]="18" /> {{ site.email }}</a>
            }
          </div>

          <nav aria-label="Servicios">
            <h2>Servicios</h2>
            <ul>
              @for (a of areas; track a.slug) {
                <li><a [routerLink]="a.path">{{ a.name }}</a></li>
              }
              <li><a routerLink="/soluciones/automatizacion-de-procesos">Automatización</a></li>
            </ul>
          </nav>

          <nav aria-label="Soluciones">
            <h2>Soluciones</h2>
            <ul>
              @for (s of solutions; track s.label) {
                <li><a [routerLink]="s.path">{{ s.label }}</a></li>
              }
              <li><a routerLink="/lab">Demo interactiva</a></li>
              <li><a routerLink="/planes">Planes</a></li>
            </ul>
          </nav>

          <nav aria-label="SoftSpark">
            <h2>SoftSpark</h2>
            <ul>
              <li><a routerLink="/academia">SoftSpark Academy</a></li>
              <li><a routerLink="/proyectos">Proyectos</a></li>
              <li><a routerLink="/nosotros">Nosotros</a></li>
              <li><a routerLink="/proceso">Proceso de trabajo</a></li>
              <li><a routerLink="/preguntas-frecuentes">Preguntas frecuentes</a></li>
              <li><a routerLink="/que-necesito">Spark Assistant</a></li>
              <li><a routerLink="/contacto">Contacto</a></li>
            </ul>
          </nav>
        </div>

        <div class="base">
          <p>© {{ year }} SoftSpark · Perú. <a routerLink="/privacidad">Aviso de privacidad</a></p>
          <p>Fundado por <a [href]="site.blogUrl" target="_blank" rel="noopener">{{ site.founder }} <app-icon name="arrow-up-right" [size]="14" /></a></p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      --color-ink: var(--color-graphite-ink); --color-ink-2: #c4cedd; --color-muted: var(--color-graphite-muted); --color-rule: var(--navy-line);
      --color-focus: #82b3ff;
      position: relative; overflow: hidden; background: var(--midnight); color: var(--color-ink-2); padding-top: var(--space-3xl);
    }
    .container { position: relative; }
    .top { display: grid; gap: var(--space-2xl) var(--gap-columns); grid-template-columns: repeat(2, minmax(0, 1fr)); padding-bottom: var(--space-3xl); }
    .brand-col { grid-column: 1 / -1; display: grid; gap: var(--space-md); justify-items: start; max-width: 460px; }
    .brand { display: inline-flex; align-items: center; gap: var(--space-sm); color: var(--color-ink); font: 600 1.5rem / 1 var(--font-heading); letter-spacing: -0.02em; text-decoration: none; }
    .brand img { border-radius: var(--radius-input); }
    .pos { font: 500 var(--text-xs) / 1.4 var(--font-outlier); color: var(--brand-cyan); letter-spacing: 0.02em; }
    .claim { color: var(--color-ink-2); line-height: 1.6; }
    .mail { display: inline-flex; align-items: center; gap: var(--space-xs); min-height: var(--tap); color: var(--color-ink); font-weight: 500; text-decoration: underline; text-decoration-color: var(--navy-line); text-underline-offset: 0.25em; }
    .mail:hover { text-decoration-color: var(--brand-cyan); }
    h2 { font: 500 var(--text-sm) / 1.3 var(--font-display); letter-spacing: 0; color: var(--color-muted); margin-bottom: var(--space-md); max-width: none; }
    ul { list-style: none; display: grid; gap: 0; }
    li a { display: inline-flex; align-items: center; min-height: 36px; color: var(--color-ink-2); text-decoration: none; font-size: var(--text-sm); transition: color var(--dur-micro) var(--ease-out); }
    li a:hover { color: #fff; text-decoration: underline; text-underline-offset: 0.2em; }
    a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
    .base { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-sm); padding-block: var(--space-lg); border-top: var(--rule-hair) solid var(--color-rule); color: var(--color-muted); font-size: var(--text-sm); }
    .base a { color: var(--color-ink-2); display: inline-flex; align-items: center; gap: var(--space-2xs); min-height: var(--tap); }
    .base p a { margin-left: var(--space-xs); }
    @media (max-width: 420px) { .top { grid-template-columns: minmax(0, 1fr); } }
    @media (min-width: 1000px) { .top { grid-template-columns: 1.4fr repeat(3, minmax(0, 1fr)); } .brand-col { grid-column: auto; } }
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly areas = SERVICE_AREAS;
  protected readonly solutions = (NAV.find((g) => g.id === 'soluciones')?.items ?? []).filter((i) => i.path.startsWith('/soluciones/')).slice(0, 6);
  protected readonly year = new Date().getFullYear();
}
