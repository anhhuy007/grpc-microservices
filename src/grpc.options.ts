import { Transport, GrpcOptions } from "@nestjs/microservices";
import { join } from "path";

export const grpcClientOptions: GrpcOptions = {
    transport: Transport.GRPC,
    options: {
        package: 'product',
        protoPath: join(__dirname, 'product/product.proto'),
        url: 'localhost:50051',
    },
};