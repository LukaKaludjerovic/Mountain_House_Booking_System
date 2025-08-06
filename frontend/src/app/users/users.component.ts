import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/User';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit{
  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: users => {
        this.users = users;
      }
    })
  }

  private userService = inject(UserService);

  users: User[] = [];

  toggleState(user: User){
    if(user.state == "active"){
      user.state = "deactivated";
    }
    else{
      user.state = "active";
    }

    this.userService.updateUser(user).subscribe({
      next: updatedUser => {
        const index = this.users.findIndex(u => u.username == updatedUser.username);

        if(index != -1){
          this.users[index] = updatedUser;
        }
      }
    })
  }

  update(user: User){
    this.userService.updateUser(user).subscribe({
      next: updatedUser => {
        const index = this.users.findIndex(u => u.username == updatedUser.username);

        if(index != -1){
          this.users[index] = updatedUser;
        }
      }
    })
  }
}
