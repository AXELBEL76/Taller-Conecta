import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "CLIENTE" })
export class Cliente {
  @PrimaryGeneratedColumn("identity", { name: "ID_CLIENTE", type: "number" }) id!: number;
  @Column({ name: "NOMBRE", type: "varchar2", length: 100 }) nombre!: string;
  @Column({ name: "TELEFONO", type: "varchar2", length: 20, nullable: true }) telefono!: string | null;
  @Column({ name: "CORREO", type: "varchar2", length: 100, nullable: true }) correo!: string | null;
}