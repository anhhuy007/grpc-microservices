import { Controller, Inject, OnModuleInit, Post, Req, UseGuards } from '@nestjs/common';
import { CreateOrderRequest, CreateOrderResponse, ORDER_SERVICE_NAME, OrderServiceClient } from './order.pb';
import { AuthGuard } from 'src/auth/auth.guard';
import { Observable } from 'rxjs';
import type { ClientGrpc } from '@nestjs/microservices';
import type { Request } from 'express';

@Controller('order')
export class OrderController implements OnModuleInit {
  private svc: OrderServiceClient;

  @Inject(ORDER_SERVICE_NAME)
  private readonly client: ClientGrpc;

  public onModuleInit(): void {
    this.svc = this.client.getService<OrderServiceClient>(ORDER_SERVICE_NAME);
  }

  @Post()
  @UseGuards(AuthGuard)
  private async createOrder(@Req() req: Request): Promise<Observable<CreateOrderResponse>> {
    const body: CreateOrderRequest = req.body as CreateOrderRequest;

    body.userId = <number>req.user;

    return this.svc.createOrder(body);
  }
}
