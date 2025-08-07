import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { House } from '../models/House';
import { HouseService } from '../services/house.service';

@Component({
  selector: 'app-house-photos',
  standalone: true,
  imports: [],
  templateUrl: './house-photos.component.html',
  styleUrl: './house-photos.component.css'
})
export class HousePhotosComponent implements OnInit{
  @ViewChild('fileInput') fileInput!: ElementRef;

  ngOnInit(): void {
    const houseId = this.route.snapshot.paramMap.get("id");
    if(!houseId){
      return;
    }

    const username = localStorage.getItem("username");
    const type = localStorage.getItem("type");

    this.houseService.getHouse(houseId).subscribe({
      next: house => {
        this.house = house;
        
        if(username && type){
          this.editable = username == this.house.owner && type == "owner";
        }
      }
    })

    
  };

  private route = inject(ActivatedRoute);
  private houseService = inject(HouseService);

  house: House = new House();
  editable: boolean = false;
  errorMessage: string = "";

  onFilesSelected(event: any){
    const files: File[] = Array.from(event.target.files);

    if(!files || !files.length){
      return;
    }

    for(const file of files){
      if(file.type != "image/jpeg" && file.type != "image/png"){
        this.errorMessage = "Photos must be in .jpg or .png format";
        return;
      }
    }

    const readPromises = files.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();

        reader.onload = (e: any) => {
          resolve(e.target.result);
        };

        reader.readAsDataURL(file);
      });
    });

    Promise.all(readPromises).then(results => {
      this.house.photos.push(...results);
      this.errorMessage = "";

      this.houseService.updateHouse(this.house).subscribe({
        next: house => {
          this.house = house;
          this.fileInput.nativeElement.value = "";
        }
      });
    });
  };

  delete(photoToDelete: string){
    if(!this.editable){
      return;
    }
    
    if(!confirm("Are you sure you want to delete this photo?")){
      return;
    }
    
    this.house.photos = this.house.photos.filter(photo => photo !== photoToDelete);

    this.houseService.updateHouse(this.house).subscribe({
      next: updatedHouse => {
        this.house = updatedHouse;
      }
    });
  }
}
