import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Post } from "../entities/post.entity";
import { Thread } from "../entities/thread.entity";
import { ForumController } from "./forum.controller";
import { ForumService } from "./forum.service";

@Module({
  imports: [TypeOrmModule.forFeature([Thread, Post])],
  providers: [ForumService],
  controllers: [ForumController]
})
export class ForumModule {}
