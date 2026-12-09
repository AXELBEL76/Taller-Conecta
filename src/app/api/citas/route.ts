import { NextRequest, NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { createCrudHandlers } from "@/lib/crud";
import { Cita } from "@/entities/cita.entity";
export const runtime = "nodejs";
const crud = createCrudHandlers({ entity: Cita, idField: "id", allowed: ['idCliente', 'idVehiculo', 'idSucursal', 'fechaProgramada', 'estadoCita'], label: "Cita" });
export async function GET() { try { return await crud.list(await getDataSource()); } catch (e) { return NextResponse.json({ ok:false, mensaje: e instanceof Error ? e.message : "Error de conexión" }, {status:500}); } }
export async function POST(req: NextRequest) { try { const body = await req.json(); return await crud.create(await getDataSource(), body); } catch (e) { return NextResponse.json({ok:false,mensaje:e instanceof Error ? e.message : "Error de solicitud"}, {status:400}); } }
