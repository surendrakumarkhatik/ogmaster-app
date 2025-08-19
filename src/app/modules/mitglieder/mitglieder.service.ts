import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MitgliederService {
  baseUrl = `${environment.apiUrl}/api/users/users`;
  baseUrl2 = `${environment.apiUrl}/api/contracts/contracts`;
  baseUrl3: string = environment.apiUrl;
  constructor(private _http: HttpClient) { }

  getMembers(params) {
    return this._http.get<any>(this.baseUrl, {params: params});
  }

  getMemberById(id: string) {
    return this._http.get<any>(`${this.baseUrl}/${id}`);
  }

  getMemberByTerm(term: string, role: string) {
    const data = {filter: term, role: role, contract: 'contract', isDeleted: 'false'};
    return this._http.get<any>(this.baseUrl, {params: data});
  }

  createMember(obj) {
    return this._http.post(this.baseUrl, obj);
  }

  createMembersInBulk(obj) {
    return this._http.post(`${this.baseUrl}/bulk`, obj);
  }

  updateMember(obj,id) {
    return this._http.put(`${this.baseUrl}/${id}`, obj);
  }

  updateMemberRef(obj) {
    return this._http.put(`${this.baseUrl}/ref/${obj._id}`, obj);
  }

  deleteMember(id) {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }

  getPictureUrl() {
    return `${this.baseUrl}/picture/`;
  }

  deletePicture(id: string) {
    return this._http.delete(`${this.baseUrl}/deletePicture/${id}`);
  }

  getSignaturePictureUrl() {
    return `${this.baseUrl}/contract/signature/picture/`;
  }

  changePassword(obj) {
    return this._http.put<any>(`${this.baseUrl}/${obj._id}/password/change`, obj);
  }

  changeStatus(obj) {
    return this._http.put<any>(`${this.baseUrl}/${obj._id}/status/change`, obj);
  }

  changePlayerStatus(obj) {
    return this._http.put(`${this.baseUrl}/${obj._id}/playerStatus/change/`, obj);
  }

  getContractedMember(token: string) {
    return this._http.get<any>(`${this.baseUrl}/contract/${token}`);
  }

  generateMemberContract(id: string) {
    return this._http.get<any>(`${this.baseUrl}/contract/pdf/${id}`, { responseType: 'blob' as 'json' });
  }

  sendMemberContractFormEmail(obj) {
    return this._http.post(`${this.baseUrl}/emails/contractForm/send`, obj);
  }

  createContractsInBulk(obj) {
    return this._http.post(`${this.baseUrl2}/bulk`, obj);
    //return this._http.get<any>(this.baseUrl2, {params: params});
  }

  getContractById(id: string) {
    return this._http.get<any>(`${this.baseUrl2}/${id}`);
  }

  getContracts(params) {
    return this._http.get<any>(this.baseUrl2, {params: params});
  }

  getContractsByTerm(term,role) {
    const data = {filter: term, role: role, contract: 'contract', isDeleted: 'false'};

    return this._http.get<any>(this.baseUrl2, {params: data});
  }

  createContract(obj) {
    return this._http.post<any>(this.baseUrl2, obj);
  }

  updateContract(obj,id) {
    return this._http.put<any>(`${this.baseUrl2}/${id}`, obj);
  }

  deleteContract(id: string) {
    return this._http.delete<any>(`${this.baseUrl2}/${id}`);
  }
  sendContractFormEmail(obj) {
    return this._http.post(`${this.baseUrl2}/emails/contractForm/send`, obj);
  }
  getContracted(token: string) {
    return this._http.get<any>(`${this.baseUrl2}/contract/${token}`);
  }
  getContractSignaturePictureUrl() {
    return `${this.baseUrl2}/contract/signature/picture/`;
  }

  generateMemberContractPdf(id: string) {
    return this._http.get<any>(`${this.baseUrl2}/contract/pdf/${id}`, { responseType: 'blob' as 'json' });
  }

  importMemberData(){
    return this.baseUrl3 + '/api/import/members';
  }

}
