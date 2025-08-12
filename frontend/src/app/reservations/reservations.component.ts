import { Component, inject, OnInit } from '@angular/core';
import { ReservationService } from '../services/reservation.service';
import { Reservation } from '../models/Reservation';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './reservations.component.html',
  styleUrl: './reservations.component.css'
})
export class ReservationsComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    if(!username){
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    this.reservationService.getReservationsForOwner(username).subscribe({
      next: reservations => {
        this.reservations = reservations
          .filter(r => {
            const start = new Date(r.startDate);
            start.setHours(0, 0, 0, 0);
            return start >= today;
          })
          .filter(r => r.status == "created")
          .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
      }
    });
  };

  private reservationService = inject(ReservationService);

  reservations: Reservation[] = [];

  accept(reservation: Reservation){
    const accept = confirm("Are you sure you want to accept this reservation?");

    if(!accept){
      return;
    }

    this.reservationService.acceptReservation(reservation.id).subscribe({
      next: updatedReservation => {
        alert("Reservation accepted");
        this.reservations = this.reservations.filter(r => r.id != updatedReservation.id);
      }
    })
  }

  decline(reservation: Reservation){
    const decline = confirm("Are you sure you want to decline this reservation?");

    if(!decline){
      return;
    }

    const reason = prompt("Enter a reason for declining this reservation");

    if(!reason){
      return;
    }

    this.reservationService.declineReservation(reservation.id, reason).subscribe({
      next: updatedReservation => {
        alert("Reservation declined");
        this.reservations = this.reservations.filter(r => r.id != updatedReservation.id);
      }
    })
  }
}
