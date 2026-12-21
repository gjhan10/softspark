import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-head nf">
      <div class="container head-grid">
        <span class="mono-label">Error 404</span>
        <h1>Esta página no existe</h1>
        <p class="lead">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <div class="btns">
          <a routerLink="/" class="btn btn-primary"><app-icon name="arrow-left" [size]="18" /> Ir al inicio</a>
          <a routerLink="/servicios" class="btn btn-secondary">Ver servicios</a>
        </div>
        <p class="more">También puedes ir a <a routerLink="/soluciones" class="link">soluciones</a>, <a routerLink="/proyectos" class="link">proyectos</a> o <a routerLink="/contacto" class="link">contacto</a>.</p>
      </div>
    </section>
  `,
  styles: `
    .nf { min-height: 70vh; border-bottom: 0; }
    .btns { display: flex; flex-wrap: wrap; gap: var(--s-2); }
    .more { color: var(--text-2); }
  `,
})
export class NotFound {
  constructor() {
    inject(Seo).set({ title: 'Página no encontrada', description: 'La página que buscas no existe.', path: '404', noindex: true });
  }
}
