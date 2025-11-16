import { Body, Controller, Get, Inject, OnModuleInit, Param, Post } from '@nestjs/common';
import { Observable } from 'rxjs';
import type { ClientGrpc } from '@nestjs/microservices';

interface ProductService {
  createProduct(data: { name: string; price: number }): Observable<any>;
  getProduct(data: { id: string }) : Observable<any>;
}

@Controller('products')
export class AppController implements OnModuleInit {
  private productService: ProductService;

  constructor(@Inject('PRODUCT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.productService = this.client.getService<ProductService>('ProductService');
  }

  @Post()
  create(@Body() body: { name: string, price: number }) {
    return this.productService.createProduct(body);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.getProduct({ id });
  }
}

