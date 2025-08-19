import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { UserBasic, UserBasicData, UsersBasicData } from '../models/user-basic.model';

@Injectable({
  providedIn: 'root'
})
export class UserBasicService {
  sidebar: boolean = true;
  private baseURL = `${environment.apiUrl}/api/users`;

  constructor(private _httpClient: HttpClient) { }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------


  /**
   * Gets all user
   */
  fetchAll(params: any): Observable<UsersBasicData> {
    return this._httpClient.get<UsersBasicData>(`${this.baseURL}/`, { params: params });
  }

  /**
   * Gets users
   */
  getUser(params: any): Observable<UsersBasicData[]> {
    return this._httpClient.get<UsersBasicData[]>(`${this.baseURL}/`, { params: params });
  }

  /**
   * Get user
   */
  fetch(id: string): Observable<UserBasicData> {
    return this._httpClient.get<UserBasicData>(`${this.baseURL}/${id}`);
  }


  /**
   * Create user
   */
  create(data: UserBasic) {
    return this._httpClient.post<UserBasic[]>(`${this.baseURL}/`, data);
  }

  /**
   * Delete user
   */
  delete(id: string) {
    return this._httpClient.delete<UserBasic[]>(`${this.baseURL}/${id}`);
  }

  /**
   * Update user
   */
  update(id: string, userData: UserBasic) {
    return this._httpClient.put<UserBasic[]>(`${this.baseURL}/${id}`, userData);
  }

 
  /**
   * Update admin data
   */
  updateAdmin(id: string, adminData: any) {
    return this._httpClient.put<any[]>(`${this.baseURL}/admin/${id}`, adminData);
  }

  /**
   * Store the user
   * @param user
   */

  setUserData(user: any) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  /**
   *
   * @returns Object
   */
  getUserData(): { user: any, role: string ,roles:string[]} {
    let user: any = localStorage.getItem('currentUser');
    if (user) {
      user = JSON.parse(user);
      return {
        user: user,
        role: user.role,
        roles: user.roles,
      };
    } else {
      return { user: '', role: '' ,roles: [] };
    };
  }

  /**
   * Remove current user
   */
  clearUserData() {
    localStorage.removeItem('currentUser');
  }
}
export { UsersBasicData };

