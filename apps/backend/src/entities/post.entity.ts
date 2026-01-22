import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

import { Thread } from "./thread.entity";

@Entity("posts")
export class Post {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Thread, (thread) => thread.posts, { onDelete: "CASCADE" })
  thread!: Thread;

  @Column({ name: "author_id", type: "uuid" })
  authorId!: string;

  @Column()
  body!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
