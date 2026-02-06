import { Component, OnInit, ViewChild } from '@angular/core';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PatientFormComponent } from './components/patient-form/patient-form.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Patient } from './models/patient.model';
import { PatientService } from './services/patient.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PatientListComponent, PatientFormComponent, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'testing-coding';
  patients: Patient[] = [];
  selectedPatient?: Patient;

  @ViewChild(PatientListComponent) patientList!: PatientListComponent;

  constructor(private readonly patientService: PatientService) {}

  ngOnInit(): void {
    this.refreshList();
  }

  refreshList(): void {
    this.patients = this.patientService.getPatients();
  }

  handleEdit(patient: Patient): void {
    this.selectedPatient = { ...patient };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  handleSave(patient: Patient): void {
    if (patient.id && this.patientService.getPatients().find(p => p.id === patient.id)) {
      this.patientService.updatePatient(patient);
    } else {
      this.patientService.addPatient(patient);
    }
    this.selectedPatient = undefined;
    this.refreshList();
  }

  handleDelete(id: string): void {
    this.patientService.deletePatient(id);
    this.refreshList();
  }
}
