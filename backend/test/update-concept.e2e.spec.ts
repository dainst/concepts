import {Test, TestingModule} from '@nestjs/testing';
import {INestApplication} from '@nestjs/common';
// @ts-ignore
import request from 'supertest';
import {AppModule} from '../src/app.module';
import {compareConcepts} from '../src/functions/concept.compare';
import {testDataConcepts} from './data/concepts.testdata.spec';
import {KeycloakAdminService} from '../src/services/keycloak-admin/keycloak-admin.service.service';
import {AuthService} from '../src/services/auth/auth.service';
import {testDataUser} from './data/user.testdata.spec';
import {conceptDiff} from '../src/functions/concept';

describe('Concept datasets (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({imports: [AppModule]})
      .overrideProvider(KeycloakAdminService)
      .useValue({
        createGroup: jest.fn()
      })
      .overrideProvider(AuthService)
      .useValue({
        authenticate: async () => testDataUser.default
      })
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  xit('should return identical native and import datasets (ignoring IDs)', async () => {
    const importResponse = await request(app.getHttpServer())
      .get('/concept/geonames/g001')
      .expect(200);

    const nativeResponse = await request(app.getHttpServer())
      .get('/concept/concepts/c001')
      .expect(200);

    console.log(nativeResponse.body)
    console.log(importResponse.body)

    // TODO this is only true after update

    expect(nativeResponse.body).toEqual(importResponse.body);
  });


  it('should update import dataset and subsequential other datasets on update', async () => {
    const iConceptUpdateCallRes = await request(app.getHttpServer())
      .post('/concept/geonames/g001/update')
      .expect(200);

    const diffBetweenV1andV2ImportDataset = iConceptUpdateCallRes.body;

    expect(diffBetweenV1andV2ImportDataset)
      .toEqual(testDataConcepts.diffBetweenV1andV2ImportDataset);

    const iConceptGetCallRes = await request(app.getHttpServer())
      .get('/concept/geonames/g001')
      .expect(200);

    expect(iConceptGetCallRes.body)
      .toEqual(testDataConcepts.importDatasetV2);

    const aConceptGetCallRes = await request(app.getHttpServer())
      .get('/concept/concepts/c001')
      .expect(200);

    expect(iConceptGetCallRes.body)
      .toEqual(testDataConcepts.importDatasetV2);
  });
});
