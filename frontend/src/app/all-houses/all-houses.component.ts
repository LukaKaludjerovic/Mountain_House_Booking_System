import { Component, inject, OnInit } from '@angular/core';
import { HouseService } from '../services/house.service';
import { House } from '../models/House';

@Component({
  selector: 'app-all-houses',
  standalone: true,
  imports: [],
  templateUrl: './all-houses.component.html',
  styleUrl: './all-houses.component.css'
})
export class AllHousesComponent implements OnInit{
  ngOnInit(): void {
    this.houseService.getHouses().subscribe({
      next: houses => {
        this.houses = houses;
      }
    })
  };

  private houseService = inject(HouseService);

  houses: House[] = [];

  viewPhotos(house: House){
    const url = `/house/${house.id}/photos?editable=false`;
    window.open(url, "_blank");
  };

  block(house: House){
    alert(`NOT IMPLEMENTED YET: House ${house.name} will be blocked`);
  }
}
