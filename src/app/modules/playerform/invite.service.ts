import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';


@Injectable()
export class InvitesService {
  baseUrl: string = environment.apiUrl;
  modalInstance: any;
  constructor(private http: HttpClient) { }

  generateRefLink() {
    return this.http.get<any>(this.baseUrl + '/api/users/referral-link/');
  }

  getMembers(token: string) {
    return this.http.get<any>(this.baseUrl + '/api/users/referral/' + token);
  }

  getInvitation(token: string, team?: string) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations/ref/' + token + '/' + team);
  }

  getInvitationsForTrainers(params) {
    return this.http.get<any>(this.baseUrl + '/api/events/invitations/ref/createOrSearch', {params: params});
  }

  getInvitationMasterdata(event: string, team: string) {
    return this.http.get<any>(this.baseUrl + '/api/events/masterdata/ref/' + event + '/' + team);
  }

  getProfileData(token: string) {
    return this.http.get<any>(this.baseUrl + '/api/events/profile/ref/' + token);
  }

  updateProfileData(obj) {
    return this.http.put(this.baseUrl + '/api/events/profile/ref/' + obj.id, obj);
  }

  createMember(obj) {
    return this.http.post(this.baseUrl + '/api/users/users', obj);
  }

  createInvitation(obj) {
    return this.http.post(this.baseUrl + '/api/events/invitations/ref', obj);
  }

  updateInvitation(obj, team?: string) {
    return this.http.put(this.baseUrl + '/api/events/invitations/ref/' + obj._id + '/' + team, obj);
  }
  updateInvitationFamily(obj, team?: string) {
    return this.http.put(this.baseUrl + '/api/events/invitations/refParents/' + obj._id + '/' + team, obj);
  }

  updateInvitationsByTrainers(obj) {
    return this.http.put<any>(this.baseUrl + '/api/events/invitations/ref-trainer/' + obj._id, obj);
  }

  getApplication(token: string) {
    return this.http.get<any>(this.baseUrl + '/api/applications/ref/' + token);
  }

  createJobPosting(obj) {
    return this.http.post(this.baseUrl + '/api/applications/ref', obj);
  }

  getInvitationSignatureUrl() {
    return this.baseUrl + '/api/events/invitations/ref/signature/';
  }
  getInvitationSignatureParentUrl() {
    return this.baseUrl + '/api/events/invitations/refParent/signature/';
  }
}
