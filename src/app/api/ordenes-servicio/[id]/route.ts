import { NextRequest, NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { createCrudHandlers } from "@/lib/crud";
import { OrdenServicio } from "@/entities/orden-servicio.entity";
export const runtime = "nodejs";
const crud = createCrudHandlers({ entity: OrdenServicio, idField: "id", allowed: ['idVehiculo', 'idMecanico', 'idSucursal', 'idServicio', 'idCita', 'etapa', 'diagnosticoMecanico', 'estadoAutorizacion', 'fechaIngreso', 'fechaEntrega', 'totalCotizado'], label: "OrdenServicio" });
type Context = { params: Promise<{ id: string }> };
async function readId(context: Context) { const id = Number((await context.params).id); if (!Number.isInteger(id) || id <= 0) throw new Error("El ID debe ser un entero positivo"); return id; }
export async function GET(_req: NextRequest, context: Context) { try { return await crud.get(await getDataSource(), await readId(context)); } catch (e) { return NextResponse.json({ok:false,mensaje:e instanceof Error ? e.message : "Error"}, {status:400}); } }
export async function PUT(req: NextRequest, context: Context) { try { const id = await readId(context); return await crud.update(await getDataSource(), id, await req.json()); } catch (e) { return NextResponse.json({ok:false,mensaje:e instanceof Error ? e.message : "Error"}, {status:400}); } }
export async function DELETE(_req: NextRequest, context: Context) { try { return await crud.remove(await getDataSource(), await readId(context)); } catch (e) { return NextResponse.json({ok:false,mensaje:e instanceof Error ? e.message : "Error"}, {status:400}); } }
