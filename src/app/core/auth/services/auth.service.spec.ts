import { TestBed } from '@angular/core/testing';

import { AuthServicse } from './auth.servicse';

describe('AuthServicse', () => {
  let service: AuthServicse;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthServicse);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
