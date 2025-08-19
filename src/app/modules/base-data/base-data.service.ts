import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class BaseDataService {

  
  baseUrl = `${environment.apiUrl}/api/basedata`;
  baseUrl3: string = environment.apiUrl;
  constructor(
    private _http: HttpClient
  ) { }

  getBasedatas(params) {
    return this._http.get<any>(this.baseUrl, {params: params});
  }

  getBasedataById(id: string) {
    return this._http.get<any>(`${this.baseUrl}/${id}`);
  }

  createBasedata(obj) {
    return this._http.post(this.baseUrl, obj);
  }

  updateBasedata(obj,id) {
    return this._http.put(`${this.baseUrl}/${id}`, obj);
  }


  deleteBasedata(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }

  
  generateBaseDataPdf(id: string) {
    return this._http.get<any>(`${this.baseUrl}/basedata/pdf/${id}`, { responseType: 'blob' as 'json' });
  }

  getBaseDataByTerm(term: string){
    const data = {filter: term,  isDeleted: 'false'};
    return this._http.get<any>(this.baseUrl, {params: data});
  }
  getBaseDataByTermPublic(term: string){
    const data = {filter: term,  isDeleted: 'false'};
    return this._http.get<any>(`${this.baseUrl}/public/data`, {params: data});
  }



}
