import { Controller, Get, Param, Query } from "@nestjs/common";

import { PersonsService } from "./persons.service";

@Controller("persons")
export class PersonsController {
  constructor(private readonly personsService: PersonsService) {}

  @Get(":rootId/children")
  async getChildren(@Param("rootId") rootId: string) {
    return this.personsService.getFamilyTree(rootId);
  }

  @Get("search")
  async search(@Query("q") query: string) {
    return this.personsService.search(query);
  }

  @Get(":personA/relation/:personB")
  async relation(@Param("personA") personA: string, @Param("personB") personB: string) {
    return { level: await this.personsService.relationLevel(personA, personB) };
  }
}
