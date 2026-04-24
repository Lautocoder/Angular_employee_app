import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../models/Employee';
import { EmployeeService } from '../../services/employee-service';
import { Component, computed, inject, input } from '@angular/core';
import { EmployeeForm } from "../../components/employee-form/employee-form";

@Component({
  selector: 'app-employee-edit-page',
  imports: [ EmployeeForm],
  templateUrl: './employee-edit-page.html',
  styleUrl: './employee-edit-page.css',
})
export class EmployeeEditPage {
  readonly employeeService = inject(EmployeeService);
  readonly route = inject(ActivatedRoute);
  router = inject(Router);

  empId = input.required<string>();

  employee = computed(() => {
    const employeeId = this.empId();
    return this.employeeService.getEmployeeById(employeeId) || null;
  });

  onEditEmployee(employee: Employee) {
    this.employeeService.updateEmployee(employee._id, employee);
    this.router.navigate(['/employees']);
  }

  constructor() {
    
    // snapshot pour récupérer l'employé lors de l'initialisation de la page
    // const employeeId = this.route.snapshot.params['empId'];
    // if (employeeId) {
    //   this.employee = this.employeeService.getEmployeeById(employeeId) || null;
    // }

    // subscription pour réagir aux changements de l'ID de l'employé dans l'URL
    // this.route.params
    //   .pipe(
    //     map((params) => {
    //       const employeeId = params['empId'];
    //       return this.employeeService.getEmployeeById(employeeId);
    //     }),
    //     takeUntilDestroyed(),
    //   )
    //   .subscribe({
    //     next: (employee) => {
    //       this.employee = employee || null;
    //     },
    //     error: (error) => {
    //       this.employee = null;
    //     },
    //   }
    // );
  }
}
