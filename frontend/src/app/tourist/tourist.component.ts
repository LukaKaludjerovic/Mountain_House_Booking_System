import { Component, inject, OnInit } from '@angular/core';
import { ProfileComponent } from "../profile/profile.component";
import { Router } from '@angular/router';
import { HousesComponent } from "../houses/houses.component";
import { MyReservationsComponent } from "../my-reservations/my-reservations.component";

@Component({
  selector: 'app-tourist',
  standalone: true,
  imports: [ProfileComponent, HousesComponent, MyReservationsComponent],
  templateUrl: './tourist.component.html',
  styleUrl: './tourist.component.css'
})
export class TouristComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    const type = localStorage.getItem("type");

    if(!username || !type || type != "tourist"){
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
