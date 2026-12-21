import { describe, expect, it } from 'vitest';
import { normalize, ruleReply } from './rules';

describe('Spark Assistant (reglas)', () => {
  it('normaliza tildes y signos', () => {
    expect(normalize('¡Facturación  y ALMACÉN!')).toBe('facturacion y almacen');
  });

  it('sugiere inventario para una distribuidora', () => {
    const r = ruleReply('Tengo una distribuidora y necesito controlar mis inventarios.');
    expect(r.understood).toBe(true);
    expect(r.solution?.slug).toBe('sistema-de-inventario');
    expect(r.matched).toContain('distribuidora');
    expect(r.modules.length).toBeGreaterThan(0);
    expect(r.toQuote).toContain('Plazo deseado y presupuesto aproximado');
  });

  it('sugiere CRM cuando habla de vendedores y clientes', () => {
    const r = ruleReply('Mis vendedores llevan los clientes en Excel y perdemos el seguimiento.');
    expect(r.solution?.slug).toBe('crm-comercial');
    expect(r.projectType).toBe('crm');
  });

  it('suma temas secundarios como módulos', () => {
    const r = ruleReply('Quiero vender en linea con carrito y controlar el stock de mis productos');
    expect(r.solution?.slug).toBe('tienda-en-linea');
    expect(r.intro).toContain('También detecté');
  });

  it('pide más contexto si no entiende el mensaje', () => {
    const r = ruleReply('hola');
    expect(r.understood).toBe(false);
    expect(r.solution).toBeUndefined();
    expect(r.modules).toEqual([]);
  });

  it('recomienda una auditoría para un sistema heredado y lento, sin plan', () => {
    const r = ruleReply('Heredamos un sistema lento y nadie sabe bien cómo funciona.');
    expect(r.kind).toBe('servicio');
    expect(r.solution?.path).toBe('/servicios/auditoria-de-software');
    expect(r.projectType).toBe('auditoria');
    expect(r.plan).toBeUndefined();
    expect(r.intro).toContain('una auditoría de software');
  });

  it('recomienda arquitectura y bases de datos cuando habla de modelo de datos o microservicios', () => {
    const r = ruleReply('Queremos pasar el monolito a microservicios y rediseñar el modelo de datos');
    expect(r.solution?.path).toBe('/servicios/arquitectura-y-bases-de-datos');
    expect(r.projectType).toBe('arquitectura');
  });

  it('recomienda consultoría para elegir tecnología o revisar una propuesta', () => {
    const r = ruleReply('Necesito una segunda opinion sobre la propuesta de un proveedor y que tecnologia elegir');
    expect(r.solution?.path).toBe('/servicios/consultoria-tecnologica');
    expect(r.projectType).toBe('consultoria');
  });

  it('lleva a la academia cuando se quiere aprender o capacitar a un equipo', () => {
    const r = ruleReply('Quiero capacitar a mi equipo en Java y Spring Boot');
    expect(r.solution?.path).toBe('/academia');
    expect(r.projectType).toBe('capacitacion');
    expect(r.solution?.why).toContain('gratuitas');
  });

  it('no mezcla los módulos de un servicio con los de un sistema', () => {
    const r = ruleReply('Necesitamos una auditoria del sistema de inventario porque esta lento');
    expect(r.kind).toBe('servicio');
    expect(r.modules).not.toContain('Catálogo de productos');
    expect(r.intro).toContain('misma conversación');
  });
});
