import { TestBed } from '@angular/core/testing';
import { HTTP_INTERCEPTORS, HttpClient, HttpErrorResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { errorInterceptor } from './error-interceptor-interceptor';
import { provideZonelessChangeDetection } from '@angular/core';

describe('ErrorInterceptor', () => {
  let httpMock: HttpTestingController;
  let http: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: HTTP_INTERCEPTORS, useValue: errorInterceptor, multi: true },
        provideZonelessChangeDetection(),
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    http = TestBed.inject(HttpClient);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should transform HTTP errors to "Server Error"', () => {
    http.get('/test').subscribe({
      next: () => fail('should have failed'),
      error: (err: Error) => {
        expect(err).toBeTruthy();
        expect(err.message).toBe('Server Error');
      },
    });

    const req = httpMock.expectOne('/test');
    expect(req.request.method).toBe('GET');

    // Simulate HTTP error
    req.flush({}, { status: 500, statusText: 'Internal Server Error' });
  });
});
