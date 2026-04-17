import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { CustomerOnionModule } from './../src/customer-onion.module';

describe('CustomerOnionController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [CustomerOnionModule],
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
        fullName: 'John Onion',
        email: 'john.onion@acme.test',
        addresses: [
          {
            street: '30 Onion Rd',
            city: 'Marseille',
            postalCode: '13001',
            country: 'France',
          },
        ],
      })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      fullName: 'John Onion',
      email: 'john.onion@acme.test',
    });
    expect(createResponse.body.id).toBeDefined();
    expect(createResponse.body.addresses).toHaveLength(1);

    const listResponse = await request(app.getHttpServer())
      .get('/customers')
      .expect(200);

    expect(listResponse.body).toHaveLength(1);
    expect(listResponse.body[0]).toMatchObject({
      id: createResponse.body.id,
      fullName: 'John Onion',
      email: 'john.onion@acme.test',
    });
  });
});
