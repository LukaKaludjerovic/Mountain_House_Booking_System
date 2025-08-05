import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent {
  private userService = inject(UserService);
  private router = inject(Router);

  username: string = "";
  oldPassword: string = "";
  newPassword1: string = "";
  newPassword2: string = "";
  errorMessage: string = "";

  changePassword(){
    if(this.username == "" 
      || this.oldPassword == "" 
      || this.newPassword1 == "" 
      || this.newPassword2 == ""){
      this.errorMessage = "All fields must be filled in";
      return;
    }

    if(this.newPassword1 != this.newPassword2){
      this.errorMessage = "New passwords do not match";
      return;
    }

    if(this.oldPassword == this.newPassword1){
      this.errorMessage = "New password cannot be same as old one";
      return;
    }

    if(!this.validatePassword()){
      return;
    }

    this.userService.changePassword(this.username, this.oldPassword, this.newPassword1).subscribe({
      next: () => {
        alert("Password successfully changed");
        this.router.navigate(["/login"]);
        return;
      },
      error: error => {
        if(error.status == 401){
          this.errorMessage = error.error.error;
        }
      }
    });
  }

  home(){
    this.router.navigate(["/"]);
  }

  private validatePassword(){
    if(this.newPassword1.length < 6 || this.newPassword1.length > 10){
      this.errorMessage = "New password must be between 6 and 10 characters long";
      return false;
    }
    if(!/^[A-Za-z]/.test(this.newPassword1)){
      this.errorMessage = "New password must start with a letter";
      return false;
    }
    if(!/[A-Z]/.test(this.newPassword1)){
      this.errorMessage = "New password must contain at least one uppercase letter";
      return false;
    }
    const lowercases = this.newPassword1.match(/[a-z]/g);
    if(!lowercases || lowercases.length < 3){
      this.errorMessage = "New password must contain at least three lowercase letters";
      return false;
    }
    if(!/\d/.test(this.newPassword1)){
      this.errorMessage = "New password must contain at least one digit";
      return false;
    }
    if(!/[!@#$%^&*(),.?":{}|<>_\-\\[\]=+;/`~]/.test(this.newPassword1)){
      this.errorMessage = "New password must contain at least one special character";
      return false;
    }
    return true;
  }
}
