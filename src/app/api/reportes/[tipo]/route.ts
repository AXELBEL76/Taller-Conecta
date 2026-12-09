
import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { obtenerReporte } from "@/services/reports.service";

export async function GET(
  request: Request,
  context: { params: Promise<{ tipo: string }> }
) {
  try {
    const { tipo } = await context.params;

    const reportesPermitidos = [
      "ordenes",
      "citas",
      "vehiculos",
      "mecanicos",
      "refacciones",
    ];

    if (!reportesPermitidos.includes(tipo)) {
      return NextResponse.json(
        { ok: false, mensaje: "Reporte no encontrado" },
        { status: 404 }
      );
    }

    const db = await getDataSource();
    const datos = await obtenerReporte(db, tipo);

    return NextResponse.json({
      ok: true,
      datos,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        mensaje: "No se pudo consultar el reporte",
        detalle: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
