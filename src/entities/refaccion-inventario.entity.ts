import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "REFACCION_INVENTARIO" })
export class RefaccionInventario {
  @PrimaryGeneratedColumn("identity", { name: "ID_REFACCION", type: "number" }) id!: number;
  @Column({ name: "ID_SUCURSAL", type: "number" }) idSucursal!: number;
  @Column({ name: "NOMBRE", type: "varchar2", length: 100 }) nombre!: string;
  @Column({ name: "PRECIO_UNITARIO", type: "number", precision: 10, scale: 2 }) precioUnitario!: number;
  @Column({ name: "STOCK", type: "number" }) stock!: number;
}