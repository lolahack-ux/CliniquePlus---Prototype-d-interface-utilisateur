import { TestBed } from '@angular/core/testing';

import { ServiceConnexion } from './service-connexion';

describe('ServiceConnexion', () => {
  let service: ServiceConnexion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceConnexion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
