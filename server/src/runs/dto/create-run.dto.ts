import { IsInt, Min } from "class-validator";

export class CreateRunDto {
  @IsInt()
  @Min(1)
  moduleId: number;
}
