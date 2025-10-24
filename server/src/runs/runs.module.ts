import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RunsService } from "./runs.service";
import { RunsController } from "./runs.controller";
import { UnlockRun } from "./entities/unlock-run.entity";
import { UnlockRunItem } from "./entities/unlock-run-item.entity";
import { StudentModule } from "./entities/student-module.entity";
import { StudentsModule } from "../students/students.module";
import { CourseModulesModule } from "../course-modules/course-modules.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([UnlockRun, UnlockRunItem, StudentModule]),
    StudentsModule,
    CourseModulesModule,
  ],
  controllers: [RunsController],
  providers: [RunsService],
})
export class RunsModule {}
