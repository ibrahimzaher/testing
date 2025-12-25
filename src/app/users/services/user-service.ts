import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateUser, User } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private _http: HttpClient) {}
  getUsers(): Observable<User[]> {
    return this._http.get<User[]>('/users');
  }
  addUser(user: CreateUser): Observable<User[]> {
    return this._http.post<User[]>('/users', user);
  }
}
