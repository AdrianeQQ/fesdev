import { Controller, Get, UseGuards } from "@nestjs/common";
import { CourseModulesService } from "./course-modules.service";
import { AuthGuard } from "@nestjs/passport";

@UseGuards(AuthGuard("jwt"))
@Controller("course-modules")
export class CourseModulesController {
  constructor(private svc: CourseModulesService) {}

  @Get()
  async list() {
    return this.svc.findAll();
  }
}
