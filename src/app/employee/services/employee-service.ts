// import { Injectable } from '@angular/core';
// import { Employee } from '../models/Employee';

// @Injectable({
//   providedIn: 'root',
// })
// export class EmployeeService {
//     private employeees: Employee[] = [
//       {
//         _id: '675173e704ea0d53bbcdb314',
//         name: 'User Tooto',
//         department: 'IT',
//         level: 'J',
//       },
//       {
//         _id: '676826ebb4aa57c5d5d542b6',
//         name: 'Denise BRAY',
//         department: 'IT',
//         level: 'M',
//       },
//       {
//         _id: '67682709b4aa57c5d5d542b8',
//         name: 'Kristi PETERSON',
//         department: 'HR',
//         level: 'J',
//       },
//       {
//         _id: '67682730b4aa57c5d5d542ba',
//         name: 'Ellison TURNER',
//         department: 'Marketing',
//         level: 'M',
//       },
//     ];

//     constructor() {}

//     getEmployees() {
//         return this.employeees;
//     }

//     getEmployeeById(id: string) {
//         return this.employeees.find((employeee) => employeee._id === id);
//     }

//     addEmployee(employeee: Employee) {
//       employeee._id = crypto.randomUUID(); 
//       this.employeees = [...this.employeees, employeee];
//     }

//     updateEmployee(id: string, updatedEmployee: Employee) {
//         const index = this.employeees.findIndex((employeee) => employeee._id === id);
//         if (index !== -1) {
//             this.employeees[index] = updatedEmployee;
//         }
//     }

//     deleteEmployee(id: string) {
//         this.employeees = this.employeees.filter((employeee) => employeee._id !== id);
//     }
// }
