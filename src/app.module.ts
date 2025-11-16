import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule } from '@nestjs/microservices';
import { grpcClientOptions } from './grpc.options';
import { ProductController } from './product/product.controller';
import { OrderModule } from './order/order.module';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';
import { InventoryModule } from './inventory/inventory.module';

@Module({
  imports: [
    OrderModule, 
    NotificationModule,
    ClientsModule.register([
      {
        name: 'PRODUCT_PACKAGE',
        transport: grpcClientOptions.transport,
        options: grpcClientOptions.options,
      },
    ]),
    OrderModule,
    NotificationModule,
    PaymentModule,
    InventoryModule
  ],
  controllers: [AppController, ProductController],
  providers: [AppService],
})
export class AppModule {}
