
import { describe, it, expect, vi, beforeEach } from "vitest";
import { DataSource } from "typeorm";
import { obtenerReporte } from "./reports.service";

const queryMock = vi.fn();

const db = {
  query: queryMock,
} as unknown as DataSource;

const reportes = [
  "ordenes",
  "citas",
  "vehiculos",
  "mecanicos",
  "refacciones",
] as const;

describe("Reportes Taller Conecta", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each(reportes)(
    "%s devuelve resultados correctamente",
    async (tipo) => {
      const resultadoEsperado = [{ ID: 1 }];

      queryMock.mockResolvedValueOnce(resultadoEsperado);

      const resultado = await obtenerReporte(db, tipo);

      expect(resultado).toEqual(resultadoEsperado);
      expect(queryMock).toHaveBeenCalledOnce();

      const consulta = queryMock.mock.calls[0][0];

      expect(consulta).toContain("INNER JOIN");
    }
  );

  it.each(reportes)(
    "%s propaga errores de consulta",
    async (tipo) => {
      queryMock.mockRejectedValueOnce(
        new Error("Error de prueba")
      );

      await expect(
        obtenerReporte(db, tipo)
      ).rejects.toThrow("Error de prueba");

      expect(queryMock).toHaveBeenCalledOnce();
    }
  );
});
