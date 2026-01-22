import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { MaleLinePath } from "../entities/male-line-path.entity";
import { Person } from "../entities/person.entity";
import { PersonTag } from "../entities/person-tag.entity";
import { PersonsController } from "./persons.controller";
import { PersonsService } from "./persons.service";

@Module({
  imports: [TypeOrmModule.forFeature([Person, PersonTag, MaleLinePath])],
  providers: [PersonsService],
  controllers: [PersonsController]
})
export class PersonsModule {}
