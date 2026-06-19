import { Controller, Get, Post, Delete } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('/test')
  getTest(): string {
    return this.appService.getTest();
  }

  /*
  @Post('test')
  posttingTest(): string {
    return this.appService.getHello();
  }

  @Delete('test')
  deleteTest(): string {
    return 'this.appService.getDelete()';
  }*/
}
