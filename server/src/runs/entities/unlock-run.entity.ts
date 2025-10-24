import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { CourseModule } from "../../course-modules/entities/course-module.entity";
import { UnlockRunItem } from "./unlock-run-item.entity";

@Entity("unlock_runs")
export class UnlockRun {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CourseModule, { eager: true })
  module: CourseModule;

  @Column()
  requestedByEmail: string;

  @Column({ default: 0 })
  totalCount: number;

  @Column({ default: 0 })
  successCount: number;

  @Column({ default: 0 })
  failureCount: number;

  @CreateDateColumn()
  startedAt: Date;

  @Column({ type: "datetime", nullable: true })
  finishedAt?: Date;

  @OneToMany(() => UnlockRunItem, (i) => i.run, { cascade: true })
  items: UnlockRunItem[];
}
