import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "CITA" })
export class Cita {
  @PrimaryGeneratedColumn("identity", { name: "ID_CITA", type: "number" }) id!: number;
  @Column({ name: "ID_CLIENTE", type: "number" }) idCliente!: number;
  @Column({ name: "ID_VEHICULO", type: "number" }) idVehiculo!: number;
  @Column({ name: "ID_SUCURSAL", type: "number" }) idSucursal!: number;
  @Column({ name: "FECHA_PROGRAMADA", type: "date" }) fechaProgramada!: Date;
  @Column({ name: "ESTADO_CITA", type: "varchar2", length: 30 }) estadoCita!: string;
}