import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { CustomerDddModule } from './../src/customer-ddd.module';

describe('CustomerDddController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [CustomerDddModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/customers (POST + GET)', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/customers')
      .send({
        fullName: 'John Doe',
        email: 'john@acme.test',
        addresses: [
          {
            street: '10 Main St',
            city: 'Paris',
            postalCode: '75001',
            country: 'France',
          },
        ],
      })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      fullName: 'John Doe',
      email: 'john@acme.test',
    });
    expect(createResponse.body.id).toBeDefined();
    expect(createResponse.body.addresses).toHaveLength(1);

    const listResponse = await request(app.getHttpServer())
      .get('/customers')
      .expect(200);

    expect(listResponse.body).toHaveLength(1);
    expect(listResponse.body[0]).toMatchObject({
      id: createResponse.body.id,
      fullName: 'John Doe',
      email: 'john@acme.test',
    });
  });
});
