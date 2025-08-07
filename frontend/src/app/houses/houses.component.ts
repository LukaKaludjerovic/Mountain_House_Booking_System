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
        this.updateFilteredHouses();
      }
    })

    this.username = localStorage.getItem("username") ?? "";
  };

  private houseService = inject(HouseService);

  houses: House[] = [];
  filteredHouses: House[] = [];
  username: string = "";
  sortOption: string = "none";
  nameFilter: string = "";
  placeFilter: string = "";

  view(house: House){
    const url = `/house/${house.id}`;
    window.open(url, "_blank");
  };

  onSortChange(){
    this.updateFilteredHouses();
  };

  onFilterChange(){
    this.updateFilteredHouses();
  }

  updateFilteredHouses(){
    const nameFilterLower = this.nameFilter.toLowerCase();
    const placeFilterLower = this.placeFilter.toLowerCase();

    this.filteredHouses = this.houses.filter(house => 
      house.name.toLowerCase().includes(nameFilterLower) &&
      house.place.toLowerCase().includes(placeFilterLower)
    )
    .sort((a, b) => {
      switch(this.sortOption){
        case "nameAsc":
          return a.name.localeCompare(b.name);
        case "nameDesc":
          return b.name.localeCompare(a.name);
        case "placeAsc":
          return a.place.localeCompare(b.place);
        case "placeDesc":
          return b.place.localeCompare(a.place);
        default:
          return a.id.localeCompare(b.id);
      }
    });
  }
}
