import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit{
  ngOnInit(): void {
    const username = localStorage.getItem("username");
    const type = localStorage.getItem("type");

    if(!username || !type || type != "admin"){
      this.router.navigate(["/login"]);
    }
  }

  private router = inject(Router);
}
