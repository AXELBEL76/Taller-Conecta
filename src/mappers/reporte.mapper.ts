
export function mapearReporte(
  filas: Record<string, unknown>[]
) {
  return filas.map((fila) => {
    const resultado: Record<string, unknown> = {};

    for (const [clave, valor] of Object.entries(fila)) {
      const nombre = clave
        .toLowerCase()
        .replace(/_([a-z])/g, (_, letra: string) =>
          letra.toUpperCase()
        );

      resultado[nombre] = valor;
    }

    return resultado;
  });
}
