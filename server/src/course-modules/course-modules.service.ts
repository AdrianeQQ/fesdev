import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CourseModule } from "./entities/course-module.entity";

@Injectable()
export class CourseModulesService {
  constructor(
    @InjectRepository(CourseModule) private repo: Repository<CourseModule>
  ) {}

  findAll() {
    return this.repo.find();
  }
  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }
  count() {
    return this.repo.count();
  }
}
