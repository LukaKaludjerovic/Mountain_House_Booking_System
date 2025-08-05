import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { User } from '../models/User';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-admin',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login-admin.component.html',
  styleUrl: './login-admin.component.css'
})
export class LoginAdminComponent implements OnInit{
  ngOnInit(): void {
    localStorage.removeItem("username");
    localStorage.removeItem("type");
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
        if(user.type != "admin"){
          this.errorMessage = "Wrong username or password";
          return;
        }

        localStorage.setItem("username", user.username);
        localStorage.setItem("type", user.type);
        this.router.navigate([user.type]);
      },
      error: error => {
        if(error.status == 401){
          this.errorMessage = error.error.error;
        }
      }
    })
  }

  home(){
    this.router.navigate(["/"]);
  };

  changePassword(){
    this.router.navigate(["/change-password"]);
  };
}
