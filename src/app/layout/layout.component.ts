import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../employee.model';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent implements OnInit {
  showInfo = false;

  odc: string = '';
  emp_id: string = '';
  emp_details: string | null = null;
  message: string | null = null;
  employees: Employee[] = [];
  empInt: number = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.employees = [
      { emp_id: 1, name: 'John Doe', role: 'Developer', odc: 'ODC-101', id_card: 12345, request: 'Pending' },
      { emp_id: 2, name: 'Jane Smith', role: 'Tester', odc: 'ODC-102', id_card: 23456, request: 'Granted' },
      { emp_id: 3, name: 'Alice Johnson', role: 'Designer', odc: 'ODC-103', id_card: 34567, request: 'Pending' },
      { emp_id: 4, name: 'Bob Brown', role: 'Manager', odc: 'ODC-104', id_card: 45678, request: 'Granted' },
      { emp_id: 5, name: 'Charlie Black', role: 'DevOps', odc: 'ODC-105', id_card: 56789, request: 'Pending' },
      { emp_id: 6, name: 'David White', role: 'Security', odc: 'ODC-106', id_card: 67890, request: 'Pending' },
      { emp_id: 7, name: 'Eva Green', role: 'HR', odc: 'ODC-107', id_card: 78901, request: 'Granted' },
      { emp_id: 8, name: 'Frank Blue', role: 'Developer', odc: 'ODC-108', id_card: 89012, request: 'Pending' },
      { emp_id: 9, name: 'Grace Pink', role: 'Support', odc: 'ODC-109', id_card: 90123, request: 'Pending' },
      { emp_id: 10, name: 'Henry Violet', role: 'Architect', odc: 'ODC-110', id_card: 12346, request: 'Granted' },
      { emp_id: 0, name: 'Admin User', role: 'Administrator', odc: 'ODC-ADMIN', id_card: 99999, request: 'N/A' }
    ];
  }

  onUpdate(employee: Employee): void {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to grant ODC access for this employee?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4CAF50',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, update it!',
      cancelButtonText: 'No, cancel!'
    }).then((result) => {
      if (result.isConfirmed) {
        employee.request = 'Granted';

        Swal.fire(
          'Updated!',
          'ODC access has been granted.',
          'success'
        );
      } else {
        Swal.fire(
          'Cancelled',
          'No changes were made.',
          'info'
        );
      }
    });
  }

  deleteEmployee(employee: Employee): void {
    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to delete employee with ID ${employee.emp_id}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.employees = this.employees.filter(e => e.emp_id !== employee.emp_id);
        Swal.fire('Deleted!', 'Employee has been removed.', 'success');
      }
    });
  }

  onNew(): void {
    this.router.navigate(['/register']);
  }

  onLogOut(): void {
    localStorage.setItem('loggedInUser', '');
    this.router.navigate(['/login']);
  }

  onRequest(employee: Employee): void {
    this.router.navigate(['/request', employee.emp_id]);
  }

  isDisabled(employee: Employee): boolean {
    return employee.request === 'Granted';
  }
}
