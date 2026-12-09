import { NextResponse } from "next/server";
import type { DataSource, EntityTarget, ObjectLiteral } from "typeorm";
import { apiError, notFound } from "@/lib/api-response";

type CrudConfig = { entity: EntityTarget<ObjectLiteral>; idField: string; allowed: string[]; label: string };
export function createCrudHandlers(config: CrudConfig) {
  return {
    async list(db: DataSource) {
      try { const rows = await db.getRepository(config.entity).find(); return NextResponse.json({ ok: true, datos: rows }); }
      catch (e) { return apiError(e, `No se pudieron consultar ${config.label}`); }
    },
    async get(db: DataSource, id: number) {
      try { const row = await db.getRepository(config.entity).findOneBy({ [config.idField]: id }); return row ? NextResponse.json({ ok: true, datos: row }) : notFound(config.label); }
      catch (e) { return apiError(e, `No se pudo consultar ${config.label}`); }
    },
    async create(db: DataSource, body: Record<string, unknown>) {
      try {
        const values = Object.fromEntries(Object.entries(body).filter(([key]) => config.allowed.includes(key)));
        if (!Object.keys(values).length) return NextResponse.json({ ok: false, mensaje: "Envía al menos un campo válido" }, { status: 400 });
        const repo = db.getRepository(config.entity); const saved = await repo.save(repo.create(values));
        return NextResponse.json({ ok: true, mensaje: `${config.label} creado`, datos: saved }, { status: 201 });
      } catch (e) { return apiError(e, `No se pudo crear ${config.label}`); }
    },
    async update(db: DataSource, id: number, body: Record<string, unknown>) {
      try {
        const values = Object.fromEntries(Object.entries(body).filter(([key]) => config.allowed.includes(key)));
        if (!Object.keys(values).length) return NextResponse.json({ ok: false, mensaje: "Envía al menos un campo válido" }, { status: 400 });
        const repo = db.getRepository(config.entity); const current = await repo.findOneBy({ [config.idField]: id });
        if (!current) return notFound(config.label);
        await repo.update({ [config.idField]: id }, values);
        const updated = await repo.findOneBy({ [config.idField]: id });
        return NextResponse.json({ ok: true, mensaje: `${config.label} actualizado`, datos: updated });
      } catch (e) { return apiError(e, `No se pudo actualizar ${config.label}`); }
    },
    async remove(db: DataSource, id: number) {
      try { const repo = db.getRepository(config.entity); const current = await repo.findOneBy({ [config.idField]: id }); if (!current) return notFound(config.label); await repo.delete({ [config.idField]: id }); return NextResponse.json({ ok: true, mensaje: `${config.label} eliminado` }); }
      catch (e) { return apiError(e, `No se pudo eliminar ${config.label}; verifica que no tenga registros relacionados`); }
    },
  };
}
