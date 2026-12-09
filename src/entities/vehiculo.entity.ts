import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity({ name: "VEHICULO" })
export class Vehiculo {
  @PrimaryGeneratedColumn("identity", { name: "ID_VEHICULO", type: "number" }) id!: number;
  @Column({ name: "ID_CLIENTE", type: "number" }) idCliente!: number;
  @Column({ name: "MARCA", type: "varchar2", length: 50 }) marca!: string;
  @Column({ name: "MODELO", type: "varchar2", length: 50 }) modelo!: string;
  @Column({ name: "PLACAS", type: "varchar2", length: 20, unique: true }) placas!: string;
}