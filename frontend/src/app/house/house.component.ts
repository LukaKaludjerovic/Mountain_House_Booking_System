import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HouseService } from '../services/house.service';
import { House } from '../models/House';

@Component({
  selector: 'app-house',
  standalone: true,
  imports: [],
  templateUrl: './house.component.html',
  styleUrl: './house.component.css'
})
export class HouseComponent implements OnInit{
  ngOnInit(): void {
    const houseId = this.route.snapshot.paramMap.get("id");
    if(!houseId){
      return;
    }

    this.houseService.getHouse(houseId).subscribe({
      next: house => {
        this.house = house;
      }
    });
  };

  private route = inject(ActivatedRoute);
  private houseService = inject(HouseService);

  house: House = new House();

  viewPhotos(house: House){
    const url = `/house/${house.id}/photos?editable=false`;
    window.open(url, "_blank");
  }
}
