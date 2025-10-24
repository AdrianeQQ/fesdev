import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

import { AuthModule } from "./auth/auth.module";
import { StudentsModule } from "./students/students.module";
import { CourseModulesModule } from "./course-modules/course-modules.module";
import { RunsModule } from "./runs/runs.module";
import { SeedService } from "./common/seed/seed.service";

import { User } from "./auth/entities/user.entity";
import { Student } from "./students/entities/student.entity";
import { CourseModule } from "./course-modules/entities/course-module.entity";
import { StudentModule } from "./runs/entities/student-module.entity";
import { UnlockRun } from "./runs/entities/unlock-run.entity";
import { UnlockRunItem } from "./runs/entities/unlock-run-item.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: "sqlite",
        database: cfg.get("DB_PATH") || "./data/app.sqlite",
        entities: [
          User,
          Student,
          CourseModule,
          StudentModule,
          UnlockRun,
          UnlockRunItem,
        ],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([User, Student, CourseModule]),
    AuthModule,
    StudentsModule,
    CourseModulesModule,
    RunsModule,
  ],
  providers: [SeedService],
})
export class AppModule {}
