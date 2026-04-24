import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Employee } from '../models/Employee';


const API_BASE_URl = "http://localhost:5000";
const TOKEN = "your-token-here";

@Injectable({
  providedIn: 'root',
})
export class EmployeeApiService {

  http = inject(HttpClient);

  constructor() {}
  
      getEmployees() {
        const headers = new HttpHeaders({
          "Authorization": `Bearer ${TOKEN}`
        });
        return this.http.get<Employee[]>(`${API_BASE_URl}/employees`, { headers });
      }
  
      getEmployeeById(id: string) {
        const headers = new HttpHeaders({
          "Authorization": `Bearer ${TOKEN}`
        });
        return this.http.get<Employee>(`${API_BASE_URl}/employees/${id}`, { headers });
      }
  
      addEmployee(employeee: Employee) {
        const headers = new HttpHeaders({
          "Authorization": `Bearer ${TOKEN}`
        });
        return this.http.post<Employee>(`${API_BASE_URl}/employees`, employeee, { headers });
      }
  
      updateEmployee(id: string, updatedEmployee: Employee) {
         const headers = new HttpHeaders({
          "Authorization": `Bearer ${TOKEN}`
        });
        return this.http.put<Employee>(`${API_BASE_URl}/employees/${id}`, updatedEmployee, { headers });
      }
  
      deleteEmployee(id: string) {
         const headers = new HttpHeaders({
          "Authorization": `Bearer ${TOKEN}`
        });
        return this.http.delete(`${API_BASE_URl}/employees/${id}`, { headers });
      }

}
