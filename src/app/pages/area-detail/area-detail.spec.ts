import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SERVICE_AREAS } from '../../data/areas.data';
import { AreaDetail } from './area-detail';

function render(slug: string): HTMLElement {
  const f = TestBed.createComponent(AreaDetail);
  f.componentRef.setInput('area', slug);
  f.detectChanges();
  return f.nativeElement as HTMLElement;
}

describe('AreaDetail', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AreaDetail], providers: [provideRouter([])] });
  });

  it('pinta cada área con su título, servicios, CTA y el resto de áreas', () => {
    for (const a of SERVICE_AREAS) {
      const el = render(a.slug);
      expect(el.querySelectorAll('h1').length).toBe(1);
      expect(el.querySelector('h1')?.textContent).toContain(a.name);
      expect(el.querySelectorAll('.svc-list li').length).toBe(a.services.length);
      const cta = el.querySelector<HTMLAnchorElement>('.head-ctas .btn-primary');
      expect(cta?.textContent).toContain(a.cta.label);
      expect(cta?.getAttribute('href')).toContain(`tipo=${a.cta.quoteType}`);
      expect(el.querySelector('app-area-visual figure')?.getAttribute('data-area')).toBe(a.slug);
      expect(el.querySelectorAll('.grid-4 .tile').length).toBe(SERVICE_AREAS.length - 1);
    }
  });

  it('presenta la auditoría como informe con entregables', () => {
    const el = render('auditoria-de-software');
    expect(el.querySelector('#informe')).not.toBeNull();
    expect(el.querySelectorAll('#informe .deliv li').length).toBeGreaterThan(0);
  });

  it('muestra un estado de no encontrado para un slug desconocido o la academia', () => {
    expect(render('no-existe').querySelector('h1')?.textContent).toContain('No encontramos');
    expect(render('academia').querySelector('h1')?.textContent).toContain('No encontramos');
  });
});
