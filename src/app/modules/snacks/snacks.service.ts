import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Snacks } from './snacks.types';
@Injectable({
  providedIn: 'root'
})
export class SnacksService {
  baseUrl = `${environment.apiUrl}/api/snacks`;
  constructor(
    private _http: HttpClient
  ) { }

  createSnacks(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  updateSnacks(obj,id) {
    return this._http.put<Snacks>(`${this.baseUrl}/${id}`, obj);
  }
  getSnackss(params) {
    return this._http.get<Snacks[]>(this.baseUrl, {params: params});
  }
  getSnacks(params){
    return this._http.get<Snacks>(this.baseUrl, {params: params});
  }

  deleteSnacks(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }
}
