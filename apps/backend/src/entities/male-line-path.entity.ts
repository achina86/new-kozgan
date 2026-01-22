import { Column, Entity, ManyToOne, PrimaryColumn } from "typeorm";

import { Person } from "./person.entity";

@Entity("male_line_path")
export class MaleLinePath {
  @PrimaryColumn({ name: "ancestor_id", type: "uuid" })
  ancestorId!: string;

  @PrimaryColumn({ name: "descendant_id", type: "uuid" })
  descendantId!: string;

  @Column({ type: "int" })
  depth!: number;

  @ManyToOne(() => Person, (person) => person.ancestorPaths, { onDelete: "CASCADE" })
  ancestor!: Person;

  @ManyToOne(() => Person, (person) => person.descendantPaths, { onDelete: "CASCADE" })
  descendant!: Person;
}
