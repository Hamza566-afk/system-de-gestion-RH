import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { EmployeeService } from '../services/employee';
import { Employee } from '../employee';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployeeComponent {
  
  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  employee: Employee = {
    name: '',
    lastname: '',
    cin: '',
    role: '',
    salary: 0
  };

  isSubmitting = false;

  onSubmit() {
    if (this.isSubmitting) return;
    this.isSubmitting = true;
    this.employeeService.createEmployee(this.employee).subscribe({
      next: (res) => {
        console.log('Employee created successfully!', res);
        this.isSubmitting = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error creating employee:', err);
        this.isSubmitting = false;
        alert('Something went wrong. Please check your connection.');
      }
    });
  }
}