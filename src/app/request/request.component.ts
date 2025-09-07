import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../employee.model'; // keep your model import
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-request',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './request.component.html',
  styleUrls: ['./request.component.css']
})
export class RequestComponent implements OnInit {
  emp_id: number = 0;
  request: string = '';

  // Local hardcoded employees data for simulation
  employees: Employee[] = [
    { emp_id: 1, name: 'John Doe', role: 'Finance Analyst', odc: 'NYC', id_card: 1001, request: 'Pending' },
    { emp_id: 2, name: 'Jane Smith', role: 'HR Manager', odc: 'LA', id_card: 1002, request: 'Pending' },
    { emp_id: 3, name: 'Alice Johnson', role: 'Software Engineer', odc: 'SF', id_card: 1003, request: 'Pending' },
    { emp_id: 4, name: 'Bob Martin', role: 'Marketing Specialist', odc: 'CHI', id_card: 1004, request: 'Pending' },
    { emp_id: 5, name: 'Lisa White', role: 'Sales Executive', odc: 'DAL', id_card: 1005, request: 'Pending' },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.emp_id = +params.get('emp_id')!;
      this.fetchEmployee();
    });
  }

  fetchEmployee(): void {
    const employee = this.employees.find(e => e.emp_id === this.emp_id);
    if (employee) {
      this.request = employee.request;
    } else {
      // Employee not found: redirect or handle error
      this.router.navigate(['/user']);
    }
  }

  onSubmit(): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to update the REQUEST?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, update it!',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        const employee = this.employees.find(e => e.emp_id === this.emp_id);
        if (employee) {
          employee.request = this.request;  // update in local array

          Swal.fire('Success', 'REQUEST updated successfully', 'success').then(() => {
            this.router.navigate(['/user']);
          });
        } else {
          Swal.fire('Error', 'Employee not found', 'error');
        }
      } else {
        console.log('REQUEST update canceled');
      }
    });
  }
}
