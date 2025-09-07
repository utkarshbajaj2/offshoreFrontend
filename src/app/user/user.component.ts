import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoginService } from '../login.service';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  
  employee: any;
  loggedInuser: any;
  employees: Employee[] = [];
  emp_id: string = '';
  messageToSend: string = '';

  userName: string = '';  // <-- add this for welcome message
  pendingRequestsCount: number = 0;  // <-- count of pending requests
  grantedRequestsCount: number = 0;  // <-- count of granted requests

  private mockEmployeeData: { [key: string]: Employee[] } = {
    'Admin': [
      { emp_id: 0, name: 'Administrator', role: 'Admin', odc: 'HQ', id_card: 9999, request: '' }
    ],
    '1': [
      { emp_id: 1, name: 'John Doe', role: 'Finance Analyst', odc: 'NYC', id_card: 1001, request: 'Pending' }
    ],
    '2': [
      { emp_id: 2, name: 'Jane Smith', role: 'HR Manager', odc: 'LA', id_card: 1002, request: 'Granted' }
    ],
    '3': [
      { emp_id: 3, name: 'Alice Johnson', role: 'Software Engineer', odc: 'SF', id_card: 1003, request: 'Pending' }
    ],
    '4': [
      { emp_id: 4, name: 'Bob Martin', role: 'Marketing Specialist', odc: 'CHI', id_card: 1004, request: 'Granted' }
    ],
    '5': [
      { emp_id: 5, name: 'Lisa White', role: 'Sales Executive', odc: 'DAL', id_card: 1005, request: 'Pending' }
    ],
  };

  constructor(
    private loginService: LoginService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loggedInuser = this.loginService.getLoggedInUser();
    this.emp_id = this.loggedInuser || '';

    if (this.emp_id) {
      this.employees = this.mockEmployeeData[this.emp_id] || [];

      if (this.employees.length === 0) {
        this.router.navigate(['/register']);
      }

      // Set userName from first employee name or fallback to generic name
      this.userName = this.employees.length > 0 ? this.employees[0].name : 'User';

      // Calculate counts for requests
      this.pendingRequestsCount = this.employees.filter(emp => emp.request.toLowerCase() === 'pending').length;
      this.grantedRequestsCount = this.employees.filter(emp => emp.request.toLowerCase() === 'granted').length;
    } else {
      this.router.navigate(['/login']);
    }
  }

  onLogOut(): void {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }

  onRequest(employee: Employee): void {
    this.router.navigate(['/request', employee.emp_id]);
  }

  onRegister(): void {
    this.router.navigate(['/register']);
  }
}
