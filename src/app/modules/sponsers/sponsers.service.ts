import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class SponsersService {
  baseUrl: string = environment.apiUrl;
  constructor(
    private _http: HttpClient
  ) { }


  getSponsors(params) {
    return this._http.get<any>(this.baseUrl + '/api/sponsors',{params:params} );
  }

  getSponsorById(id: number) {
    return this._http.get<any>(this.baseUrl + '/api/sponsors/' + id);
  }

  createSponsor(obj) {
    return this._http.post(this.baseUrl + '/api/sponsors', obj);
  }

  updateSponsor(obj,id) {
    return this._http.put(this.baseUrl + '/api/sponsors/' + id, obj);
  }

  deleteSponsor(id) {
    return this._http.delete(this.baseUrl + '/api/sponsors/' + id);
  }

  generateInvoiceReceipt(id: number) {
    return this._http.get<any>(`${this.baseUrl}/api/sponsors/${id}/receipt`, { responseType: 'blob' as 'json' });
  }

  sendSponsorInvoiceEmail(obj) {
    return this._http.post(`${this.baseUrl}/api/sponsors/emails/invoice/send`, obj);
  }

  getPictureUrl() {
    return `${this.baseUrl}/api/sponsors/picture/`;
  }

  getSponsorsImportUrl() {
    return this.baseUrl + '/api/import/sponsors';
  }

  deleteImport(type) {
    return this._http.delete(this.baseUrl + '/api/import/' + type);
  }
}
