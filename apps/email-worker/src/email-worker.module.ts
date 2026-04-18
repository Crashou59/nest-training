import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { EmailWorkerController } from './email-worker.controller';
import { EmailWorkerService } from './email-worker.service';
import { EmailProcessor } from './email.processor';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST ?? '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
      },
    }),
    BullModule.registerQueue({
      name: 'email',
    }),
  ],
  controllers: [EmailWorkerController],
  providers: [EmailWorkerService, EmailProcessor],
})
export class EmailWorkerModule {}
