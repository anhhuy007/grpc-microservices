import type { Metadata, ServerUnaryCall } from "@grpc/grpc-js";
import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";

interface Product { id: string, name: string, price: number; }
interface CreateProductRequest { name: string, price: number; }
interface GetProductRequest { id: string; }

@Controller()
export class ProductController {
    private products: Product[] = [];

    @GrpcMethod('ProductService', 'CreateProduct')
    createProduct(data: CreateProductRequest, metadata: Metadata, call: ServerUnaryCall<any, any>) {
        const newProduct: Product = {
            id: Math.random().toString(36).substring(7),
            name: data.name, 
            price: data.price
        };
        this.products.push(newProduct);
        console.log('🟢 [gRPC Server] Created:', newProduct);   

        return { product: newProduct };
    }

    @GrpcMethod('ProductService', 'GetProduct')
    getProduct(data: GetProductRequest) {
        console.log('🟢 [gRPC Server] Fetching product with ID:', data.id);
        const product = this.products.find((p) => p.id === data.id);

        return { product: product };
    }
}