import { Controller, Post, Req, UseGuards, Body } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthGuard } from "@nestjs/passport";
import { LoginDto } from "./dto/login.dto";

@Controller("auth")
export class AuthController {
  constructor(private auth: AuthService) {}

  @UseGuards(AuthGuard("local"))
  @Post("login")
  async login(@Body() _dto: LoginDto, @Req() req: any) {
    return this.auth.login(req.user);
  }
}
