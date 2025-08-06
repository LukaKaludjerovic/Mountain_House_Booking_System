import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RequestsComponent } from "../requests/requests.component";
import { UsersComponent } from "../users/users.component";
import { AllHousesComponent } from "../all-houses/all-houses.component";

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RequestsComponent, UsersComponent, AllHousesComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    const type = localStorage.getItem("type");

    if(!username || !type || type != "admin"){
      this.router.navigate(["/login-admin"]);
    }
  }

  private router = inject(Router);

  selectedTabIndex: number = 0;

  changeTabIndex(tabIndex: number){
    this.selectedTabIndex = tabIndex;
  }

  logout(){
    if(confirm("Are you sure you want to log out?")){
      this.router.navigate(["/login-admin"]);
    }
  }

  changePassword(){
    if(confirm("Are you sure you want to change your password? You will be logged out.")){
      this.router.navigate(["/change-password"]);
    }
  }
}
