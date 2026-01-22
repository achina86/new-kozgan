import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "phone_number", unique: true })
  phoneNumber!: string;

  @Column({ name: "display_name" })
  displayName!: string;

  @Column({ name: "is_verified", default: false })
  isVerified!: boolean;

  @Column({ name: "refresh_token", nullable: true })
  refreshToken!: string | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
