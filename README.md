# Taller Conecta API
Beltrán Silva Axel Andrés Fócil Torres Emiliano Mares Cardoza Dean Fernando Mendoza López Christian Eduardo
## Descripción del proyecto

Taller Conecta es un sistema desarrollado para administrar la información de un taller mecánico. Permite gestionar clientes, vehículos, sucursales, citas y órdenes de servicio mediante una API conectada a Oracle Autonomous Database.

El proyecto fue desarrollado utilizando Next.js y TypeScript.

## Tecnologías utilizadas

- Next.js
- TypeScript
- Node.js
- Oracle Autonomous Database
- TypeORM
- oracledb
- Vitest

## Conexión a la base de datos

La aplicación se conecta a Oracle Autonomous Database mediante VPN y Wallet.

Se utiliza TypeORM para administrar la conexión y las consultas a la base de datos. La opción `synchronize` se encuentra desactivada para evitar modificaciones automáticas en la estructura de las tablas.

## Operaciones CRUD

Se implementaron operaciones CRUD para las siguientes tablas:

- CLIENTE
- VEHICULO
- SUCURSAL
- CITA
- ORDEN_SERVICIO

Cada módulo permite consultar todos los registros, consultar por identificador, insertar, actualizar y eliminar información.

## Reportes INNER JOIN

Se implementaron cinco reportes para relacionar información de diferentes tablas:

1. Órdenes de servicio con información de vehículos, clientes, mecánicos, sucursales y servicios.
2. Citas con información de clientes, vehículos y sucursales.
3. Vehículos relacionados con sus clientes.
4. Mecánicos relacionados con sus sucursales.
5. Refacciones utilizadas en las órdenes de servicio.

## Mapper

Se implementó un mapper para transformar los nombres de las columnas obtenidas de Oracle a propiedades en formato camelCase.

## Pruebas automatizadas

Se utilizó Vitest para realizar pruebas automatizadas de los cinco reportes.

Se realizaron pruebas de respuesta correcta y de manejo de errores para cada reporte.

Para ejecutar las pruebas:

```bash
npm test
```

## Instalación y ejecución

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Crear el archivo `.env.local` utilizando como referencia `.env.example`.
4. Configurar las credenciales de Oracle y la ubicación del Wallet.
5. Iniciar la aplicación:

```bash
npm run dev
```

## Compilación

Para verificar la compilación de producción:

```bash
npm run build
```

## Seguridad

No se deben publicar contraseñas, archivos `.env.local`, archivos privados del Wallet de Oracle ni carpetas de dependencias como `node_modules`.
