
import { DataSource } from "typeorm";

export async function obtenerReporte(db: DataSource, tipo: string) {
  switch (tipo) {

    // ==========================================
    // REPORTE 1: ORDENES DE SERVICIO
    // Relaciona orden, vehiculo, cliente,
    // mecanico, sucursal y catalogo de servicio.
    // ==========================================
    case "ordenes":
      return await db.query(`
        SELECT
          o.ID_ORDEN,
          o.ETAPA,
          o.DIAGNOSTICO_MECANICO,
          o.ESTADO_AUTORIZACION,
          o.FECHA_INGRESO,
          o.FECHA_ENTREGA,
          o.TOTAL_COTIZADO,

          v.ID_VEHICULO,
          v.MARCA,
          v.MODELO,
          v.PLACAS,

          c.ID_CLIENTE,
          c.NOMBRE AS NOMBRE_CLIENTE,
          c.TELEFONO,
          c.CORREO,

          m.ID_MECANICO,
          m.NOMBRE AS NOMBRE_MECANICO,
          m.ESPECIALIDAD,

          s.ID_SUCURSAL,
          s.NOMBRE AS NOMBRE_SUCURSAL,
          s.CIUDAD,

          cs.ID_SERVICIO,
          cs.NOMBRE_SERVICIO,
          cs.PRECIO_BASE,
          cs.TIEMPO_ESTIMADO_HRS

        FROM ORDEN_SERVICIO o

        INNER JOIN VEHICULO v
          ON o.ID_VEHICULO = v.ID_VEHICULO

        INNER JOIN CLIENTE c
          ON v.ID_CLIENTE = c.ID_CLIENTE

        INNER JOIN MECANICO m
          ON o.ID_MECANICO = m.ID_MECANICO

        INNER JOIN SUCURSAL s
          ON o.ID_SUCURSAL = s.ID_SUCURSAL

        INNER JOIN CATALOGO_SERVICIO cs
          ON o.ID_SERVICIO = cs.ID_SERVICIO

        ORDER BY o.ID_ORDEN
      `);

    // ==========================================
    // REPORTE 2: CITAS
    // Relaciona citas con clientes, vehiculos
    // y sucursales.
    // ==========================================
    case "citas":
      return await db.query(`
        SELECT
          ci.ID_CITA,
          ci.FECHA_PROGRAMADA,
          ci.ESTADO_CITA,

          c.ID_CLIENTE,
          c.NOMBRE AS NOMBRE_CLIENTE,
          c.TELEFONO,
          c.CORREO,

          v.ID_VEHICULO,
          v.MARCA,
          v.MODELO,
          v.PLACAS,

          s.ID_SUCURSAL,
          s.NOMBRE AS NOMBRE_SUCURSAL,
          s.CIUDAD,
          s.DIRECCION

        FROM CITA ci

        INNER JOIN CLIENTE c
          ON ci.ID_CLIENTE = c.ID_CLIENTE

        INNER JOIN VEHICULO v
          ON ci.ID_VEHICULO = v.ID_VEHICULO

        INNER JOIN SUCURSAL s
          ON ci.ID_SUCURSAL = s.ID_SUCURSAL

        ORDER BY ci.ID_CITA
      `);

    // ==========================================
    // REPORTE 3: VEHICULOS Y CLIENTES
    // Relaciona cada vehiculo con su propietario.
    // ==========================================
    case "vehiculos":
      return await db.query(`
        SELECT
          v.ID_VEHICULO,
          v.MARCA,
          v.MODELO,
          v.PLACAS,

          c.ID_CLIENTE,
          c.NOMBRE AS NOMBRE_CLIENTE,
          c.TELEFONO,
          c.CORREO

        FROM VEHICULO v

        INNER JOIN CLIENTE c
          ON v.ID_CLIENTE = c.ID_CLIENTE

        ORDER BY v.ID_VEHICULO
      `);

    // ==========================================
    // REPORTE 4: MECANICOS Y SUCURSALES
    // Relaciona mecanicos con su sucursal.
    // ==========================================
    case "mecanicos":
      return await db.query(`
        SELECT
          m.ID_MECANICO,
          m.NOMBRE AS NOMBRE_MECANICO,
          m.ESPECIALIDAD,

          s.ID_SUCURSAL,
          s.NOMBRE AS NOMBRE_SUCURSAL,
          s.CIUDAD,
          s.DIRECCION

        FROM MECANICO m

        INNER JOIN SUCURSAL s
          ON m.ID_SUCURSAL = s.ID_SUCURSAL

        ORDER BY m.ID_MECANICO
      `);

    // ==========================================
    // REPORTE 5: REFACCIONES POR ORDEN
    // Relaciona el detalle de orden con las
    // ordenes de servicio y el inventario.
    // ==========================================
    case "refacciones":
      return await db.query(`
        SELECT
          d.ID_DETALLE,
          d.ID_ORDEN,
          d.ID_REFACCION,
          d.CANTIDAD_UTILIZADA,
          d.PRECIO_AL_MOMENTO,

          (d.CANTIDAD_UTILIZADA * d.PRECIO_AL_MOMENTO)
            AS SUBTOTAL,

          o.ETAPA,
          o.FECHA_INGRESO,
          o.ESTADO_AUTORIZACION,

          r.NOMBRE AS NOMBRE_REFACCION,
          r.PRECIO_UNITARIO AS PRECIO_ACTUAL,
          r.STOCK

        FROM DETALLE_ORDEN_REFACCION d

        INNER JOIN ORDEN_SERVICIO o
          ON d.ID_ORDEN = o.ID_ORDEN

        INNER JOIN REFACCION_INVENTARIO r
          ON d.ID_REFACCION = r.ID_REFACCION

        ORDER BY d.ID_DETALLE
      `);

    default:
      throw new Error(`El reporte "${tipo}" no existe`);
  }
}
