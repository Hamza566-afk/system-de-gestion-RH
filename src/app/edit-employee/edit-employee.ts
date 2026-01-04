import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router'; 
import { EmployeeService } from '../services/employee';
import { Employee } from '../employee';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.css'
})
export class EditEmployeeComponent implements OnInit {
  
  employeeService = inject(EmployeeService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  employee: Employee = {
    id: 0,
    name: '',
    lastname: '',
    cin: '',
    role: '',
    salary: 0
  };

  ngOnInit() {
    const stateData = history.state.data;

    if (stateData) {
      this.employee = stateData;
    } 
    else {
      this.router.navigate(['/dashboard']);
    }
  }

  onUpdate() {
    this.employeeService.updateEmployee(this.employee).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        alert("Error updating employee.");
        console.error(err);
      }
    });
  }
}