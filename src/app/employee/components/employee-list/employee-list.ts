import { Component, input, output } from '@angular/core';
import { Employee } from '../../models/Employee';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  
  employees = input.required<Employee[]>();
  detailsClick = output<string>();
  editClick = output<string>();
  deleteClick = output<string>();
  
  onNameClick(employeeId: string) {
    console.log(employeeId);
  }


  onEditClick(employeeId: string) {
    this.editClick.emit(employeeId);
  }

  onDeleteClick(employeeId: string) {
    this.deleteClick.emit(employeeId);
  }

  onDetailClick(employeeId: string) {
    this.detailsClick.emit(employeeId);
  }
}
