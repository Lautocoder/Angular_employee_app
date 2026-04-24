import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../models/Employee';
import { Component, inject, signal } from '@angular/core';
import { EmployeeForm } from '../../components/employee-form/employee-form';
import { EmployeeApiService } from '../../services/employee-api-service';
import { filter, map, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-employee-edit-page',
  imports: [EmployeeForm],
  templateUrl: './employee-edit-page.html',
  styleUrl: './employee-edit-page.css',
})
export class EmployeeEditPage {
  readonly employeeApiService = inject(EmployeeApiService);
  readonly activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  employee = signal<Employee | null>(null);

  constructor() {
    this.activatedRoute.paramMap
      .pipe(
        map((params) => params.get('empId')),
        filter((empId) => !!empId),
        switchMap((empId) => this.employeeApiService.getEmployeeById(empId!)),
        takeUntilDestroyed(),
      )
      .subscribe((employee) => {
        this.employee.set(employee);
      });
  }

  onEditEmployee(employee: Employee) {
    this.employeeApiService.updateEmployee(employee._id, employee).subscribe({
      next: () => this.router.navigate(['/employees']),
      error: (err) => console.error('Update failed', err), // ou afficher un toast
    });
  }
}
