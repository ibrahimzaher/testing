import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { CreateUser, User } from './interfaces/user';
import { UserService } from './services/user-service';

@Component({
  selector: 'app-users-list',
  imports: [],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  users: WritableSignal<User[]> = signal([]);
  loading = signal(false);
  error: WritableSignal<string | null> = signal<string | null>(null);
  service = inject(UserService);
  ngOnInit(): void {
    this.loadUsers();
  }
  loadUsers() {
    this.loading.set(true);
    this.error.set(null);
    this.service
      .getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.users.set(res),
        error: (err) => this.error.set(err.message),
      });
  }
  addUser() {
    let user: CreateUser = { name: 'aya', email: 'aya@gmail.com' };
    this.service.addUser(user).subscribe({
      next: (val) => this.users.set(val),
      error: (err) => this.error.set(err.message),
    });
  }
}
