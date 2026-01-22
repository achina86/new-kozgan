import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Subscription } from "../entities/subscription.entity";
import { BillingController } from "./billing.controller";
import { BillingService } from "./billing.service";

@Module({
  imports: [TypeOrmModule.forFeature([Subscription])],
  providers: [BillingService],
  controllers: [BillingController]
})
export class BillingModule {}
