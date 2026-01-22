import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Subscription } from "../entities/subscription.entity";

@Injectable()
export class BillingService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>
  ) {}

  async listActive() {
    return this.subscriptionRepository.find({
      where: { status: "active" },
      order: { paidUntil: "DESC" }
    });
  }
}
