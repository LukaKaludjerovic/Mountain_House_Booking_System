import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  ngOnInit(): void {
    if(localStorage.getItem("username") && localStorage.getItem("type")){
      this.router.navigate([localStorage.getItem("type")]);
      return;
    }

    localStorage.removeItem("username");
    localStorage.removeItem("type");
  }

  private router = inject(Router);

  login(){
    this.router.navigate(["/login"]);
  }

  register(){
    this.router.navigate(["/register"])
  }
}
