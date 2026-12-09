# Taller Conecta API

API REST desarrollada con Next.js App Router, TypeScript, TypeORM y Oracle Autonomous Database.

## Requisitos
- Node.js 20 o superior (el proyecto fue preparado para el entorno Node instalado).
- Oracle Autonomous Database encendida y accesible por VPN.
- Wallet de Oracle disponible localmente.

## Configuración
1. Copiar `.env.example` a `.env.local`.
2. Completar usuario `TALLER_CONECTA`, contraseña, alias TNS y rutas locales del Wallet.
3. No subir `.env.local`, contraseñas ni archivos Wallet a GitHub.
4. Ejecutar el script `sql/taller_conecta.sql` conectado como `TALLER_CONECTA` en un esquema limpio.
5. Instalar dependencias con `npm install`.
6. Iniciar con `npm run dev`.

## Conexión
- `GET /api/db-test`: comprueba la conexión y devuelve el usuario Oracle.
- `synchronize: false`: la estructura se administra mediante el script SQL.

## CRUD
| Recurso | Endpoints |
|---|---|
| Clientes | `/api/clientes` y `/api/clientes/:id` |
| Vehículos | `/api/vehiculos` y `/api/vehiculos/:id` |
| Sucursales | `/api/sucursales` y `/api/sucursales/:id` |
| Citas | `/api/citas` y `/api/citas/:id` |
| Órdenes | `/api/ordenes-servicio` y `/api/ordenes-servicio/:id` |

Cada colección admite GET y POST. Cada recurso por ID admite GET, PUT y DELETE.

## Reportes INNER JOIN
- `GET /api/reportes/ordenes`
- `GET /api/reportes/citas`
- `GET /api/reportes/vehiculos`
- `GET /api/reportes/mecanicos`
- `GET /api/reportes/refacciones-por-orden`

Los resultados de reportes pasan por `mapOracleRows`, que transforma nombres de columnas Oracle a camelCase.

## Pruebas
- `npm test`: ejecuta 10 pruebas unitarias de los cinco servicios de reportes (éxito y error simulado).
- Estas pruebas aíslan el servicio mediante un mock de la consulta; no sustituyen la prueba de integración con Oracle.

## Seguridad
No subir `.env.local`, contraseñas, Wallet, `node_modules` ni datos personales reales. Usar exclusivamente datos de prueba.
