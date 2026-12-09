import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const db = await getDataSource();
    const rows = await db.query("SELECT USER AS USUARIO FROM DUAL");
    return NextResponse.json({ ok: true, mensaje: "Conexion con Oracle exitosa", usuario: rows[0]?.USUARIO });
  } catch (error) {
    console.error("Error de conexion Oracle:", error);
    return NextResponse.json({ ok: false, mensaje: "No se pudo conectar con Oracle", error: error instanceof Error ? error.message : "Error desconocido" }, { status: 500 });
  }
}
