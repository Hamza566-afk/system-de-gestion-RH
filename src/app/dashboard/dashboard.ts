import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { EmployeeService } from '../services/employee';
import { Employee } from '../employee';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule], 
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  employees: Employee[] = [];
  allEmployees: Employee[] = []; 
  
  searchTerm: string = ''; 

  employeeService = inject(EmployeeService);

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe((res: any) => {
      this.allEmployees = res.data;
      this.employees = res.data;
    });
  }
  filterEmployees() {
    const term = this.searchTerm.toLowerCase();
    
    this.employees = this.allEmployees.filter(emp => 
      emp.cin.toLowerCase().includes(term)
    );
  }

  deleteEmployee(id: number) {
    if(confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }
}