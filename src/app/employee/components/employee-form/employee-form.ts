import { Component, computed, effect, inject, input, InputSignal, OnChanges, output, OutputEmitterRef, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../models/Employee';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {

  private fb = inject(FormBuilder);
  addEmployee: OutputEmitterRef<Employee> = output<Employee>();
  updateEmployee: OutputEmitterRef<Employee> = output<Employee>();
  router = inject(Router);

  updateMode = computed(() => !!this.employee());

  employee: InputSignal<Employee | null> = input<Employee | null>(null);

  form = this.fb.group({
    _id: '',
    name: ['', [Validators.required, Validators.minLength(2)]],
    level: ['', [Validators.required]],
    department: ['', [Validators.required]],
  })


  constructor() {
    effect(() => {
      const emp = this.employee();
      if (emp) {
        this.form.patchValue(emp);
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const formValue = this.form.getRawValue() as Employee;
    if (this.updateMode()) {
      this.updateEmployee.emit(formValue);
    } else {
      this.addEmployee.emit(formValue);
    }
  }

  cancel() {
    this.form.reset();
    this.router.navigate(['/employees']);
  }
}
