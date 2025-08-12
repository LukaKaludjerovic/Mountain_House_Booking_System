import { Component, inject, OnInit } from '@angular/core';
import { ReservationService } from '../services/reservation.service';
import { Reservation } from '../models/Reservation';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-reservations',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './my-reservations.component.html',
  styleUrl: './my-reservations.component.css'
})
export class MyReservationsComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    if (!username){
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    this.reservationsService.getReservationsForTourist(username).subscribe({
      next: reservations => {
        this.futureReservations = reservations.filter(r => {
          const start = new Date(r.startDate);
          start.setHours(0, 0, 0, 0);
          return start >= today;
        })
        .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

        this.pastReservations = reservations
          .filter(r => {
            const start = new Date(r.startDate);
            start.setHours(0, 0, 0, 0);
            return start < today;
          })
          .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
      }
    })
  }

  private reservationsService = inject(ReservationService);

  futureReservations: Reservation[] = [];
  pastReservations: Reservation[] = [];

  canBeCancelled(reservation: Reservation){
    const now = new Date();
    const startDate = new Date(reservation.startDate);
    startDate.setHours(14, 0, 0, 0);

    if(startDate.getTime() - now.getTime() >= 24 * 60 * 60 * 1000){
      return true;
    }
    else {
      return false;
    }
  };

  cancel(reservation: Reservation){
    if(!confirm("Are you sure you want to cancel this reservation?")){
      return;
    }

    this.reservationsService.cancelReservation(reservation.id).subscribe({
      next: updatedReservation => {
        alert("Reservation cancelled");

        this.futureReservations = this.futureReservations.filter(r => r.id != updatedReservation.id);
      }
    })
  }
}
