import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { User } from '../models/User';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  ngOnInit(): void {
    const username = localStorage.getItem("username") ?? "";

    this.userService.getUser(username).subscribe({
      next: user => {
        this.user = user;
      }
    });
  }

  private userService = inject(UserService);

  user: User = new User();
  errorMessage: string = "";

  update(){
    if(!this.validateFields()){
      return;
    }

    this.userService.updateUser(this.user).subscribe({
      next: editedUser => {
        alert("Profile successfully updated");
        Object.assign(this.user, editedUser);
      },
      error: error => {
        if(error.status == 404){
          this.errorMessage = error.error.error;
        }
      }
    });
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
    if(this.user.firstName == "" 
      || this.user.lastName == ""
      || this.user.address == ""
      || this.user.email == ""
      || this.user.phone == ""
    ){
      this.errorMessage = "All fields must be filled in";
      return false;
    }
    if(!this.validateCreditCard()){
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

  triggerFileUpload(){
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any){
    const file: File = event.target.files[0];

    if(!file){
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
