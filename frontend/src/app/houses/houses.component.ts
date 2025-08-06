import { Component, inject, OnInit } from '@angular/core';
import { HouseService } from '../services/house.service';
import { House } from '../models/House';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-houses',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './houses.component.html',
  styleUrl: './houses.component.css'
})
export class HousesComponent implements OnInit{
  ngOnInit(): void {
    this.houseService.getHouses().subscribe({
      next: houses => {
        this.houses = houses;
      }
    })

    this.username = localStorage.getItem("username") ?? "";
  };

  private houseService = inject(HouseService);

  houses: House[] = [];
  username: string = "";
  sortOption: string = "none";

  view(house: House){
    alert(house.name);
  };

  onSortChange(event: any){
    const value = event.target.value;

    if(value == "nameAsc"){
      this.houses.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if(value == "nameDesc"){
      this.houses.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if(value == "placeAsc"){
      this.houses.sort((a, b) => a.place.localeCompare(b.place));
    }
    else if(value == "placeDesc"){
      this.houses.sort((a, b) => b.place.localeCompare(a.place));
    }
    else{
      this.houses.sort((a, b) => a.id.localeCompare(b.id));
    }
  };
}
