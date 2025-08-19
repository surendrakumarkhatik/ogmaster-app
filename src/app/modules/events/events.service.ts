import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class EventsService {
  baseUrl: string = environment.apiUrl;
  baseUrl2: string = `${environment.apiUrl}/api/events/masterdata`
  baseUrl3: string = `${environment.apiUrl}/api/events/eventslist`
  modalInstance: any;
  constructor(private http: HttpClient) { }

  getInvitations(params) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations', {params: params});
  }

  getAccompanyingPerson(params) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations/accompanying-person', {params: params});
  }


  getInvitationById(id: number) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations/' + id);
  }

  getInvitationByTerm(term: string, role: string) {
    const data = {filter: term, event: role, contract: 'contract', isDeleted: 'false'};
    return this.http.get<any>(this.baseUrl + '/api/events/invitations', {params: data});
  }

  importInvites(arr, event) {
    return this.http.post(this.baseUrl + '/api/import/invitations/import-without-excel/' + event, arr);
  }

  createInvitation(obj) {
    return this.http.post(this.baseUrl + '/api/events/invitations', obj);
  }

  updateInvitation(obj,id) {
    return this.http.put(this.baseUrl + '/api/events/invitations/' + id, obj);
  }
  updateInvitationForTrainers(obj,id) {
    return this.http.put(this.baseUrl + '/api/events/invitations/fortrainers/' + id, obj);
  }

  deleteInvitation(id) {
    return this.http.delete(this.baseUrl + '/api/events/invitations/' + id);
  }

  sendEmail(obj, type, event) {
    return this.http.post(this.baseUrl + '/api/events/invitations/emails/send?type=' + type + '&event=' + event, obj);
  }

  multipleDelete(obj) {
    return this.http.post(this.baseUrl + '/api/events/invitations/multipledele', obj);
  }

  sendProfileEmail(obj) {
    return this.http.post(this.baseUrl + '/api/events/profile/emails/send', obj);
  }

  getMasterdata(params) {
    return this.http.get<any>(this.baseUrl2, {params: params});
  }

  getMasterdataPublic(params) {
    return this.http.get<any>(this.baseUrl2+'/public', {params: params});
  }

  getMasterdataById(id: string) {
    return this.http.get<any>(`${this.baseUrl2}/${id}`);
  }

  createMasterdata(obj) {
    return this.http.post(this.baseUrl2, obj);
  }

  updateMasterdata(obj,id) {
    return this.http.put(`${this.baseUrl2}/${id}`, obj)
  }

  deleteMasterdata(id: string) {
    return this.http.delete(`${this.baseUrl2}/${id}`);
  }

  // Event List
  getEventsList(params) {
    return this.http.get<any>(this.baseUrl3, {params: params});
  }

  getEventListById(id: string) {
    return this.http.get<any>(`${this.baseUrl3}/${id}`);
  }

  createEventList(obj) {
    return this.http.post(this.baseUrl3, obj);
  }

  updateEventList(obj,id) {
    return this.http.put(`${this.baseUrl3}/${id}`, obj)
  }

  deleteEventList(id: string) {
    return this.http.delete(`${this.baseUrl3}/${id}`);
  }

  getInvitationsForTrainers(params) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations/fortrainers', {params: params});
  }

  
  deleteAccompanyingPerson(id) {
    return this.http.delete(this.baseUrl + '/api/events/invitations/accompanying-person/' + id);
  }

  updateAccompanyingPerson(obj,id) {
    return this.http.put(this.baseUrl + '/api/events/invitations/accompanying-person/' + id, obj);
  }

  getAccompanyingPersoById(id: number) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations/accompanying-person/' + id);
  }

}
