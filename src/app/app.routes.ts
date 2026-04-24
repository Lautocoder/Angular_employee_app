import { Routes } from '@angular/router';
import { EmployeeListPage } from './pages/employee-list-page/employee-list-page';
import { EmployeeEditPage } from './pages/employee-edit-page/employee-edit-page';
import { AddEmployeePage } from './pages/add-employee-page/add-employee-page';

export const routes: Routes = [
    {path: 'employees', component: EmployeeListPage, pathMatch: 'full'},
    {path: 'employees/new', component: AddEmployeePage, pathMatch: 'full'},
    {path: 'employees/edit/:empId', component: EmployeeEditPage, pathMatch: 'full'},
    {path: '', redirectTo: 'employees', pathMatch: 'full'},
];
