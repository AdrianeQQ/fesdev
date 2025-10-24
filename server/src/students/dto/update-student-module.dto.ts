import { IsBoolean, IsInt, Min } from "class-validator";

export class UpdateStudentModuleDto {
  @IsInt()
  @Min(1)
  studentId: number;

  @IsInt()
  @Min(1)
  moduleId: number;

  @IsBoolean()
  unlocked: boolean;
}
