import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "MECANICO" })
export class Mecanico {
  @PrimaryGeneratedColumn("identity", { name: "ID_MECANICO", type: "number" }) id!: number;
  @Column({ name: "ID_SUCURSAL", type: "number" }) idSucursal!: number;
  @Column({ name: "NOMBRE", type: "varchar2", length: 100 }) nombre!: string;
  @Column({ name: "ESPECIALIDAD", type: "varchar2", length: 50, nullable: true }) especialidad!: string | null;
}