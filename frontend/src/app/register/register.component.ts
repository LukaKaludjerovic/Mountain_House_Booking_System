import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { User } from '../models/User';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  user: User = new User();
  errorMessage: string = "";

  register() {
    if(!this.validateFields()){
      return;
    }
    console.log(this.user);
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
    return true;
  }
}
