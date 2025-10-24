import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("course_modules")
export class CourseModule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;
}
