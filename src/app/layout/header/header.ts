import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { Icon } from '../../shared/icon/icon';
import { NAV, NavGroup } from '../nav';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

/**
 * Cabecera única: barra opaca fija, seis entradas y la acción principal.
 * Servicios, Soluciones y Academia abren un panel a todo el ancho (clic, teclado o, con ratón,
 * al detenerse 150 ms encima). En móvil, una hoja a pantalla completa con los grupos plegables.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Icon, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:click)': 'onDocClick($event)',
  },
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly nav = NAV;
  protected readonly open = signal(false);
  /** Panel de escritorio abierto. */
  protected readonly panelId = signal<string | null>(null);
  /** Grupos desplegados en el menú móvil. */
  protected readonly expanded = signal<Set<string>>(new Set());
  private hoverTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly url = signal('');
  private readonly toggleBtn = viewChild<ElementRef<HTMLButtonElement>>('toggleBtn');
  private readonly sheet = viewChild<ElementRef<HTMLElement>>('sheet');

  constructor() {
    const router = inject(Router);
    this.url.set(router.url);
    const sub = router
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.url.set((e as NavigationEnd).urlAfterRedirects);
        this.close(false);
        this.panelId.set(null);
      });
    inject(DestroyRef).onDestroy(() => {
      sub.unsubscribe();
      clearTimeout(this.hoverTimer);
    });
  }

  protected group(id: string | null): NavGroup | undefined {
    return this.nav.find((g) => g.id === id);
  }

  /** El grupo se marca si la página actual es la suya o una de sus entradas. */
  protected isActive(g: NavGroup): boolean {
    const path = this.url().split(/[?#]/)[0];
    const paths = [g.path, ...(g.items ?? []).map((i) => i.path), ...(g.more ?? []).map((i) => i.path)];
    return paths.some((p) => path === p || path.startsWith(p + '/'));
  }

  protected togglePanel(id: string): void {
    clearTimeout(this.hoverTimer);
    this.panelId.update((cur) => (cur === id ? null : id));
  }

  protected hoverIn(id: string): void {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(() => this.panelId.set(id), this.panelId() ? 0 : 150);
  }

  protected hoverOut(): void {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(() => this.panelId.set(null), 220);
  }

  protected keepPanel(): void {
    clearTimeout(this.hoverTimer);
  }

  protected isExpanded(id: string): boolean {
    return this.expanded().has(id);
  }

  protected toggleGroup(id: string): void {
    this.expanded.update((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  toggle(): void {
    if (this.open()) {
      this.close(true);
      return;
    }
    this.panelId.set(null);
    this.open.set(true);
    this.doc.body.style.overflow = 'hidden';
    setTimeout(() => this.sheet()?.nativeElement.querySelector<HTMLElement>('a, button')?.focus());
  }

  close(returnFocus: boolean): void {
    if (!this.open()) return;
    this.open.set(false);
    this.doc.body.style.overflow = '';
    if (returnFocus) this.toggleBtn()?.nativeElement.focus();
  }

  onEscape(): void {
    const id = this.panelId();
    if (id) {
      this.panelId.set(null);
      this.host.nativeElement.querySelector<HTMLElement>(`#nav-btn-${id}`)?.focus();
      return;
    }
    this.close(true);
  }

  onDocClick(event: MouseEvent): void {
    if (this.panelId() && !this.host.nativeElement.contains(event.target as Node)) this.panelId.set(null);
  }

  trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.open()) return;
    const root = this.sheet()?.nativeElement;
    if (!root) return;
    const items = [this.toggleBtn()!.nativeElement, ...Array.from(root.querySelectorAll<HTMLElement>('a, button'))].filter((el) => el.offsetParent !== null);
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && this.doc.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && this.doc.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
