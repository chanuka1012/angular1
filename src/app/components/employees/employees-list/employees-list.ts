import { Component, OnInit } from '@angular/core';
import { Employee } from '../../../models/employee.model';
import { Employees } from '../../../services/employees';

@Component({
  selector: 'app-employees-list',
  standalone: true,
  templateUrl: './employees-list.html',
  styleUrl: './employees-list.css'
})
export class EmployeesList implements OnInit {

  employees: Employee[] = [
    
  ]; 
  constructor(private employeesServices: Employees) { }

  ngOnInit(): void {

    this.employeesServices.getAllEmployees()
    .subscribe({
      next: (employees) => {
        this.employees = employees;
      },
      error: (response) => {
        console.log(response);
      }
    })
  }
}
