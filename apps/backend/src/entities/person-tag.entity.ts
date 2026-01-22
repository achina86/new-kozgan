import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

import { Person } from "./person.entity";
import { Tag } from "./tag.entity";

@Entity("person_tags")
export class PersonTag {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Person, (person) => person.personTags, { onDelete: "CASCADE" })
  @JoinColumn({ name: "person_id" })
  person!: Person;

  @ManyToOne(() => Tag, (tag) => tag.personTags, { eager: true, onDelete: "CASCADE" })
  @JoinColumn({ name: "tag_id" })
  tag!: Tag;
}
