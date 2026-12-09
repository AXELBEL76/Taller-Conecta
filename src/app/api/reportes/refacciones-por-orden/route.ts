
import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { obtenerReporte } from "@/services/reports.service";

export const runtime = "nodejs";

export async function GET() {
  try {
    const db = await getDataSource();
    const datos = await obtenerReporte(db, "refacciones");

    return NextResponse.json({
      ok: true,
      datos,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        mensaje: "No se pudo consultar el reporte de refacciones",
        detalle: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
