import { Component, inject, input, OnChanges, output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../models/Employee';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnChanges{

  private fb = inject(FormBuilder);
  addEmployee = output<Employee>();
  updateEmployee = output<Employee>();
  router = inject(Router);

  updateMode = false;

  employee = input<Employee>();
  
  form = this.fb.group({
    _id: '',
    name: ['', [Validators.required, Validators.minLength(2)]],
    level: ['', [Validators.required]],
    department: ['', [Validators.required]],
  })

  ngOnChanges(changes: SimpleChanges): void {
      if ('employee' in changes) {
        const emp = changes['employee'].currentValue as Employee | undefined;
        if (emp) {
          this.form.patchValue(emp);
          this.updateMode = true;
        }
      }
  }

  onSubmit(){
    const formValue = this.form.value;
    if (this.updateMode) {
      this.updateEmployee.emit(formValue as Employee);
    } else {
      this.addEmployee.emit(formValue as Employee);
    }
  }
  
  cancel(){
    this.form.reset();
    this.router.navigate(['/employees']);
  }
}
