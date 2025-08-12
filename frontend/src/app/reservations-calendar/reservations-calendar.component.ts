import { Component, inject, OnInit } from '@angular/core';
import { ReservationService } from '../services/reservation.service';
import { FullCalendarModule } from '@fullcalendar/angular'
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import { Reservation } from "../models/Reservation";

@Component({
  selector: 'app-reservations-calendar',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './reservations-calendar.component.html',
  styleUrl: './reservations-calendar.component.css'
})
export class ReservationsCalendarComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    if(!username){
      return;
    }

    this.reservationService.getReservationsForOwner(username).subscribe({
      next: reservations => {
        this.reservations = reservations;

        this.calendarOptions = {
          initialView: 'dayGridMonth',
          plugins: [dayGridPlugin],
          events: this.reservations.map(r => ({
            title: `${r.house.name}`,
            start: r.startDate,
            end: r.endDate,
            allDay: true,
            color: r.status == "created" ? "gold" : "mediumseagreen",
            extendedProps: {
              status: r.status,
              id: r.id
            }
          })),
          eventClick: this.handleEventClick.bind(this)
        }
      }
    });
  }

  private reservationService = inject(ReservationService);

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin]
  }

  reservations: Reservation[] = [];

  handleEventClick(clickInfo: any){
    const event = clickInfo.event;
    const status = event.extendedProps.status;
    const id = event.extendedProps.id;

    console.log(event.extendedProps);

    if(status == "created"){
      const accept = confirm("Do you want to accept this reservation?");

      if(accept){
        this.reservationService.acceptReservation(id).subscribe({
          next: updatedReservation => {
            alert("Reservation accepted!");
            event.setProp("color", "mediumseagreen");
            event.setExtendedProp("status", "accepted");
          }
        });
      }
      else{
        const decline = confirm("Do you want to decline this reservation?");
        
        if(decline){
          const reason = prompt("Enter a reason for declining this reservation");

          if(!reason){
            return;
          }

          this.reservationService.declineReservation(id, reason).subscribe({
            next: updatedReservation => {
              alert("Reservation declined!");
              event.remove();
            }
          });
        }
      }
    }
    else{
      alert("Reservation has already been accepted.");
    }
  }
}
