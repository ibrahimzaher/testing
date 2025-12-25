import { Injectable } from '@angular/core';
import { filter, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CalcRxjsService {
  doubleEvenNumber(input: Observable<number>): Observable<number> {
    return input.pipe(
      filter((val) => val % 2 == 0),
      map((val) => val * 2)
    );
  }
}
