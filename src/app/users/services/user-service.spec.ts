import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { errorInterceptor } from '../../interceptor/error-interceptor-interceptor';
import { CreateUser, User } from '../interfaces/user';
import { UserService } from './user-service';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  let mockUsers: User[] = [
    { id: 1, name: 'ahmed', email: 'ahmed@gmail.com' },
    { id: 2, name: 'mohamed', email: 'mohamed@gmail.com' },
    { id: 3, name: 'aya', email: 'aya@gmail.com' },
  ];

  let user: CreateUser = { email: 'Ahmed@gmail.com', name: 'AHmed' };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        UserService,
        provideHttpClient(withFetch(), withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        provideZonelessChangeDetection(),
      ],
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should get all users', () => {
    service.getUsers().subscribe((users) => {
      expect(users.length).toBe(3);
      expect(users).toEqual(mockUsers);
    });

    const req = httpMock.expectOne('/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  it('should emit error when get users fails', () => {
    service.getUsers().subscribe({
      next: () => fail(),
      error: (err: Error) => {
        expect(err.message).toBe('Server Error');
      },
    });

    const req = httpMock.expectOne('/users');
    expect(req.request.method).toBe('GET');

    req.flush({}, { status: 500, statusText: 'Server Error' });
  });

  it('should add user', () => {
    const expectedUsers: User[] = [...mockUsers, { id: 4, ...user }];

    service.addUser(user).subscribe((data) => {
      expect(data).toEqual(expectedUsers);
      expect(data.length).toBe(4);
    });

    const req = httpMock.expectOne('/users');
    expect(req.request.body).toEqual(user);
    expect(req.request.method).toBe('POST');
    req.flush(expectedUsers);
  });

  it('should emit error when add user fails', () => {
    service.addUser(user).subscribe({
      next: () => fail(),
      error: (err: Error) => {
        expect(err.message).toBe('Server Error');
      },
    });

    const req = httpMock.expectOne('/users');
    expect(req.request.body).toEqual(user);
    expect(req.request.method).toBe('POST');
    req.flush({}, { status: 500, statusText: 'Server Error' });
  });
});
