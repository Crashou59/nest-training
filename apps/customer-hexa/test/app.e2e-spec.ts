import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { CustomerHexaModule } from './../src/customer-hexa.module';

describe('CustomerHexaController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [CustomerHexaModule],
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
        fullName: 'John Hexa',
        email: 'john.hexa@acme.test',
        addresses: [
          {
            street: '20 Hexa St',
            city: 'Lyon',
            postalCode: '69001',
            country: 'France',
          },
        ],
      })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      fullName: 'John Hexa',
      email: 'john.hexa@acme.test',
    });
    expect(createResponse.body.id).toBeDefined();
    expect(createResponse.body.addresses).toHaveLength(1);

    const listResponse = await request(app.getHttpServer())
      .get('/customers')
      .expect(200);

    expect(listResponse.body).toHaveLength(1);
    expect(listResponse.body[0]).toMatchObject({
      id: createResponse.body.id,
      fullName: 'John Hexa',
      email: 'john.hexa@acme.test',
    });
  });
});
