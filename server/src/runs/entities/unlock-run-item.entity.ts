import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { UnlockRun } from "./unlock-run.entity";
import { Student } from "../../students/entities/student.entity";

export enum UnlockStatus {
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
}

@Entity("unlock_run_items")
export class UnlockRunItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UnlockRun, (r) => r.items, { onDelete: "CASCADE" })
  run: UnlockRun;

  @ManyToOne(() => Student, { eager: true })
  student: Student;

  @Column({ type: "text" })
  status: UnlockStatus;

  @Column({ type: "text", nullable: true })
  message?: string;
}
