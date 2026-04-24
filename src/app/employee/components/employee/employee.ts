import { Component, input, output } from '@angular/core';
import { LevelPipe } from '../../pipe/level-pipe';
import { Employee } from '../../models/Employee';


@Component({
  selector: 'app-employee',
  imports: [LevelPipe],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class EmployeeComponent {
  employee = input.required<Employee>();

  nameClik = output<string>();
  
  onNameClick() {
    this.nameClik.emit(this.employee()._id);
  }
}
