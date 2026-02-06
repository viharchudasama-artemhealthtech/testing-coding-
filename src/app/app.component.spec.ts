import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { PatientService } from './services/patient.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [PatientService],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'testing-coding' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('testing-coding');
  });

  it('should render Patient Portal header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.logo h1')?.textContent).toContain('Patient Portal');
  });

  it('should have a split layout for form and list', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.split-layout')).toBeTruthy();
    expect(compiled.querySelector('.form-section')).toBeTruthy();
    expect(compiled.querySelector('.list-section')).toBeTruthy();
  });
});
