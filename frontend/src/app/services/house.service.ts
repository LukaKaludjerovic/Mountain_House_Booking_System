import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { House } from '../models/House';

@Injectable({
  providedIn: 'root'
})
export class HouseService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:4000/houses";

  constructor() { }

  getHousesByUsername(username: string){
    return this.http.get<House[]>(`${this.baseUrl}/getHouses/${username}`);
  };

  deleteHouse(id: string){
    return this.http.delete<object>(`${this.baseUrl}/delete/${id}`);
  };

  updateHouse(house: House){
    return this.http.put<House>(`${this.baseUrl}/update`, house);
  };

  addHouse(house: House){
    return this.http.post<House>(`${this.baseUrl}/addHouse`, house);
  }

  getHouse(id: string){
    return this.http.get<House>(`${this.baseUrl}/getHouse/${id}`);
  }

  getHouses(){
    return this.http.get<House[]>(`${this.baseUrl}/getHouses`);
  }

  getNumberOfHouses(){
    return this.http.get<number>(`${this.baseUrl}/number`);
  }
}
