import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Employee } from './employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeDataService {
  private employees: Employee[] = [
    { emp_id: 0, name: 'Administrator', role: 'Admin', odc: 'HQ', id_card: 9999, request: '' },
    { emp_id: 1, name: 'John Doe', role: 'Finance Analyst', odc: 'NYC', id_card: 1001, request: '' },
    { emp_id: 2, name: 'Jane Smith', role: 'HR Manager', odc: 'LA', id_card: 1002, request: '' },
    { emp_id: 3, name: 'Alice Johnson', role: 'Software Engineer', odc: 'SF', id_card: 1003, request: '' },
    { emp_id: 4, name: 'Bob Martin', role: 'Marketing Specialist', odc: 'CHI', id_card: 1004, request: '' },
    { emp_id: 5, name: 'Lisa White', role: 'Sales Executive', odc: 'DAL', id_card: 1005, request: '' }
  ];

  private employeesSubject = new BehaviorSubject<Employee[]>(this.employees);
  employees$ = this.employeesSubject.asObservable();

  getEmployees(): Employee[] {
    return [...this.employees];  // return copy to avoid direct mutation
  }

  addEmployee(employee: Employee): void {
    // Assign a new emp_id automatically if needed
    const maxId = this.employees.length ? Math.max(...this.employees.map(e => e.emp_id)) : 0;
    employee.emp_id = maxId + 1;
    employee.request = '';
    this.employees.push(employee);
    this.employeesSubject.next([...this.employees]); // emit new array copy
  }

  updateRequest(emp_id: number, newRequest: string): void {
    const index = this.employees.findIndex(e => e.emp_id === emp_id);
    if (index !== -1) {
      this.employees[index].request = newRequest;
      this.employeesSubject.next([...this.employees]);
    }
  }

  getEmployeeById(emp_id: number): Employee | undefined {
    return this.employees.find(e => e.emp_id === emp_id);
  }
}
