import { Component, inject } from '@angular/core';
import { EmployeeForm } from '../../components/employee-form/employee-form';
import { Employee } from '../../models/Employee';
import { Router } from '@angular/router';
import { EmployeeApiService } from '../../services/employee-api-service';

@Component({
  selector: 'app-add-employee-page',
  imports: [EmployeeForm],
  templateUrl: './add-employee-page.html',
  styleUrl: './add-employee-page.css',
})
export class AddEmployeePage {

  employeeApiService = inject(EmployeeApiService);
  router = inject(Router);

  onAddEmployee(employee: Employee) {
    this.employeeApiService.addEmployee(employee).subscribe();
    this.router.navigate(['/employees']);
  }
}

    
