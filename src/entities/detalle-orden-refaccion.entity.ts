import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "DETALLE_ORDEN_REFACCION" })
export class DetalleOrdenRefaccion {
  @PrimaryGeneratedColumn("identity", { name: "ID_DETALLE", type: "number" }) id!: number;
  @Column({ name: "ID_ORDEN", type: "number" }) idOrden!: number;
  @Column({ name: "ID_REFACCION", type: "number" }) idRefaccion!: number;
  @Column({ name: "CANTIDAD_UTILIZADA", type: "number" }) cantidadUtilizada!: number;
  @Column({ name: "PRECIO_AL_MOMENTO", type: "number", precision: 10, scale: 2 }) precioAlMomento!: number;
}