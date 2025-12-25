import { Component, inject, signal, WritableSignal } from '@angular/core';
import { MathService } from '../../services/math';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  content = signal('working good');
  items: WritableSignal<string[]> = signal([]);
  math = inject(MathService);
  load() {
    const data: string[] = this.math.getData();
    this.items.set(data);
  }
}
