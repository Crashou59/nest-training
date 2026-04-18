import { All, Controller, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiGatewayService } from './api-gateway.service';

@Controller()
export class ApiGatewayController {
  private readonly userServiceBaseUrl =
    process.env.USER_SERVICE_URL ?? 'http://localhost:3000';
  private readonly orderServiceBaseUrl =
    process.env.ORDER_SERVICE_URL ?? 'http://localhost:3001';

  constructor(private readonly apiGatewayService: ApiGatewayService) {}

  @All('users')
  async routeToUserService(@Req() req: Request, @Res() res: Response) {
    await this.apiGatewayService.proxyRequest(req, res, this.userServiceBaseUrl);
  }

  @All('users/:id')
  async routeUserById(@Req() req: Request, @Res() res: Response) {
    await this.apiGatewayService.proxyRequest(req, res, this.userServiceBaseUrl);
  }

  @All('orders')
  async routeToOrderService(@Req() req: Request, @Res() res: Response) {
    await this.apiGatewayService.proxyRequest(
      req,
      res,
      this.orderServiceBaseUrl,
    );
  }

  @All('orders/:id')
  async routeOrderById(@Req() req: Request, @Res() res: Response) {
    await this.apiGatewayService.proxyRequest(
      req,
      res,
      this.orderServiceBaseUrl,
    );
  }

  @All('orders/user/:userId')
  async routeOrdersByUserId(@Req() req: Request, @Res() res: Response) {
    await this.apiGatewayService.proxyRequest(
      req,
      res,
      this.orderServiceBaseUrl,
    );
  }
}
