import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";
import { User } from "../../auth/entities/user.entity";
import { Student } from "../../students/entities/student.entity";
import { CourseModule } from "../../course-modules/entities/course-module.entity";

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Student) private students: Repository<Student>,
    @InjectRepository(CourseModule) private modules: Repository<CourseModule>
  ) {}

  async onModuleInit() {
    await this.seedUser();
    await this.seedStudents();
    await this.seedCourseModules();
  }

  private async seedUser() {
    const count = await this.users.count();
    if (count === 0) {
      const u = this.users.create({
        email: "admin@example.com",
        passwordHash: await bcrypt.hash("admin123", 10),
      });
      await this.users.save(u);
      console.log("Seeded user admin@example.com / admin123");
    }
  }

  private async seedStudents() {
    const count = await this.students.count();
    const target = Number(process.env.SEED_STUDENTS || 1000);
    if (count >= target) return;
    const batch: Student[] = [];
    for (let i = count + 1; i <= target; i++) {
      batch.push(
        this.students.create({
          displayName: `Student ${i}`,
          email: `student${i}@example.com`,
        })
      );
    }
    if (batch.length) await this.students.save(batch);
    console.log(`Seeded students up to ${target}`);
  }

  private async seedCourseModules() {
    const count = await this.modules.count();
    if (count) return;
    const data = [
      { code: "1.1", name: "HTML Crash Course" },
      { code: "1.2", name: "CSS Crash Course" },
      { code: "2", name: "Build and Apply" },
      { code: "3", name: "JavaScript Mastery" },
      { code: "4", name: "Build Like a Pro" },
    ];
    await this.modules.save(this.modules.create(data));
    console.log("Seeded course modules 1.1, 1.2, 2, 3, 4");
  }
}
