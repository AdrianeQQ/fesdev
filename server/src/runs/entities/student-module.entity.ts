import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "../../students/entities/student.entity";
import { Unique } from "typeorm";
import { CourseModule } from "../../course-modules/entities/course-module.entity";

@Entity("student_modules")
@Unique(["student", "module"])
export class StudentModule {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, { eager: true })
  student: Student;

  @ManyToOne(() => CourseModule, { eager: true })
  module: CourseModule;

  @Column({ default: false })
  unlocked: boolean;

  @Column({ type: "datetime", nullable: true })
  unlockedAt: Date | null;
}
