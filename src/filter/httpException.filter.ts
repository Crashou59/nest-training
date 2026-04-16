import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch() // capture toutes les exceptions
export class HttpExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Déterminer le status
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: this.getMessage(exception),
    });
  }

  private getMessage(e: unknown): string {
    if (e instanceof UnauthorizedException) {
      return 'Si l’on ne traverse pas l’orage, comment voir l’arc-en-ciel ?';
    } else if (e instanceof BadRequestException) {
      return 'L’échec n’est pas effrayant, ce qui l’est, c’est de ne pas oser essayer.';
    } else if (e instanceof HttpException) {
      return e.getResponse() as string;
    } else {
      return 'Internal server error';
    }
  }
}
