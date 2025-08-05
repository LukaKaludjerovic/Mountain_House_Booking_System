import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/User';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:4000/users";

  constructor() { }

  login(username: string, password: string){
    const data = {
      username: username,
      password: password
    };

    return this.http.post<User>(`${this.baseUrl}/login`, data);
  }

  register(user: User){
    user.state = "pending";

    return this.http.post<User>(`${this.baseUrl}/register`, user);
  }
}
