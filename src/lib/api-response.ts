import { NextResponse } from "next/server";
export function apiError(error: unknown, message = "Ocurrió un error en la solicitud") {
  console.error(message, error);
  const detail = error instanceof Error ? error.message : "Error desconocido";
  return NextResponse.json({ ok: false, mensaje: message, detalle: detail }, { status: 500 });
}
export function notFound(resource: string) {
  return NextResponse.json({ ok: false, mensaje: `${resource} no encontrado` }, { status: 404 });
}
