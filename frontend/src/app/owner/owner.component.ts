import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileComponent } from "../profile/profile.component";
import { MyHousesComponent } from "../my-houses/my-houses.component";
import { ReservationsCalendarComponent } from "../reservations-calendar/reservations-calendar.component";
import { ReservationsComponent } from "../reservations/reservations.component";

@Component({
  selector: 'app-owner',
  standalone: true,
  imports: [ProfileComponent, MyHousesComponent, ReservationsCalendarComponent, ReservationsComponent],
  templateUrl: './owner.component.html',
  styleUrl: './owner.component.css'
})
export class OwnerComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    const type = localStorage.getItem("type");

    if(!username || !type || type != "owner"){
      this.router.navigate(["/login"]);
    }
  }

  private router = inject(Router);

  selectedTabIndex: number = 0;

  changeTabIndex(tabIndex: number){
    this.selectedTabIndex = tabIndex;
  }

  logout(){
    if(confirm("Are you sure you want to log out?")){
      localStorage.removeItem("username");
      localStorage.removeItem("type");
      this.router.navigate(["/"]);
    }
  }

  changePassword(){
    if(confirm("Are you sure you want to change your password? You will be logged out.")){
      this.router.navigate(["/change-password"]);
    }
  }
}
