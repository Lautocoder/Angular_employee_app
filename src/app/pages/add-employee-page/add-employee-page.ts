import { Component, inject } from '@angular/core';
import { EmployeeForm } from '../../components/employee-form/employee-form';
import { Employee } from '../../models/Employee';
import { EmployeeService } from '../../services/employee-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-employee-page',
  imports: [EmployeeForm],
  templateUrl: './add-employee-page.html',
  styleUrl: './add-employee-page.css',
})
export class AddEmployeePage {

  employeeService = inject(EmployeeService);
  router = inject(Router);

  onAddEmployee(employee: Employee) {
    this.employeeService.addEmployee(employee);
    // redirect to the employee list page or show a success message
    this.router.navigate(['/employees']);
  }
}

    
