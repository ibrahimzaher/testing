import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Home } from './home';
import { provideZonelessChangeDetection } from '@angular/core';
import { MathService } from '../../services/math';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let service: MathService;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;

    fixture.detectChanges();
    service = TestBed.inject(MathService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should be render title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('p.test')?.textContent;
    expect(title).toBe('working good');
  });
  it('should be render items', () => {
    let data = ['ahmed', 'mohamed'];
    spyOn(service, 'getData').and.returnValue(data);
    component.load();
    fixture.detectChanges();
    expect(service.getData).toHaveBeenCalled();
    const compiled = fixture.nativeElement as HTMLElement;
    const items = compiled.querySelectorAll('li');
    expect(items.length).toBe(2);
    expect(items[0].textContent?.trim()).toBe('ahmed');
    expect(items[1].textContent?.trim()).toBe('mohamed');
  });
});
