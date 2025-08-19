import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Benutzer } from './benutzer.types';

@Injectable({
  providedIn: 'root'
})
export class BenutzerService {

  baseUrl = `${environment.apiUrl}/api/benutzer/users`;

  baseUrl3: string = environment.apiUrl;
  constructor(
    private _http: HttpClient
  ) { }

  createBenuzter(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  
  getBenuzters(params) {
    return this._http.get<Benutzer[]>(this.baseUrl, {params: params});
  }

  getBenuzterById(id: string) {
    return this._http.get<any>(`${this.baseUrl}/${id}`);
  }

  updateBenuzter(obj,id) {
    return this._http.put(`${this.baseUrl}/${id}`, obj);
  }

  deleteBenuzter(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }

  changePassword(obj) {
    return this._http.put<any>(`${this.baseUrl}/${obj._id}/password/change`, obj);
  }
}
