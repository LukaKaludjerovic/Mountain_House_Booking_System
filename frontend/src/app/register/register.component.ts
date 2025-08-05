import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { User } from '../models/User';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit{
  ngOnInit(): void {
    localStorage.removeItem("user");
  }

  private userService = inject(UserService);
  private router = inject(Router);

  user: User = new User();
  errorMessage: string = "";

  register() {
    if(!this.validateFields()){
      return;
    }
    
    this.userService.register(this.user).subscribe({
      next: () => {
        alert("Request has been successfully sent and is awaiting approval");
        this.router.navigate(["login"]);
      },
      error: error => {
        if(error.status == 403){
          this.errorMessage = error.error.error;
        }
      }
    });
  }

  private validateFields() {
    if(this.user.username == "" 
      || this.user.password == "" 
      || this.user.firstName == "" 
      || this.user.lastName == ""
      || this.user.gender == ""
      || this.user.type == ""
      || this.user.address == ""
      || this.user.phone == ""
      || this.user.email == ""
      || this.user.creditCard == ""
    ){
      this.errorMessage = "All fields must be filled in";
      return false;
    }
    if(!this.validatePassword()){
      return false;
    }
    return true;
  }

  private validatePassword(){
    if(this.user.password.length < 6 || this.user.password.length > 10){
      this.errorMessage = "Password must be between 6 and 10 characters long";
      return false;
    }
    if(!/^[A-Za-z]/.test(this.user.password)){
      this.errorMessage = "Password must start with a letter";
      return false;
    }
    if(!/[A-Z]/.test(this.user.password)){
      this.errorMessage = "Password must contain at least one uppercase letter";
      return false;
    }
    const lowercases = this.user.password.match(/[a-z]/g);
    if(!lowercases || lowercases.length < 3){
      this.errorMessage = "Password must contain at least three lowercase letters";
      return false;
    }
    if(!/\d/.test(this.user.password)){
      this.errorMessage = "Password must contain at least one digit";
      return false;
    }
    if(!/[!@#$%^&*(),.?":{}|<>_\-\\[\]=+;/`~]/.test(this.user.password)){
      this.errorMessage = "Password must contain at least one special character";
      return false;
    }
    return true;
  }
}
