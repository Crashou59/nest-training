import { BadGatewayException, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Request, Response } from 'express';

@Injectable()
export class ApiGatewayService {
  constructor(private readonly httpService: HttpService) {}

  async proxyRequest(
    request: Request,
    response: Response,
    targetBaseUrl: string,
  ): Promise<void> {
    const targetUrl = `${targetBaseUrl}${request.originalUrl}`;
    const outgoingHeaders = { ...request.headers };
    delete outgoingHeaders.host;

    try {
      const targetResponse = await this.httpService.axiosRef.request({
        method: request.method,
        url: targetUrl,
        data: request.body,
        headers: outgoingHeaders,
        validateStatus: () => true,
      });

      response.status(targetResponse.status).send(targetResponse.data);
    } catch {
      throw new BadGatewayException(
        `Unable to reach downstream service at ${targetBaseUrl}`,
      );
    }
  }
}
