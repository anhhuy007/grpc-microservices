import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class PaymentController {
  @EventPattern('order_created')
  handleOrderPayment(@Payload() message: any) {
    console.log('---');
    console.log('💳 [Consumer PAYMENT] Event received:');
    console.log(message);
    console.log('--- (Processing payment, deducting funds...) ---');
  }
}
