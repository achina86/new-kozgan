import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";

import type { PersonSummary } from "./types/person-summary.type";
import { MaleLinePath } from "../entities/male-line-path.entity";
import { Person } from "../entities/person.entity";

@Injectable()
export class PersonsService {
  constructor(
    @InjectRepository(Person) private readonly personRepository: Repository<Person>,
    @InjectRepository(MaleLinePath)
    private readonly maleLineRepository: Repository<MaleLinePath>
  ) {}

  private toSummary(person: Person): PersonSummary {
    return {
      id: person.id,
      publicId: person.publicId,
      firstName: person.firstName,
      lastName: person.lastName,
      fatherId: person.fatherId,
      birthYear: person.birthYear,
      sex: person.sex,
      aboutShort: person.aboutShort,
      tags: (person.personTags ?? []).map((personTag) => personTag.tag.name)
    };
  }

  async getFamilyTree(rootId: string): Promise<PersonSummary[]> {
    const ancestors = await this.maleLineRepository.find({
      where: { ancestorId: rootId }
    });

    const descendantIds = new Set<string>([rootId]);
    ancestors.forEach((path) => descendantIds.add(path.descendantId));

    const people = await this.personRepository.find({
      where: { id: In([...descendantIds]) },
      relations: ["personTags", "personTags.tag"],
      order: { birthYear: "ASC" }
    });

    return people.map((person) => this.toSummary(person));
  }

  async search(query: string): Promise<PersonSummary[]> {
    const builder = this.personRepository
      .createQueryBuilder("person")
      .leftJoinAndSelect("person.personTags", "personTag")
      .leftJoinAndSelect("personTag.tag", "tag")
      .where(`person.first_name ILIKE :query`, { query: `%${query}%` })
      .orWhere(`person.last_name ILIKE :query`, { query: `%${query}%` })
      .orWhere(`tag.name ILIKE :query`, { query: `%${query}%` })
      .orWhere(`CAST(person.birth_year AS text) ILIKE :query`, { query: `%${query}%` })
      .limit(30);

    const people = await builder.getMany();
    return people.map((person) => this.toSummary(person));
  }

  async relationLevel(personA: string, personB: string): Promise<string> {
    const pathA = await this.maleLineRepository.find({
      where: { descendantId: personA }
    });
    const pathB = await this.maleLineRepository.find({
      where: { descendantId: personB }
    });

    type RelationCandidate = { ancestorId: string; depthA: number; depthB: number };

    const mapA = new Map<string, number>();
    pathA.forEach((path) => mapA.set(path.ancestorId, path.depth));

    const best = pathB.reduce<RelationCandidate | null>((acc, path) => {
      const depthA = mapA.get(path.ancestorId);
      if (depthA === undefined) {
        return acc;
      }
      const candidate = { ancestorId: path.ancestorId, depthA, depthB: path.depth };
      if (!acc || depthA + path.depth < acc.depthA + acc.depthB) {
        return candidate;
      }
      return acc;
    }, null);

    if (!best) {
      throw new NotFoundException("Общий предок не найден");
    }

    return this.formatRelation(best.depthA, best.depthB);
  }

  private formatRelation(depthA: number, depthB: number) {
    if (depthA === 1 && depthB === 1) {
      return "родные братья / сестры";
    }
    const maxDepth = Math.max(depthA, depthB);
    const minDepth = Math.min(depthA, depthB);
    const diff = Math.abs(depthA - depthB);

    if (depthA === depthB) {
      return `${Math.max(depthA, depthB) - 1}-юродные`;
    }

    return `${maxDepth - 1}-юродные с разницей поколений ${diff}`;
  }
}
