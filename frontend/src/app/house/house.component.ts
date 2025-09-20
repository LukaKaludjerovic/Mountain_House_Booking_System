import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HouseService } from '../services/house.service';
import { House } from '../models/House';
import * as L from 'leaflet';
import { User } from '../models/User';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { Reservation } from '../models/Reservation';
import { ReservationService } from '../services/reservation.service';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/assets/leaflet/images/marker-icon-2x.png',
  iconUrl: '/assets/leaflet/images/marker-icon.png',
  shadowUrl: '/assets/leaflet/images/marker-shadow.png',
});

@Component({
  selector: 'app-house',
  standalone: true,
  imports: [FormsModule],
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

    const username = localStorage.getItem("username");
    if (!username){
      return;
    }

    this.userService.getUser(username).subscribe({
      next: user => {
        this.user = user;
      }
    });
  };

  private route = inject(ActivatedRoute);
  private houseService = inject(HouseService);
  private userService = inject(UserService);
  private reservationService = inject(ReservationService);

  house: House = new House();
  map: L.Map | undefined;
  reservationPhase: number = 1;
  errorMessage: string = "";
  user: User = new User();
  reservation: Reservation = new Reservation();

  viewPhotos(house: House){
    const url = `/house/${house.id}/photos`;
    window.open(url, "_blank");
  }

  calculatePrice(){
    const summerRate = parseInt(this.house.price.summer);
    const winterRate = parseInt(this.house.price.winter);

    const startDate = new Date(this.reservation.startDate);
    const endDate = new Date(this.reservation.endDate);

    let totalPrice = 0;
    let currentDate = new Date(startDate);

    while (currentDate < endDate){
      const month = currentDate.getMonth();

      if (month >= 4 && month <= 7) {
        totalPrice += summerRate;
      }
      else {
        totalPrice += winterRate;
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    this.reservation.price = totalPrice;
  }

  proceedToPayment(){
    if (!this.reservation.startDate || !this.reservation.endDate){
      this.errorMessage = "You must enter start and end dates";
      return;
    }

    if (this.reservation.startDate >= this.reservation.endDate){
      this.errorMessage = "Minimum stay is one night";
      return;
    }

    if (this.reservation.numberOfAdults + this.reservation.numberOfChildren <= 0){
      this.errorMessage = "At least one guest is mandatory";
      return;
    }

    this.calculatePrice();
    this.reservationPhase = 2;
    this.errorMessage = "";
  }

  backToReservation(){
    this.reservationPhase = 1;
  }

  reserve(){
    this.errorMessage = "";
  
    if (!this.user.creditCard){
      this.errorMessage = "Credit card number must be filled in";
      return;
    }

    if (!this.validateCreditCard()){
      return;
    }

    this.reservation.house.id = this.house.id;
    this.reservation.house.name = this.house.name;
    this.reservation.house.place = this.house.place;
    this.reservation.house.owner = this.house.owner;
    this.reservation.owner = this.user.username;
    
    this.reservationService.createReservation(this.reservation).subscribe({
      next: reservation => {
        alert("Reservation is pending approval. Your credit card will be charged only after owner accepts your reservation.");
        window.close();
      },
      error: error => {
        if (error.status == "403"){
          this.errorMessage = error.error.error;
        }
      }
    });
  }

  getCardIcon(){
    if(!this.user.creditCard){
      return null;
    }

    const prefixes = {
      diners: [/^300/, /^301/, /^302/, /^303/, /^36/, /^38/],
      mastercard: [/^51/, /^52/, /^53/, /^54/, /^55/],
      visa: [/^4539/, /^4556/, /^4916/, /^4532/, /^4929/, /^4485/, /^4716/]
    };

    for(const pattern of prefixes.diners){
      if(pattern.test(this.user.creditCard)){
        return "diners.png";
      }
    }

    for(const pattern of prefixes.mastercard){
      if(pattern.test(this.user.creditCard)){
        return "mastercard.png";
      }
    }

    for(const pattern of prefixes.visa){
      if(pattern.test(this.user.creditCard)){
        return "visa.png";
      }
    }

    return null;
  }

  private validateCreditCard(){
    const prefixes = {
      diners: [/^300/, /^301/, /^302/, /^303/, /^36/, /^38/],
      mastercard: [/^51/, /^52/, /^53/, /^54/, /^55/],
      visa: [/^4539/, /^4556/, /^4916/, /^4532/, /^4929/, /^4485/, /^4716/]
    };

    for(const pattern of prefixes.diners){
      if(pattern.test(this.user.creditCard)){
        if(this.user.creditCard.length != 15){
          this.errorMessage = "Diners card must have 15 digits";
          return false;
        }
        return true;
      }
    }

    for(const pattern of prefixes.mastercard){
      if(pattern.test(this.user.creditCard)){
        if(this.user.creditCard.length != 16){
          this.errorMessage = "Master card must have 16 digits";
          return false;
        }
        return true;
      }
    }

    for(const pattern of prefixes.visa){
      if(pattern.test(this.user.creditCard)){
        if(this.user.creditCard.length != 16){
          this.errorMessage = "Visa card must have 16 digits";
          return false;
        }
        return true;
      }
    }

    return false;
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
