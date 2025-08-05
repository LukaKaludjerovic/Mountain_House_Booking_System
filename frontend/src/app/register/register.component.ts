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
    localStorage.removeItem("username");
    localStorage.removeItem("type");
  }

  private userService = inject(UserService);
  private router = inject(Router);

  user: User = new User();
  errorMessage: string = "";

  register() {
    if(!this.validateFields()){
      return;
    }

    if(this.user.profilePhoto == "" && !confirm("You will be assigned a default profile photo. Are you sure?")){
      return;
    }
    
    this.userService.register(this.user).subscribe({
      next: () => {
        alert("Request has been successfully sent and is awaiting approval");
        this.router.navigate(["/login"]);
      },
      error: error => {
        if(error.status == 403){
          this.errorMessage = error.error.error;
        }
      }
    });
  };

  home(){
    this.router.navigate(["/"]);
  }

  getCardIcon(){
    if(!this.user.creditCard){
      return null;
    }

    const prefixes = {
      diners: [/^300/, /^301/, /^302/, /^303/, /^36/, /^38/],
      mastercard: [/^51/, /^52/, /^53/, /^54/, /^55/],
      visa: [/^4539/, /^4556/, /^4916/, /^4532/, /^4929/, /^4485/, /^4716/]
    };

    for(const pattern of prefixes.diners){
      if(pattern.test(this.user.creditCard)){
        return "diners.png";
      }
    }

    for(const pattern of prefixes.mastercard){
      if(pattern.test(this.user.creditCard)){
        return "mastercard.png";
      }
    }

    for(const pattern of prefixes.visa){
      if(pattern.test(this.user.creditCard)){
        return "visa.png";
      }
    }

    return null;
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
    ){
      this.errorMessage = "All fields must be filled in";
      return false;
    }
    if(!this.validatePassword()){
      return false;
    }
    if(!this.validateCreditCard()){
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

  private validateCreditCard(){
    const prefixes = {
      diners: [/^300/, /^301/, /^302/, /^303/, /^36/, /^38/],
      mastercard: [/^51/, /^52/, /^53/, /^54/, /^55/],
      visa: [/^4539/, /^4556/, /^4916/, /^4532/, /^4929/, /^4485/, /^4716/]
    };

    for(const pattern of prefixes.diners){
      if(pattern.test(this.user.creditCard)){
        if(this.user.creditCard.length != 15){
          this.errorMessage = "Diners card must have 15 digits";
          return false;
        }
        return true;
      }
    }

    for(const pattern of prefixes.mastercard){
      if(pattern.test(this.user.creditCard)){
        if(this.user.creditCard.length != 16){
          this.errorMessage = "Master card must have 16 digits";
          return false;
        }
        return true;
      }
    }

    for(const pattern of prefixes.visa){
      if(pattern.test(this.user.creditCard)){
        if(this.user.creditCard.length != 16){
          this.errorMessage = "Visa card must have 16 digits";
          return false;
        }
        return true;
      }
    }

    return false;
  }

  onFileSelected(event: any){
    const file: File = event.target.files[0];

    if (!file){
      return;
    }

    if(file.type != "image/jpeg" && file.type != "image/png"){
      this.errorMessage = "Profile picture must be in .jpg or .png format";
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
          this.errorMessage = "Profile picture must be between 100x100 and 300x300 pixels";
          return;
        }

        this.user.profilePhoto = e.target.result;
        this.errorMessage = "";
      };
    };

    reader.readAsDataURL(file);
  }
}
