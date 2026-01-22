import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Post } from "../entities/post.entity";
import { Thread } from "../entities/thread.entity";

@Injectable()
export class ForumService {
  constructor(
    @InjectRepository(Thread) private readonly threadRepository: Repository<Thread>,
    @InjectRepository(Post) private readonly postRepository: Repository<Post>
  ) {}

  async listThreads(limit = 5) {
    return this.threadRepository.find({
      take: limit,
      order: { createdAt: "DESC" }
    });
  }

  async findPosts(threadId: string) {
    return this.postRepository.find({
      where: { thread: { id: threadId } },
      order: { createdAt: "DESC" }
    });
  }
}
