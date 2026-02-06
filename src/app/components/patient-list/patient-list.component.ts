import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
})
export class PatientListComponent {
  @Input() patients: Patient[] = [];

  @Output() edit = new EventEmitter<Patient>();
  @Output() delete = new EventEmitter<string>();

  onEdit(patient: Patient): void {
    this.edit.emit(patient);
  }

  onDelete(id: string): void {
    this.delete.emit(id);
  }
}
