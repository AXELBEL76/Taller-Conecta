import "reflect-metadata";
import { DataSource } from "typeorm";
import {
  Cliente, Vehiculo, Sucursal, Mecanico, CatalogoServicio,
  Cita, OrdenServicio, RefaccionInventario, DetalleOrdenRefaccion,
} from "@/entities";

const walletPath = process.env.TNS_ADMIN;

if (!process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_CONNECT_STRING || !walletPath) {
  throw new Error("Faltan variables de conexión a Oracle en .env.local");
}

const globalForOracle = globalThis as typeof globalThis & { oracleDataSource?: DataSource };

export const AppDataSource = globalForOracle.oracleDataSource ?? new DataSource({
  type: "oracle",
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectString: process.env.DB_CONNECT_STRING,
  extra: {
    configDir: walletPath,
    walletLocation: process.env.DB_WALLET_LOCATION || walletPath,
    walletPassword: process.env.DB_WALLET_PASSWORD || undefined,
  },
  synchronize: false,
  logging: process.env.NODE_ENV === "development",
  entities: [Cliente, Vehiculo, Sucursal, Mecanico, CatalogoServicio, Cita, OrdenServicio, RefaccionInventario, DetalleOrdenRefaccion],
});

globalForOracle.oracleDataSource = AppDataSource;

export async function getDataSource(): Promise<DataSource> {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  return AppDataSource;
}
