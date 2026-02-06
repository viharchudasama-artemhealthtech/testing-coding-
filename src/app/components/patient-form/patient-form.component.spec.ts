import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { PatientFormComponent } from './patient-form.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

describe('PatientFormComponent', () => {
  let component: PatientFormComponent;
  let fixture: ComponentFixture<PatientFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientFormComponent, FormsModule, CommonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty model', () => {
    expect(component.model).toEqual({
      id: '',
      name: '',
      age: 0,
      phone: '',
    });
  });

  it('should populate model when patient Input changes', () => {
    const testPatient = { id: '1', name: 'John', age: 30, phone: '123' };
    component.patient = testPatient;
    component.ngOnChanges();
    expect(component.model).toEqual(testPatient);
  });

  it('should emit save event on valid submit', fakeAsync(() => {
    spyOn(component.save, 'emit');
    component.model = { id: '', name: 'John', age: 30, phone: '1234567890' };

    // Trigger change detection for template-driven form
    fixture.detectChanges();
    tick();

    const form = fixture.debugElement.nativeElement.querySelector('form');
    // We can call onSubmit directly for testing the logic
    component.onSubmit({ invalid: false, resetForm: () => {} } as any);

    expect(component.save.emit).toHaveBeenCalled();
  }));

  it('should not emit save event if form is invalid', () => {
    spyOn(component.save, 'emit');
    component.onSubmit({ invalid: true } as any);
    expect(component.save.emit).not.toHaveBeenCalled();
  });
});
