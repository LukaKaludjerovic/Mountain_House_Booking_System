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
  newHouse: House = new House();
  errorMessage: string = "";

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

  addHouse(){
    if(!this.validateFields()){
      return;
    }

    if(!this.newHouse.photos.length){
      if(!confirm("Are you sure you want to add a house without any photo?")){
        return;
      }
    }

    this.newHouse.owner = localStorage.getItem("username")!;

    this.houseService.addHouse(this.newHouse).subscribe({
      next: newHouse => {
        this.houses.push(newHouse);
        this.newHouse = new House();
        return;
      },
      error: error => {
        if(error.status == 404){
          this.errorMessage = error.error.error;
        }
      }
    })
  }

  private validateFields(){
    this.errorMessage = "";

    if(this.newHouse.name == ""
      || this.newHouse.place == ""
      || this.newHouse.facilities == ""
      || this.newHouse.price.summer == ""
      || this.newHouse.price.winter == ""
      || this.newHouse.phone == ""
      || this.newHouse.location.latitude == ""
      || this.newHouse.location.longitude == ""
    ){
      this.errorMessage = "All fields are required";
      return false;
    }

    return true;
  }
}
