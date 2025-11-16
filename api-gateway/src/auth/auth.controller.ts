import { Body, Controller, Inject, OnModuleInit, Post } from '@nestjs/common';
import {
  AUTH_SERVICE_NAME,
  AuthServiceClient,
  RegisterResponse,
  LoginResponse,
} from './auth.pb';
import type { LoginRequest, RegisterRequest } from './auth.pb';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('auth')
export class AuthController implements OnModuleInit {
  private svc: AuthServiceClient;

  @Inject(AUTH_SERVICE_NAME)
  private readonly client: ClientGrpc;

  public onModuleInit(): void {
    this.svc = this.client.getService<AuthServiceClient>(AUTH_SERVICE_NAME);
  }

  @Post('register')
  public async register(
    @Body() body: RegisterRequest,
  ): Promise<RegisterResponse> {
    return firstValueFrom(this.svc.register(body));
  }

  @Post('login')
  public async login(
    @Body() body: LoginRequest,
  ): Promise<LoginResponse> {
    return firstValueFrom(this.svc.login(body));
  }
}
