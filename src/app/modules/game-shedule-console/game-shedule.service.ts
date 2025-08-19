import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { GameSchedules } from './game-shedule-console.types';

@Injectable({
  providedIn: 'root'
})
export class GameSheduleService {
  baseUrl = `${environment.apiUrl}/api/gameschedule`;

  constructor(
    private _http: HttpClient
  ) { }

  getGameSchedule(params) {
    return this._http.get<GameSchedules>(`${this.baseUrl}/`,{params: params} );
  }
  getIcsGameSchedules() {
    return this._http.get<any>(`${this.baseUrl}/schedules`, );
  }

  createGameSchedules(obj) {
    return this._http.post(this.baseUrl, obj);
  }

  updateGameSchedules(obj,id) {
    return this._http.put(`${this.baseUrl}/${id}`, obj);
  }
}
