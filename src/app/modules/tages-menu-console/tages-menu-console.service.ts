import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { TagesMenu } from '../tages-menu/tages-menu.types';


@Injectable({
  providedIn: 'root'
})
export class TagesMenuConsoleService {
  baseUrl = `${environment.apiUrl}/api/tagesmenu`;
  constructor(
    private _http: HttpClient
  ) { }

  createTagesMenu(obj) {
    return this._http.post(this.baseUrl, obj);
  }
  updateTagesMenu(obj,id) {
    return this._http.put<TagesMenu>(`${this.baseUrl}/${id}`, obj);
  }
  getTagesmenus(params) {
    return this._http.get<TagesMenu[]>(this.baseUrl, {params: params});
  }
  getTagesMenu(params){
    return this._http.get<TagesMenu>(this.baseUrl, {params: params});

  }

  deleteTagesMenu(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }
}
