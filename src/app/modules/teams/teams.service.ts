

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class TeamsService {
  baseUrl = `${environment.apiUrl}/api/teams`;
  modalInstance: any;
  constructor(private http: HttpClient) { }

  getTeams(params) {
    return this.http.get<any>(this.baseUrl, {params: params});
  }

  getTeamsByNames(params) {
    return this.http.get<any>(`${this.baseUrl}/fetch/byNames`, {params: params});
  }

  getAllTeams(params) {
    return this.http.get<any>(`${this.baseUrl}/all/fetch`, {params: params});
  }

  getTeamById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  createTeam(obj) {
    return this.http.post(this.baseUrl, obj);
  }

  updateTeam(obj,id) {
    return this.http.put(`${this.baseUrl}/${id}`, obj);
  }

  deleteTeam(id) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  getPictureUrl() {
    return `${this.baseUrl}/picture/`;
  }

  deletePicture(id: string) {
    return this.http.delete(`${this.baseUrl}/deletePicture/${id}`);
  }

  getTeamsByTerm(term: string) {
    return this.http.get<any>(`${this.baseUrl}?filter=${term}`);
  }

  getTeamRefs() {
    return this.http.get<any>(`${this.baseUrl}/ref/team-update`);
  }

  getTeamRef(id: string) {
    return this.http.get<any>(`${this.baseUrl}/ref/team-update/${id}`);
  }

  updateTeamRef(obj) {
    return this.http.put(`${this.baseUrl}/ref/team-update/${obj._id}`, obj);
  }

  getTeamForTrainers(params) {
    return this.http.get<any>(`${this.baseUrl}/for/trainers`,{params:params});
  }
}
