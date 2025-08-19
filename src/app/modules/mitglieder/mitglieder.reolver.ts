import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MitgliederService } from './mitglieder.service';
import { Member } from './mitglieder.types';



@Injectable({
    providedIn: 'root'
})
export class MitgliederResolver implements Resolve<any>
{
    /**
     * Constructor
     */
    constructor(private _mitgliederService: MitgliederService)
    {
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Resolver
     *
     * @param route
     * @param state
     */
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Member[]>
    {
        return this._mitgliederService.getMembers({});
    }
}