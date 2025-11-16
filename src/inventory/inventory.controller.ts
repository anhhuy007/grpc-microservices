import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class InventoryController {
    
  @EventPattern('order_created')
  handleOrderInventory(@Payload() message: any) {
    console.log('---');
    console.log('📦 [Consumer INVENTORY] Event received:');
    console.log(message);
    console.log('--- (Checking inventory, deducting product...) ---');
  }
}
