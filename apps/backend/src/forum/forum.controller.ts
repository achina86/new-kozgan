import { Controller, Get, Param, Query } from "@nestjs/common";

import { ForumService } from "./forum.service";

@Controller("forum")
export class ForumController {
  constructor(private readonly forumService: ForumService) {}

  @Get("threads")
  async listThreads(@Query("limit") limit = "5") {
    return this.forumService.listThreads(Number(limit));
  }

  @Get("threads/:id/posts")
  async listPosts(@Param("id") id: string) {
    return this.forumService.findPosts(id);
  }
}
