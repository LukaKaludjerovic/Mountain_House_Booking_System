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

  getReservations(username: string){
    return this.http.get<Reservation[]>(`${this.baseUrl}/getAll/${username}`);
  }

  cancelReservation(id: string){
    return this.http.put<Reservation>(`${this.baseUrl}/cancel/${id}`, {});
  }
}
