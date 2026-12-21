import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { ACADEMY_COURSES, ACADEMY_TOTAL_LESSONS } from '../../data/academy.data';
import { AREAS, CAPABILITIES, REASONS } from '../../data/areas.data';
import { PROCESS } from '../../data/process.data';
import { findProject, Project } from '../../data/projects.data';
import { DEMO_MODULES } from '../../features/demo/demo-modules';
import { Icon } from '../../shared/icon/icon';

interface TechItem {
  name: string;
  /** Logotipo real (public/icons, CC0); sin logotipo permitido se escribe solo el nombre. */
  icon?: string;
  ink?: boolean;
  wide?: boolean;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = SITE;
  protected readonly areas = AREAS;
  protected readonly capabilities = CAPABILITIES;
  protected readonly reasons = REASONS;
  protected readonly process = PROCESS;
  protected readonly courses = ACADEMY_COURSES;
  protected readonly totalLessons = ACADEMY_TOTAL_LESSONS;
  protected readonly demoCount = DEMO_MODULES.length;
  protected readonly mailto = SITE.email ? `mailto:${SITE.email}?subject=${encodeURIComponent('Proyecto para SoftSpark')}` : null;

  /** Tres ejemplos por área para las tarjetas de servicios. */
  protected readonly areaExamples: Record<string, string[]> = {
    'desarrollo-de-software': ['ERP y CRM', 'APIs REST', 'Dashboards'],
    'desarrollo-web': ['Landing pages', 'Webs corporativas', 'E-commerce'],
    'arquitectura-y-bases-de-datos': ['Microservicios', 'Modelado de datos', 'Optimización SQL'],
    'auditoria-de-software': ['Código fuente', 'Deuda técnica', 'Rendimiento'],
    'consultoria-tecnologica': ['Selección de stack', 'Hojas de ruta', 'Startups'],
    academia: ['Java y Spring Boot', 'Mentorías', 'Empresas'],
  };

  /** Solo lo que el equipo usa de verdad (ver tech.data.ts y el perfil del fundador). */
  protected readonly tech: { label: string; mono: string; items: TechItem[] }[] = [
    {
      label: 'Frontend',
      mono: 'frontend/',
      items: [{ name: 'Angular', icon: 'angular' }, { name: 'TypeScript', icon: 'typescript' }, { name: 'RxJS', icon: 'reactivex' }, { name: 'HTML y CSS', icon: 'html-5' }],
    },
    {
      label: 'Backend',
      mono: 'backend/',
      items: [{ name: 'Java', icon: 'java' }, { name: 'Spring Boot', icon: 'spring' }, { name: 'Spring WebFlux', icon: 'spring' }, { name: 'OpenAPI', icon: 'openapi' }],
    },
    {
      label: 'Datos y mensajería',
      mono: 'data/',
      items: [{ name: 'SQL Server' }, { name: 'Oracle Database', icon: 'oracle', wide: true }, { name: 'MongoDB', icon: 'mongodb' }, { name: 'Redis', icon: 'redis' }, { name: 'Kafka', icon: 'kafka', ink: true }],
    },
    {
      label: 'DevOps y nube',
      mono: 'devops/',
      items: [{ name: 'Docker', icon: 'docker' }, { name: 'Kubernetes', icon: 'kubernetes' }, { name: 'Microsoft Azure', icon: 'azure' }, { name: 'Git', icon: 'git-icon' }, { name: 'GitHub', icon: 'github', ink: true }],
    },
  ];

  protected readonly featured: Project = findProject('apuntes-java-backend')!;
  protected readonly concepts: Project[] = ['erp-distribuidora', 'crm-equipo-comercial'].map((s) => findProject(s)!);

  constructor() {
    const seo = inject(Seo);
    seo.set({
      title: 'Inicio',
      description:
        'SoftSpark diseña, desarrolla y optimiza software: aplicaciones web, sistemas empresariales, arquitectura y bases de datos, auditoría técnica, consultoría y formación en Java.',
      path: '',
    });
    seo.organization();
  }
}
