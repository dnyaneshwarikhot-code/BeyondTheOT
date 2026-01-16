import { TestBed } from '@angular/core/testing';

import { BeyondtheotService } from './beyondtheot.service';

describe('BeyondtheotService', () => {
  let service: BeyondtheotService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BeyondtheotService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
