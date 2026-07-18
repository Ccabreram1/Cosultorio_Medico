import { TestBed } from '@angular/core/testing';

import { ConsultaMedica } from './consulta-medica';

describe('ConsultaMedica', () => {
  let service: ConsultaMedica;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsultaMedica);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
