import { TestBed } from '@angular/core/testing';
import { PatientService } from './patient.service';
import { Patient } from '../models/patient.model';

describe('PatientService', () => {
  let service: PatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatientService);
    // Clear localStorage for a clean state in each test if the service uses it
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty list', () => {
    expect(service.getPatients()).toEqual([]);
  });

  it('should add a patient', () => {
    const patient: Patient = { id: '1', name: 'John Doe', age: 30, phone: '123' };
    service.addPatient(patient);
    const patients = service.getPatients();
    expect(patients.length).toBe(1);
    expect(patients[0]).toEqual(patient);
  });

  it('should update a patient', () => {
    const patient: Patient = { id: '1', name: 'John Doe', age: 30, phone: '123' };
    service.addPatient(patient);

    const updatedPatient: Patient = { id: '1', name: 'John Updated', age: 31, phone: '456' };
    service.updatePatient(updatedPatient);

    const patients = service.getPatients();
    expect(patients[0].name).toBe('John Updated');
    expect(patients[0].age).toBe(31);
  });

  it('should delete a patient', () => {
    const patient: Patient = { id: '1', name: 'John Doe', age: 30, phone: '123' };
    service.addPatient(patient);
    expect(service.getPatients().length).toBe(1);

    service.deletePatient('1');
    expect(service.getPatients().length).toBe(0);
  });
});
