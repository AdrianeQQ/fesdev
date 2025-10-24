import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CourseModulesService } from "./course-modules.service";
import { CourseModulesController } from "./course-modules.controller";
import { CourseModule } from "./entities/course-module.entity";

@Module({
  imports: [TypeOrmModule.forFeature([CourseModule])],
  providers: [CourseModulesService],
  controllers: [CourseModulesController],
  exports: [CourseModulesService],
})
export class CourseModulesModule {}
