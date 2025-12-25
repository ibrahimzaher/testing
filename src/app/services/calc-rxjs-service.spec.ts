import { TestBed } from '@angular/core/testing';

import { CalcRxjsService } from './calc-rxjs-service';
import { provideZonelessChangeDetection } from '@angular/core';
import { of } from 'rxjs';

describe('CalcRxjsService', () => {
  let service: CalcRxjsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(CalcRxjsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('sould be filter even then double it', (done) => {
    let source = of(1, 2, 3, 4, 5, 6);
    let result = service.doubleEvenNumber(source);
    let collectedResulted: number[] = [];
    result.subscribe({
      next: (val) => {
        collectedResulted.push(val);
      },
      complete: () => {
        expect(collectedResulted).toEqual([4, 8, 12]);
        done();
      },
    });
  });
});
