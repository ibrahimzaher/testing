import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideZonelessChangeDetection } from '@angular/core';
import { User, CreateUser } from './interfaces/user';
import { UserService } from './services/user-service';
import { UsersList } from './users-list';
import { of, throwError } from 'rxjs';
import { By } from '@angular/platform-browser';

describe('UsersList', () => {
  let component: UsersList;
  let fixture: ComponentFixture<UsersList>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let mockUsers: User[] = [
    { id: 1, name: 'ahmed', email: 'Ahmed@gmail.com' },
    { id: 2, name: 'mohamed', email: 'mohamed@gmail.com' },
    { id: 3, name: 'aya', email: 'aya@gmail.com' },
    { id: 4, name: 'rana', email: 'Ahmed@gmail.com' },
  ];
  beforeEach(async () => {
    const spy = jasmine.createSpyObj('UserService', ['getUsers', 'addUser']);
    await TestBed.configureTestingModule({
      imports: [UsersList],
      providers: [{ provide: UserService, useValue: spy }, provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersList);
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    component = fixture.componentInstance;
  });

  it('should load users ', () => {
    userServiceSpy.getUsers.and.returnValue(of(mockUsers));

    fixture.detectChanges();

    expect(component.users()).toEqual(mockUsers);
    expect(component.users().length).toBe(4);
    expect(component.error()).toBeNull();
    expect(component.loading()).toBeFalse();
    let listUsers = fixture.debugElement.queryAll(By.css('ul li'));
    expect(listUsers.length).toBe(4);
    expect(listUsers[0].nativeElement.textContent).toContain('ahmed');
    expect(listUsers[1].nativeElement.textContent).toContain('mohamed');
    expect(listUsers[2].nativeElement.textContent).toContain('aya');
    expect(listUsers[3].nativeElement.textContent).toContain('rana');
  });
  it('should emit error  when get users list', () => {
    userServiceSpy.getUsers.and.returnValue(throwError(() => new Error('Error Known')));
    fixture.detectChanges();
    expect(component.users()).toEqual([]);
    expect(component.error()).toBe('Error Known');
    expect(component.loading()).toBeFalse();
    let error = fixture.debugElement.query(By.css('.error'));
    expect(error.nativeElement.textContent).toBe('Error Known');
  });
  it('should add user', () => {
    const user: CreateUser = { name: 'aya', email: 'aya@gmail.com' };

    const mockData: User[] = [...mockUsers, { id: 5, ...user }];

    userServiceSpy.getUsers.and.returnValue(of(mockUsers));
    userServiceSpy.addUser.and.returnValue(of(mockData));

    fixture.detectChanges();

    component.addUser();

    expect(userServiceSpy.addUser).toHaveBeenCalledWith(user);
    expect(component.users()).toEqual(mockData);
    expect(component.users().length).toBe(5);
    expect(component.error()).toBeNull();

    fixture.detectChanges();

    const listUsers = fixture.debugElement.queryAll(By.css('ul li'));
    expect(listUsers.length).toBe(5);
    expect(listUsers[4].nativeElement.textContent).toContain('aya');
  });
});
