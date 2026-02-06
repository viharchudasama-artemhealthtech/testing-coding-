import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.css',
})
export class PatientFormComponent {

  @Input({ required: true }) patient?: Patient;

  @Output() save = new EventEmitter<Patient>();

  model: Patient = {
    id: '',
    name: '',
    age: 0,
    phone: ''
  }

  ngOnChanges() {
    if (this.patient) {
      this.model = { ...this.patient };
    }
  }

  onSubmit(form: NgForm): void {

    if (form.invalid) return;

    if (!this.model.id) {
      this.model.id = Date.now().toString();
    }

    this.save.emit(this.model);

    // Reset form and model
    form.resetForm();
    this.model = {
      id: '',
      name: '',
      age: 0,
      phone: ''
    };
  }
}
