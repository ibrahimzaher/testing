import { TestBed } from '@angular/core/testing';

import { MathService } from './math';
import { provideZonelessChangeDetection } from '@angular/core';

describe('Math', () => {
  let service: MathService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(MathService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should be summition', () => {
    expect(service.add(5, 4)).toBe(9);
  });
  it('should be subtraction', () => {
    expect(service.subtract(5, 4)).toBe(1);
  });
});
