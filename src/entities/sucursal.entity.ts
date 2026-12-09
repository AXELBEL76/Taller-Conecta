import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "SUCURSAL" })
export class Sucursal {
  @PrimaryGeneratedColumn("identity", { name: "ID_SUCURSAL", type: "number" }) id!: number;
  @Column({ name: "NOMBRE", type: "varchar2", length: 100 }) nombre!: string;
  @Column({ name: "CIUDAD", type: "varchar2", length: 50 }) ciudad!: string;
  @Column({ name: "DIRECCION", type: "varchar2", length: 150, nullable: true }) direccion!: string | null;
}