import { Component, inject, OnInit } from '@angular/core';
import { House } from '../models/House';
import { HouseService } from '../services/house.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-houses',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './my-houses.component.html',
  styleUrl: './my-houses.component.css'
})
export class MyHousesComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    if(!username){
      return;
    }

    this.houseService.getHousesByUsername(username).subscribe({
      next: houses => {
        this.houses = houses;
      }
    });
  };

  private houseService = inject(HouseService);

  houses: House[] = [];

  delete(house: House){
    if(!confirm("Are you sure you want to delete this house?")){
      return;
    }

    this.houseService.deleteHouse(house.id).subscribe({
      next: () => {
        this.houses = this.houses.filter(h => h.id != house.id);
      }
    });
  };

  update(house: House){
    this.houseService.updateHouse(house).subscribe({
      next: updatedHouse => {
        const index = this.houses.findIndex(h => h.id == updatedHouse.id);

        if(index != -1){
          this.houses[index] = updatedHouse;
        }

        alert("House successfully updated");
      }
    });
  };
}
