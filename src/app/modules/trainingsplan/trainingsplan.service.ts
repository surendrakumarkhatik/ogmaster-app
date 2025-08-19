import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { WardobeAndSpaceList } from '../wardrobe-and-space-layout/wardrobe-and-space-layout.types';
@Injectable({
  providedIn: 'root'
})

export class TrainingsplanService {
  baseUrl = `${environment.apiUrl}/api/trainingsplan`;
  baseUrl2 = `${environment.apiUrl}/api/trainingsplan/absence`;

  constructor(private _http: HttpClient) { }

  createTrainingsplan(obj) {
    return this._http.post(this.baseUrl, obj);
  }

  createAbsenceTrainingsplan(obj) {
    return this._http.post(this.baseUrl2, obj);
  }

  getTrainingsplan(params){
    return this._http.get<WardobeAndSpaceList>(this.baseUrl, {params: params});
  }

  updateTrainingsPlan(obj,id) {
    return this._http.put(`${this.baseUrl}/${id}`, obj);
  }

  updateAbsenceTrainingsPlan(obj,id) {
    return this._http.put(`${this.baseUrl2}/${id}`, obj);
  }


}
