import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { KaderBildung } from './kaderbildung.types';
@Injectable({
  providedIn: 'root'
})
export class KaderbildungService {

  baseUrl = `${environment.apiUrl}/api/kaderbildung`;
  constructor(
    private _http: HttpClient
  ) { }

  createKaderBildung(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  updateKaderBildung(obj,id) {
    return this._http.put<KaderBildung>(`${this.baseUrl}/${id}`, obj);
  }
  getKaderBildungs(params) {
    return this._http.get<KaderBildung[]>(this.baseUrl, {params: params});
  }
  getKaderBildung(params){
    return this._http.get<KaderBildung>(this.baseUrl, {params: params});

  }
  getKaderBildungById(id){
    return this._http.get<KaderBildung>(`${this.baseUrl}/${id}`);

  }

  deleteKaderBildung(id) {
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
}
