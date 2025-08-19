import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class DataextractService {
  baseUrl: string = environment.apiUrl;
  constructor(private http: HttpClient) { }

  getMagazineMembersData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/magazine/members', { responseType: 'blob' as 'json' });
  }

  getInvitationsMembersData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/invitations/members', { responseType: 'blob' as 'json' });
  }

  getTeamPlayersData(id) {
    return this.http.get<any>(this.baseUrl + '/api/exports/team/' + id + '/players', { responseType: 'blob' as 'json' });
  }

  getAllMembersData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/members', { responseType: 'blob' as 'json' });
  }

  getAllMembers2Data() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/members2', { responseType: 'blob' as 'json' });
  }
  
  getAllMembers3Data() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/members3', { responseType: 'blob' as 'json' });
  }

  getAllMembers5Data() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/members5', { responseType: 'blob' as 'json' });
  }

  getAllStaffData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/staff', { responseType: 'blob' as 'json' });
  }

  getAllEventsData(page) {
    return this.http.get<any>(this.baseUrl + `/api/exports/all/events/?event=${page.event ? page.event : page}&paid=${page.paid}&registered=${page.registered}`, { responseType: 'blob' as 'json' });
  }

  getAllMembers4Data(page) {
    return this.http.get<any>(this.baseUrl + `/api/exports/all/members4/?category=${page.category}&key=${page.key}&sort=${page.sort}`, { responseType: 'blob' as 'json' });
  }
  getAllRSFreundeData(page) {
    return this.http.get<any>(this.baseUrl + `/api/exports/all/rsfreunde`, { responseType: 'blob' as 'json' });
  }

  getAllJuniorsData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/juniors', { responseType: 'blob' as 'json' });
  }

  getAllMembershipsData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/membershipsfees', { responseType: 'blob' as 'json' });
  }

  getAllInvoicesData(params) {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/invoices', { responseType: 'blob' as 'json' , params : params});
  }

  getAllContractsData(params) {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/contracts', { responseType: 'blob' as 'json' , params : params});
  }

  getAllSponsorsData(params) {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/sponsors', { responseType: 'blob' as 'json' , params : params});
  }

  getAllWaitingListData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/waitingMembers', { responseType: 'blob' as 'json' });
  }

  getAllReservationBusData() {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/reservationBus', { responseType: 'blob' as 'json' });
  }
  getAllKaderBuildungData(params) {
    return this.http.get<any>(this.baseUrl + '/api/exports/all/kaderbuildung', { responseType: 'blob' as 'json' , params : params});
  }
}
