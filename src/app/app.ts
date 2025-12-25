import { Component, signal } from '@angular/core';
import { Home } from './components/home/home';
import { UsersList } from './users/users-list';

@Component({
  selector: 'app-root',
  imports: [Home, UsersList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('testing');
}
