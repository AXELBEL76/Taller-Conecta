import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "CATALOGO_SERVICIO" })
export class CatalogoServicio {
  @PrimaryGeneratedColumn("identity", { name: "ID_SERVICIO", type: "number" }) id!: number;
  @Column({ name: "NOMBRE_SERVICIO", type: "varchar2", length: 100 }) nombreServicio!: string;
  @Column({ name: "TIEMPO_ESTIMADO_HRS", type: "number", precision: 4, scale: 1, nullable: true }) tiempoEstimadoHrs!: number | null;
  @Column({ name: "PRECIO_BASE", type: "number", precision: 10, scale: 2 }) precioBase!: number;
}