import { Controller, Post, Body, Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Controller('order')
export class OrderController implements OnModuleInit {
  constructor(
    @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    this.kafkaClient.subscribeToResponseOf('order_created');
    await this.kafkaClient.connect();
  }

  @Post()
  createOrder(@Body() data: any) {
    console.log('[Producer] Order received, emitting event:', data);
    this.kafkaClient.emit('order_created', JSON.stringify(data));

    return { message: 'Order received, processing...' };
  }
}
