import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { StudentsService } from "../students/students.service";
import { CourseModulesService } from "../course-modules/course-modules.service";
import { CreateRunDto } from "./dto/create-run.dto";
import { UnlockRun } from "./entities/unlock-run.entity";
import { UnlockRunItem, UnlockStatus } from "./entities/unlock-run-item.entity";
import { StudentModule } from "./entities/student-module.entity";

@Injectable()
export class RunsService {
  constructor(
    private students: StudentsService,
    private modules: CourseModulesService,
    @InjectRepository(UnlockRun) private runsRepo: Repository<UnlockRun>,
    @InjectRepository(UnlockRunItem)
    private itemsRepo: Repository<UnlockRunItem>,
    @InjectRepository(StudentModule)
    private studentModules: Repository<StudentModule>
  ) {}

  async create(dto: CreateRunDto, requestedByEmail: string) {
    const module = await this.modules.findById(dto.moduleId);
    if (!module) throw new NotFoundException("Module not found");
    const run = this.runsRepo.create({
      module,
      requestedByEmail,
      totalCount: 0,
      successCount: 0,
      failureCount: 0,
    });
    await this.runsRepo.save(run);
    const allStudents = await this.students.findAll();
    run.totalCount = allStudents.length;
    for (const s of allStudents) {
      try {
        let sm = await this.studentModules.findOne({
          where: { student: { id: s.id }, module: { id: module.id } },
        });
        if (!sm) {
          sm = this.studentModules.create({
            student: s,
            module,
            unlocked: true,
            unlockedAt: new Date(),
          });
          await this.studentModules.save(sm);

          await this.itemsRepo.save(
            this.itemsRepo.create({
              run,
              student: s,
              status: UnlockStatus.SUCCESS,
            })
          );
          run.successCount++;
        } else {
          if (sm.unlocked) {
            await this.itemsRepo.save(
              this.itemsRepo.create({
                run,
                student: s,
                status: UnlockStatus.FAILED,
                message: "Module was already unlocked",
              })
            );
            run.failureCount++;
          } else {
            sm.unlocked = true;
            sm.unlockedAt = new Date();
            await this.studentModules.save(sm);

            await this.itemsRepo.save(
              this.itemsRepo.create({
                run,
                student: s,
                status: UnlockStatus.SUCCESS,
              })
            );
            run.successCount++;
          }
        }
      } catch (e: any) {
        await this.itemsRepo.save(
          this.itemsRepo.create({
            run,
            student: s,
            status: UnlockStatus.FAILED,
            message: String(e?.message || e),
          })
        );
        run.failureCount++;
      }
    }
    run.finishedAt = new Date();
    await this.runsRepo.save(run);
    return run;
  }

  findAll() {
    return this.runsRepo.find({ order: { id: "DESC" } });
  }

  async createLock(dto: CreateRunDto, requestedByEmail: string) {
    const module = await this.modules.findById(dto.moduleId);
    if (!module) throw new NotFoundException("Module not found");
    const run = this.runsRepo.create({
      module,
      requestedByEmail,
      totalCount: 0,
      successCount: 0,
      failureCount: 0,
    });
    await this.runsRepo.save(run);
    const allStudents = await this.students.findAll();
    run.totalCount = allStudents.length;
    for (const s of allStudents) {
      try {
        let sm = await this.studentModules.findOne({
          where: { student: { id: s.id }, module: { id: module.id } },
        });
        if (!sm) {
          await this.itemsRepo.save(
            this.itemsRepo.create({
              run,
              student: s,
              status: UnlockStatus.FAILED,
              message: "Student does not have this module assigned",
            })
          );
          run.failureCount++;
        } else {
          if (!sm.unlocked) {
            await this.itemsRepo.save(
              this.itemsRepo.create({
                run,
                student: s,
                status: UnlockStatus.FAILED,
                message: "Module was already locked",
              })
            );
            run.failureCount++;
          } else {
            sm.unlocked = false;
            sm.unlockedAt = null;
            await this.studentModules.save(sm);

            await this.itemsRepo.save(
              this.itemsRepo.create({
                run,
                student: s,
                status: UnlockStatus.SUCCESS,
              })
            );
            run.successCount++;
          }
        }
      } catch (e: any) {
        await this.itemsRepo.save(
          this.itemsRepo.create({
            run,
            student: s,
            status: UnlockStatus.FAILED,
            message: String(e?.message || e),
          })
        );
        run.failureCount++;
      }
    }
    run.finishedAt = new Date();
    await this.runsRepo.save(run);
    return run;
  }
}
