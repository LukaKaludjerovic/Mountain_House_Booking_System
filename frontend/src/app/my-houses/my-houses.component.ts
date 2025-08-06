import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { House } from '../models/House';
import { HouseService } from '../services/house.service';
import { FormsModule } from '@angular/forms';
import { HousePhotosComponent } from "../house-photos/house-photos.component";

@Component({
  selector: 'app-my-houses',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './my-houses.component.html',
  styleUrl: './my-houses.component.css'
})
export class MyHousesComponent implements OnInit{
  @ViewChild('fileInput') fileInput!: ElementRef;
  @ViewChild('jsonInput') jsonInput!: ElementRef;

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
        this.fileInput.nativeElement.value = "";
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

  viewPhotos(house: House){
    const url = `/house/${house.id}/photos?editable=true`;
    window.open(url, "_blank");
  }

  onFilesSelected(event: any){
    const files: File[] = event.target.files;

    if(!files || !files.length){
      return;
    }

    for(const file of files){
      if(file.type != "image/jpeg" && file.type != "image/png"){
        this.errorMessage = "Photos must be in .jpg or .png format";
        return;
      }

      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e: any) => {
        img.src = e.target.result;

        img.onload = () => {
          this.newHouse.photos.push(e.target.result);
          this.errorMessage = "";
        };
      };

      reader.readAsDataURL(file);
    }
  };

  onJSONSelected(event: any) {
    const file: File = event.target.files[0];
    if(!file){
      return;
    }

    const reader = new FileReader();

    reader.onload = (e: any) => {
      try {
        const jsonData = JSON.parse(e.target.result);

        this.newHouse.name = jsonData.name || "";
        this.newHouse.place = jsonData.place || "";
        this.newHouse.facilities = jsonData.facilities || "";
        this.newHouse.price.summer = jsonData.price?.summer || "";
        this.newHouse.price.winter = jsonData.price?.winter || "";
        this.newHouse.phone = jsonData.phone || "";
        this.newHouse.location.latitude = jsonData.location?.latitude || "";
        this.newHouse.location.longitude = jsonData.location?.longitude || "";

        this.errorMessage = "";
      } catch (error) {
        console.log(error);
        this.errorMessage = "Uploaded JSON file could not be processed";
      }
    };

    reader.readAsText(file);

    event.target.value = "";
  }
}
