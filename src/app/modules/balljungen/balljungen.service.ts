import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Balljungen } from './balljungen.types';
@Injectable({
  providedIn: 'root'
})
export class BalljungenService {
  baseUrl = `${environment.apiUrl}/api/balljungen`;

  constructor(
    private _http: HttpClient
  ) { }

  
  createBalljungen(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  updateBalljungen(obj,id) {
    return this._http.put<Balljungen>(`${this.baseUrl}/${id}`, obj);
  }
  getBalljungens(params) {
    return this._http.get<Balljungen[]>(this.baseUrl, {params: params});
  }
  getBalljungen(params){
    return this._http.get<Balljungen>(this.baseUrl, {params: params});

  }
  getBalljungenById(id){
    return this._http.get<Balljungen>(`${this.baseUrl}/${id}`);

  }

  deleteBalljungen(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }

  sendEmail(obj, type, event) {
    return this._http.post(this.baseUrl + '/invitations/emails/send?type=' + type + '&event=' + event, obj);
  }

  importMember(){
    return this._http.put<any>(this.baseUrl +'/importmember','' );
  }

  getKaderbyToken(token: string) {
    return this._http.get<any>(`${this.baseUrl}/kader/${token}`);
  }

  generateBalljungenPdf(id: string) {
    return this._http.get<any>(`${this.baseUrl}/balljungen/pdf/${id}`, { responseType: 'blob' as 'json' });
  }

}
