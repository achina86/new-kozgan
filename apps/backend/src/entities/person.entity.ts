import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

import { MaleLinePath } from "./male-line-path.entity";
import { PersonTag } from "./person-tag.entity";

@Entity("persons")
export class Person {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "public_id", unique: true })
  publicId!: string;

  @Column({ name: "father_id", type: "uuid", nullable: true })
  fatherId!: string | null;

  @Column({ type: "char", length: 1 })
  sex!: "M" | "F";

  @Column({ name: "first_name" })
  firstName!: string;

  @Column({ name: "last_name" })
  lastName!: string;

  @Column({ name: "birth_year", type: "int" })
  birthYear!: number;

  @Column({ name: "about_short", type: "text", nullable: true })
  aboutShort!: string | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @OneToMany(() => PersonTag, (tag) => tag.person)
  personTags!: PersonTag[];

  @OneToMany(() => MaleLinePath, (path) => path.ancestor)
  ancestorPaths!: MaleLinePath[];

  @OneToMany(() => MaleLinePath, (path) => path.descendant)
  descendantPaths!: MaleLinePath[];
}
