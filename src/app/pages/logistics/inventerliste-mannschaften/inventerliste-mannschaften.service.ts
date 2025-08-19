import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { InventerListe } from './inventerliste-mannschaften.types';

@Injectable({
  providedIn: 'root'
})
export class InventerlisteMannschaftenService {

  baseUrl = `${environment.apiUrl}/api/inventerListe`;
  constructor(
    private _http: HttpClient
  ) { }

  createInventerListe(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  updateInventerListe(obj,id) {
    return this._http.put<InventerListe>(`${this.baseUrl}/${id}`, obj);
  }
  getInventerListes(params) {
    return this._http.get<InventerListe[]>(this.baseUrl, {params: params});
  }
  getInventerListe(params){
    return this._http.get<InventerListe>(this.baseUrl, {params: params});

  }

  deleteInventerListe(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }

  getInventerListSignaturePictureUrl() {
    return `${this.baseUrl}/signature/picture/`;
  }
}
