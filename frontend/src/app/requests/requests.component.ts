import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/User';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [],
  templateUrl: './requests.component.html',
  styleUrl: './requests.component.css'
})
export class RequestsComponent implements OnInit{
  ngOnInit(): void {
    this.userService.getRequests().subscribe({
      next: requests => {
        this.requests = requests;
      }
    })
  };

  private userService = inject(UserService);

  requests: User[] = [];

  reject(request: User){
    request.state = "rejected";

    this.userService.updateUser(request).subscribe({
      next: updatedUser => {
        this.requests = this.requests.filter(r => r.username != updatedUser.username);
      }
    });
  };

  accept(request: User){
    request.state = "active";

    this.userService.updateUser(request).subscribe({
      next: updatedUser => {
        this.requests = this.requests.filter(r => r.username != updatedUser.username);
      }
    });
  }
}
