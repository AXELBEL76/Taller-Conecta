import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "ORDEN_SERVICIO" })
export class OrdenServicio {
  @PrimaryGeneratedColumn("identity", { name: "ID_ORDEN", type: "number" }) id!: number;
  @Column({ name: "ID_VEHICULO", type: "number" }) idVehiculo!: number;
  @Column({ name: "ID_MECANICO", type: "number" }) idMecanico!: number;
  @Column({ name: "ID_SUCURSAL", type: "number" }) idSucursal!: number;
  @Column({ name: "ID_SERVICIO", type: "number" }) idServicio!: number;
  @Column({ name: "ID_CITA", type: "number", nullable: true }) idCita!: number | null;
  @Column({ name: "ETAPA", type: "varchar2", length: 30 }) etapa!: string;
  @Column({ name: "DIAGNOSTICO_MECANICO", type: "varchar2", length: 250, nullable: true }) diagnosticoMecanico!: string | null;
  @Column({ name: "ESTADO_AUTORIZACION", type: "varchar2", length: 30, nullable: true }) estadoAutorizacion!: string | null;
  @Column({ name: "FECHA_INGRESO", type: "date" }) fechaIngreso!: Date;
  @Column({ name: "FECHA_ENTREGA", type: "date", nullable: true }) fechaEntrega!: Date | null;
  @Column({ name: "TOTAL_COTIZADO", type: "number", precision: 10, scale: 2, nullable: true }) totalCotizado!: number | null;
}