import { Component, inject, OnInit } from '@angular/core';
import { User } from '../models/User';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{
  ngOnInit(): void {
    localStorage.removeItem("username");
  }

  private userService = inject(UserService);
  private router = inject(Router);

  user: User = new User();
  errorMessage: string = "";

  login() {
    if (this.user.username == "" || this.user.password == ""){
      this.errorMessage = "Username and password are required";
      return;
    }
    
    this.userService.login(this.user.username, this.user.password).subscribe({
      next: user => {
        if(user.type == "admin"){
          this.errorMessage = "Wrong username or password";
          return;
        }

        localStorage.setItem("username", user.username);
        this.router.navigate([user.type]);
      },
      error: error => {
        if(error.status == 401){
          this.errorMessage = error.error.error;
        }
      }
    })
  }
}
