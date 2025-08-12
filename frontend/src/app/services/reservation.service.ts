import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Reservation } from '../models/Reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:4000/reservations";

  constructor() { }

  createReservation(reservation: Reservation){
    return this.http.post<Reservation>(`${this.baseUrl}/create`, reservation);
  }

  getReservationsForTourist(username: string){
    return this.http.get<Reservation[]>(`${this.baseUrl}/getAllTourist/${username}`);
  }

  getReservationsForOwner(username: string){
    return this.http.get<Reservation[]>(`${this.baseUrl}/getAllOwner/${username}`);
  }

  cancelReservation(id: string){
    return this.http.put<Reservation>(`${this.baseUrl}/cancel/${id}`, {});
  }

  acceptReservation(id: string){
    return this.http.put<Reservation>(`${this.baseUrl}/accept/${id}`, {});
  }

  declineReservation(id: string, reason: string){
    const data = {
      reason: reason
    };

    return this.http.put<Reservation>(`${this.baseUrl}/decline/${id}`, data);
  }

  getNumberOfReservations(){
    return this.http.get<any>(`${this.baseUrl}/number`);
  }
}
