import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MathService {
  add(number1: number, number2: number): number {
    return number1 + number2;
  }
  subtract(number1: number, number2: number): number {
    return number1 - number2;
  }
}
