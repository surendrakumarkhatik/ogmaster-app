import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WartelisteService {
  baseUrl: string = environment.apiUrl;
  baseUrl3: string = environment.apiUrl;
  constructor(
    private http: HttpClient
  ) { }


  importWarteListData(){
    return this.baseUrl3 + '/api/import/waitinglist';
  }

  
  getWaitingMembers(params) {
    return this.http.get<any>(this.baseUrl + '/api/waitingMembers', {params: params});
  }

  getWaitingMembersCount(params) {
    return this.http.get<any>(this.baseUrl + '/api/waitingMembers/count', {params: params});
  }

  createWaitingMember(obj) {
    return this.http.post(this.baseUrl + '/api/waitingMembers', obj);
  }

  createMembers(ids) {
    return this.http.post(this.baseUrl + '/api/waitingMembers/bulk/create-members', ids);
  }

  getWaitingMemberById(id: string) {
    return this.http.get<any>(this.baseUrl + '/api/waitingMembers/' + id);
  }

    updateWaitingMember(obj,id) {
    return this.http.put(this.baseUrl + '/api/waitingMembers/' + id, obj);
  }

  deleteWaitingMember(id: string) {
    return this.http.delete(this.baseUrl + '/api/waitingMembers/' + id);
  }

  deleteBulkRecords (ids) {
    return this.http.post(this.baseUrl + '/api/waitingMembers/bulk/delete-record', ids);
  }

  sendEmail(obj) {
    return this.http.post(this.baseUrl + '/api/waitingMembers/emails/send', obj);
  }

  sendDecisionEmail(obj) {
    return this.http.post(this.baseUrl + '/api/waitingMembers/emails/decision/send', obj);
  }

  fetchToken(id: string){
    return this.http.get<any>(this.baseUrl + '/api/waitingMembers/token/' + id);
  }

  updateProbetrainingConfirmation(obj){
    return this.http.put(this.baseUrl + '/api/waitingMembers/probetrainingConfirmation/' + obj._id, obj);
  }

  deleteAllRejected( params ) {
    return this.http.delete(this.baseUrl + '/api/waitingMembers/removerejected', {params: params} );
  }

}


