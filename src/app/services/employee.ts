import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee } from '../employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  
  private baseUrl = 'http://localhost/Gestion%20systeme/employee-api'; 

  private http = inject(HttpClient);

  constructor() { }

  getEmployees() {
    return this.http.get<{ data: Employee[] }>(`${this.baseUrl}/list.php`);
  }

  createEmployee(employee: Employee) {
    return this.http.post(`${this.baseUrl}/create.php`, employee);
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.baseUrl}/delete.php?id=${id}`);
  }

  updateEmployee(employee: Employee) {
    return this.http.put(`${this.baseUrl}/update.php`, employee);
  }
}