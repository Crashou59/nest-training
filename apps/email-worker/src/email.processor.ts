import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { Logger } from '@nestjs/common';

interface EmailJobPayload {
  eventType: string;
  userId?: string;
  orderId?: string;
  to: string;
  subject: string;
  body: string;
  createdAt: string;
}

@Processor('email')
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  @Process('send-email')
  async handleSendEmail(job: Job<EmailJobPayload>): Promise<void> {
    const { eventType, to, subject, body, userId, orderId } = job.data;

    this.logger.log(
      `Processing email job ${job.id} (${eventType}) for ${to} userId=${userId ?? '-'} orderId=${orderId ?? '-'}`,
    );

    await new Promise((resolve) => setTimeout(resolve, 300));

    this.logger.log(
      `Email sent (simulated): to=${to}, subject=${subject}, body=${body}`,
    );
  }
}
