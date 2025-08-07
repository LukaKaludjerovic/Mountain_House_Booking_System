import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HouseService } from '../services/house.service';
import { House } from '../models/House';
import * as L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/assets/leaflet/images/marker-icon-2x.png',
  iconUrl: '/assets/leaflet/images/marker-icon.png',
  shadowUrl: '/assets/leaflet/images/marker-shadow.png',
});

@Component({
  selector: 'app-house',
  standalone: true,
  imports: [],
  templateUrl: './house.component.html',
  styleUrl: './house.component.css'
})
export class HouseComponent implements OnInit{
  @ViewChild('mapContainer', { static: false }) mapContainer!: ElementRef;

  ngOnInit(): void {
    const houseId = this.route.snapshot.paramMap.get("id");
    if(!houseId){
      return;
    }

    this.houseService.getHouse(houseId).subscribe({
      next: house => {
        this.house = house;
        this.tryInitializeMap();
      }
    });
  };

  private route = inject(ActivatedRoute);
  private houseService = inject(HouseService);

  house: House = new House();
  map: L.Map | undefined;
  reservationPhase: number = 1;
  errorMessage: string = "";

  viewPhotos(house: House){
    const url = `/house/${house.id}/photos?editable=false`;
    window.open(url, "_blank");
  }

  proceedToPayment(){
    this.reservationPhase = 2;
  }

  backToReservation(){
    this.reservationPhase = 1;
  }

  reserve(){
    window.close();
  }

  private tryInitializeMap(): void {
    if (this.house.location && this.mapContainer && !this.map) {
      const lat = parseFloat(this.house.location.latitude);
      const lng = parseFloat(this.house.location.longitude);

      this.map = L.map(this.mapContainer.nativeElement).setView([lat, lng], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(this.map);

      L.marker([lat, lng])
        .addTo(this.map)
        .bindPopup(this.house.name)
        .openPopup();

      setTimeout(() => this.map?.invalidateSize(), 0);
    }
  }
}
