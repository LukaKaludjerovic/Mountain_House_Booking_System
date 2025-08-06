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

  changePassword(username: string, oldPassword: string, newPassword: string){
    const data = {
      username: username, 
      oldPassword: oldPassword, 
      newPassword: newPassword
    };

    return this.http.put<User>(`${this.baseUrl}/change-password`, data);
  }

  getUser(username: string){
    return this.http.get<User>(`${this.baseUrl}/get-user/${username}`);
  }

  updateUser(user: User){
    return this.http.put<User>(`${this.baseUrl}/update`, user);
  }

  getRequests(){
    return this.http.get<User[]>(`${this.baseUrl}/requests`);
  }

  getUsers(){
    return this.http.get<User[]>(`${this.baseUrl}`);
  }

  getNumberOfUsers(){
    return this.http.get<any>(`${this.baseUrl}/number`);
  }
}
