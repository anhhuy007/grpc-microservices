import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { grpcClientOptions } from './grpc.options';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.connectMicroservice(grpcClientOptions as any);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'product-consumer-v2',
      }
    }
  });

  await app.startAllMicroservices();
  await app.listen(3000);

  console.log('Application is running on localhost:3000 (HTTP)');
  console.log('gRPC microservice is running on localhost:50051');
  console.log('Kafka microservice is connected to localhost:9092');
}

bootstrap();
