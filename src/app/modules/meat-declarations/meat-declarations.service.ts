import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { MeatDeclarations } from './meat-declarations.tyoes';
@Injectable({
  providedIn: 'root'
})
export class MeatDeclarationsService {

  baseUrl = `${environment.apiUrl}/api/meatDeclarations`;
  constructor(
    private _http: HttpClient
  ) { }

  createMeatDeclarations(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  updateMeatDeclarations(obj,id) {
    return this._http.put<MeatDeclarations>(`${this.baseUrl}/${id}`, obj);
  }
  getMeatDeclarationss(params) {
    return this._http.get<MeatDeclarations[]>(this.baseUrl, {params: params});
  }
  getMeatDeclarations(params){
    return this._http.get<MeatDeclarations>(this.baseUrl, {params: params});

  }

  deleteMeatDeclarations(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }
}
