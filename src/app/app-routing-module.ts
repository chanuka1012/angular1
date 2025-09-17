import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeesList } from './components/employees/employees-list/employees-list';

const routes: Routes = [
  {
    path:'',
    component:EmployeesList//employees list component to work employee list
  },

  {
    path:'employees',
    component:EmployeesList
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
