import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Employee } from '../models/Employee';


const API_BASE_URl = "http://localhost:5000";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InN0YW5sZXlsYWZsZXVyMzJAZ21haWwuY29tIiwiZmlyc3ROYW1lIjoiU3RhbmxleSIsImxhc3ROYW1lIjoiTGFmbGV1ciIsIl9pZCI6IjY5ZWJiZGZmZWNiMGExZGE1MTMyMDFhOSIsImlhdCI6MTc3NzA1NzMyMSwiZXhwIjoxNzc3MTQzNzIxfQ.7-efTriFIUBSEFus8p3KphponoU7n4vsvMtgihekIns";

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
