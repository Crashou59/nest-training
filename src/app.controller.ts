import {
  BadRequestException,
  Controller,
  Get,
  UnauthorizedException,
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('boom')
  boom() {
    throw new UnauthorizedException('Boom!');
  }

  @Get('boom2')
  boom2() {
    throw new BadRequestException('Boom2!');
  }
}
