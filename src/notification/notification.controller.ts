import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationController {

  @EventPattern('order_created')
  handleOrderCreated(@Payload() message: any) {
    console.log('---');
    console.log('📬 [Consumer Notification] Event received');
    console.log(message);
    console.log('--- (Simulating email/SMS sending...) ---');
  }
}