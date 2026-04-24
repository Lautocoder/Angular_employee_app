import { Component, inject } from '@angular/core';
import { Employee } from '../../models/Employee';
import { Router } from '@angular/router';
import { EmployeeApiService } from '../../services/employee-api-service';
import { concat, concatMap } from 'rxjs';
import { EmployeeComponent } from '../../components/employee/employee';
import { EmployeeList } from '../../components/employee-list/employee-list';

@Component({
  selector: 'app-employee-list-page',
  imports: [EmployeeList, EmployeeComponent],
  templateUrl: './employee-list-page.html',
  styleUrl: './employee-list-page.css',
})
export class EmployeeListPage {
  employees: Employee[] = [];
  selectedEmployee: Employee | null = null;
  // readonly employeeService = inject(EmployeeService);
  employeeApiService = inject(EmployeeApiService);
  router = inject(Router);

  /**
   *
   */
  constructor() {
    this.employeeApiService.getEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
      },
      error: (error) => {
        console.error('Error fetching employees:', error);
      },
    });
    // this.employees = this.employeeService.getEmployees();
  }

  onSelectEmployee(employeeId: string) {
    this.employeeApiService.getEmployeeById(employeeId).subscribe({
      next: (employee) => {
        this.selectedEmployee = employee;
      },
      error: (error) => {
        console.error('Error fetching employee:', error);
      },
    });
  }

  onAddEmployee() {
    // Navigation vers la page d'ajout d'un nouvel employé
    // Par exemple, en utilisant le Router d'Angular :
    this.router.navigate(['/employees/new']);
  }

  onEditEmployee(employeeId: string) {
    // Navigation vers la page d'édition de l'employé
    // Par exemple, en utilisant le Router d'Angular :
    this.router.navigate(['/employees/edit', employeeId]);
  }

  onDeleteEmployee(employeeId: string) {
    this.selectedEmployee = null;
    this.employeeApiService.deleteEmployee(employeeId).pipe(
      concatMap(() => this.employeeApiService.getEmployees())
    ).subscribe({
      next: (employees) => {
        this.employees = employees;
      },
      error: (error) => {
        console.error('Error deleting employee:', error);
      },
    });
    // this.employees = this.employeeService.getEmployees();
  }
}
