import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HousesComponent } from "../houses/houses.component";
import { UserService } from '../services/user.service';
import { HouseService } from '../services/house.service';
import { ReservationService } from '../services/reservation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HousesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  ngOnInit(): void {
    if(localStorage.getItem("username") && localStorage.getItem("type")){
      this.router.navigate([localStorage.getItem("type")]);
      return;
    }

    localStorage.removeItem("username");
    localStorage.removeItem("type");

    this.houseService.getNumberOfHouses().subscribe({
      next: numberOfHouses => {
        this.numberOfHouses = numberOfHouses;
      }
    });

    this.userService.getNumberOfUsers().subscribe({
      next: result => {
        this.numberOfTourists = result.tourists;
        this.numberOfOwners = result.owners;
      }
    });

    this.reservationsService.getNumberOfReservations().subscribe({
      next: result => {
        this.reservations24Hours = result.reservations24Hours;
        this.reservations7Days = result.reservations7Days;
        this.reservations30Days = result.reservations30Days;
      }
    })
  }

  private router = inject(Router);
  private houseService = inject(HouseService);
  private userService = inject(UserService);
  private reservationsService = inject(ReservationService);

  numberOfHouses: number = 0;
  numberOfOwners: number = 0;
  numberOfTourists: number = 0;
  reservations24Hours: number = 0;
  reservations7Days: number = 0;
  reservations30Days: number = 0;

  login(){
    this.router.navigate(["/login"]);
  }

  register(){
    this.router.navigate(["/register"])
  }
}
