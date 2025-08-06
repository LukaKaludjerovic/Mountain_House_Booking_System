import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/User';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [FormsModule, CommonModule],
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
  };

  onFileSelected(event: any, user: User){
    const file: File = event.target.files[0];

    if(!file){
      return;
    }

    if(file.type != "image/jpeg" && file.type != "image/png"){
      alert("Profile picture must be in .jpg or .png format");
      return;
    }

    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e: any) => {
      img.src = e.target.result;

      img.onload = () => {
        const width = img.width;
        const height = img.height;

        if(width < 100 || width > 300 || height < 100 || height > 300){
          alert("Profile picture must be between 100x100 and 300x300 pixels");
          return;
        }

        user.profilePhoto = e.target.result;
      };
    };

    reader.readAsDataURL(file);
  }
}
