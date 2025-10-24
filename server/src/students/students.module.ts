import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { StudentsService } from "./students.service";
import { StudentsController } from "./students.controller";
import { Student } from "./entities/student.entity";
import { StudentModule } from "../runs/entities/student-module.entity";
import { CourseModule } from "../course-modules/entities/course-module.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Student, StudentModule, CourseModule])],
  providers: [StudentsService],
  controllers: [StudentsController],
  exports: [StudentsService],
})
export class StudentsModule {}
