import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HousesComponent } from "../houses/houses.component";
import { UserService } from '../services/user.service';
import { HouseService } from '../services/house.service';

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
  }

  private router = inject(Router);
  private houseService = inject(HouseService);
  private userService = inject(UserService);

  numberOfHouses: number = 0;
  numberOfOwners: number = 0;
  numberOfTourists: number = 0;

  login(){
    this.router.navigate(["/login"]);
  }

  register(){
    this.router.navigate(["/register"])
  }
}
