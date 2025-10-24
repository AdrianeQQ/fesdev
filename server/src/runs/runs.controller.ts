import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { CreateRunDto } from "./dto/create-run.dto";
import { RunsService } from "./runs.service";

@UseGuards(AuthGuard("jwt"))
@Controller("runs")
export class RunsController {
  constructor(private runs: RunsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateRunDto, @Req() req: any) {
    const email = req.user?.email || "unknown@local";
    return this.runs.create(dto, email);
  }

  @Get()
  list() {
    return this.runs.findAll();
  }

  @Post("lock")
  @HttpCode(HttpStatus.CREATED)
  createLock(@Body() dto: CreateRunDto, @Req() req: any) {
    const email = req.user?.email || "unknown@local";
    return this.runs.createLock(dto, email);
  }
}
