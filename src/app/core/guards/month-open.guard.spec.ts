import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { monthOpenGuard } from './month-open.guard';

describe('monthOpenGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => monthOpenGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
