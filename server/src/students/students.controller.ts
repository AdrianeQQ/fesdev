import {
  Controller,
  Get,
  UseGuards,
  Param,
  Patch,
  Body,
  ParseIntPipe,
} from "@nestjs/common";
import { StudentsService } from "./students.service";
import { AuthGuard } from "@nestjs/passport";
import { UpdateStudentModuleDto } from "./dto/update-student-module.dto";

@UseGuards(AuthGuard("jwt"))
@Controller("students")
export class StudentsController {
  constructor(private students: StudentsService) {}

  @Get()
  async list() {
    const [items, total] = await Promise.all([
      this.students.findAll(),
      this.students.count(),
    ]);
    return { total, items };
  }

  @Get(":id/modules")
  getStudentModules(@Param("id", ParseIntPipe) id: number) {
    return this.students.findStudentModules(id);
  }

  @Patch("modules")
  async updateStudentModule(@Body() dto: UpdateStudentModuleDto) {
    return this.students.updateStudentModule(
      dto.studentId,
      dto.moduleId,
      dto.unlocked
    );
  }

  @Get(":id/available-modules")
  getAvailableModules(@Param("id", ParseIntPipe) id: number) {
    return this.students.getAvailableModules(id);
  }
}
