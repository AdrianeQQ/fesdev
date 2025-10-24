import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Student } from "./entities/student.entity";
import { StudentModule } from "../runs/entities/student-module.entity";
import { CourseModule } from "../course-modules/entities/course-module.entity";
import { NotFoundException } from "@nestjs/common";

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student) private repo: Repository<Student>,
    @InjectRepository(StudentModule)
    private studentModulesRepo: Repository<StudentModule>,
    @InjectRepository(CourseModule)
    private courseModulesRepo: Repository<CourseModule>
  ) {}

  findAll() {
    return this.repo.find();
  }

  count() {
    return this.repo.count();
  }

  async findStudentModules(studentId: number) {
    const [allModules, assigned] = await Promise.all([
      this.courseModulesRepo.find({ order: { code: "ASC" } }),
      this.studentModulesRepo.find({
        where: { student: { id: studentId } },
        relations: ["module"],
      }),
    ]);
    const byModuleId = new Map(assigned.map((sm) => [sm.module.id, sm]));
    return allModules.map((m) => {
      const sm = byModuleId.get(m.id);
      return {
        id: sm?.id ?? null,
        student: { id: studentId } as any,
        module: m,
        unlocked: sm?.unlocked ?? false,
        unlockedAt: sm?.unlockedAt ?? null,
      } as any;
    });
  }

  async updateStudentModule(
    studentId: number,
    moduleId: number,
    unlocked: boolean
  ) {
    let studentModule = await this.studentModulesRepo.findOne({
      where: {
        student: { id: studentId },
        module: { id: moduleId },
      },
      relations: ["student", "module"],
    });
    if (!studentModule) {
      const student = await this.repo.findOne({ where: { id: studentId } });
      const module = await this.courseModulesRepo.findOne({
        where: { id: moduleId },
      });

      if (!student || !module) {
        throw new NotFoundException("Student or module not found");
      }
      studentModule = this.studentModulesRepo.create({
        student,
        module,
        unlocked,
        unlockedAt: unlocked ? new Date() : null,
      });
    } else {
      studentModule.unlocked = unlocked;
      studentModule.unlockedAt = unlocked ? new Date() : null;
    }
    return await this.studentModulesRepo.save(studentModule);
  }

  async getAvailableModules(studentId: number) {
    const studentModules = await this.studentModulesRepo.find({
      where: { student: { id: studentId } },
      relations: ["module"],
      select: ["module"],
    });
    const assignedModuleIds = studentModules.map((sm) => sm.module.id);
    const allModules = await this.courseModulesRepo.find({
      order: { code: "ASC" },
    });
    return {
      assigned: studentModules,
      available: allModules.filter(
        (module) => !assignedModuleIds.includes(module.id)
      ),
    };
  }
}
