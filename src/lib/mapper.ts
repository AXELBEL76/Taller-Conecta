/** Convierte nombres de columnas Oracle (ID_CLIENTE) a propiedades camelCase. */
export function mapOracleRow<T extends Record<string, unknown>>(row: T) {
  return Object.fromEntries(Object.entries(row).map(([key, value]) => {
    const camel = key.toLowerCase().replace(/_([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());
    return [camel, value];
  }));
}
export function mapOracleRows<T extends Record<string, unknown>>(rows: T[]) {
  return rows.map((row) => mapOracleRow(row));
}
