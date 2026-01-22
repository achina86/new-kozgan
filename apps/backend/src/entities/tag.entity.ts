import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

import { PersonTag } from "./person-tag.entity";

@Entity("tags")
export class Tag {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true })
  name!: string;

  @OneToMany(() => PersonTag, (personTag) => personTag.tag)
  personTags!: PersonTag[];
}
