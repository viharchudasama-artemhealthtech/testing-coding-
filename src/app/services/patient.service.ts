import { Injectable } from '@angular/core';
import { Patient } from '../models/patient.model';

const STORAGE_KEY = 'patients';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  constructor() {}

  getPatients(): Patient[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }

  addPatient(p: Patient): void {
    const patients = this.getPatients();
    patients.push(p);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  }

  deletePatient(id: string): void {
    let patients = this.getPatients();
    patients = patients.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  }

  updatePatient(updatedPatient: Patient): void {
    let patients = this.getPatients();
    patients = patients.map(p => (p.id === updatedPatient.id ? updatedPatient : p));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  }
}
