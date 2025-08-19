import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { KeyAgreement } from './key-agreements.types';

@Injectable({
    providedIn: 'root'
})
export class KeyAgreementService {
    private baseURL = `${environment.apiUrl}/api/key-agreement`;

    constructor(
        private _httpClient: HttpClient
    ) { }



    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------



    /**
     * Create KeyAgreement
     */
    createKeyAgreement(keyAgreement: KeyAgreement) {
        return this._httpClient.post<KeyAgreement>(`${this.baseURL}`, keyAgreement);
    }

    /**
     * Get KeyAgreement
     */
    getKeyAgreements(params) {
        return this._httpClient.get<any>(`${this.baseURL}`, { params: params });
    }


    /**
     * Update KeyAgreement
     */
    updateKeyAgreement(id: string, keyAgreement: KeyAgreement) {
        return this._httpClient.put<KeyAgreement>(`${this.baseURL}/${id}`, keyAgreement);
    }
    /**
     * Update KeyAgreement
     */
    getKeyAgreementById(id: string) {
        return this._httpClient.get<KeyAgreement>(`${this.baseURL}/${id}`);
    }

    /**
     * Delete KeyAgreement
     */
    deleteKeyAgreement(id: string) {
        return this._httpClient.delete<KeyAgreement>(`${this.baseURL}/${id}`);
    }

    /**
     * Gets all KeyAgreements
     */
    getAllKeyAgreement(params) {
        return this._httpClient.get<KeyAgreement[]>(`${this.baseURL}/all/fetch`, { params: params });
    }

    sendKeyAgreementEmail(obj) {
        return this._httpClient.post(`${this.baseURL}/emails/key-agreement/send`, obj);
    }

    
    /**
     * Get Key Agreement  details according to token.
     */
    getKeyAgreementRef(token: string): Observable<KeyAgreement> {
        return this._httpClient.get<KeyAgreement>(`${this.baseURL}/ref/${token}`);
    }

    
    /**
     * Upload signature and get its picture url.
     */
    getSignaturePictureUrl() {
        return `${this.baseURL}/signature/picture/`;
    }
    
}
