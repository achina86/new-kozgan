import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("subscriptions")
export class Subscription {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @Column({ name: "subscription_status" })
  status!: string;

  @Column({ name: "paid_until", type: "timestamptz", nullable: true })
  paidUntil!: Date | null;

  @Column()
  provider!: string;

  @Column({ name: "external_payment_id", type: "text", nullable: true })
  externalPaymentId!: string | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;
}
