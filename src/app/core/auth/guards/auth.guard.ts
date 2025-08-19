import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable, of, switchMap } from 'rxjs';
import { AuthService } from '../auth.service';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  /**
   * Constructor
   */
  constructor(
    private _router: Router,
    private _authService: AuthService,
  ) { }

  /**
   * @route used for checking role and prevent unauthorized access
   * @state
   */

  // canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
  //   let url: string = state.url;
  //   return this.checkRole(route, url);
  // }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    const redirectUrl = state.url === '/sign-out' ? '/' : state.url;
    // return this._check(route,redirectUrl);
    return this.checkRole(route, redirectUrl);
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Private methods
  // -----------------------------------------------------------------------------------------------------



  /**
   * Check the authenticated status
   *
   * @param redirectURL
   * @private
  */

  private _check(route: ActivatedRouteSnapshot, redirectURL: string): Observable<boolean> {
    // Check the authentication status
    return this._authService.check()
      .pipe(
        switchMap((authenticated) => {

          // If the user is not authenticated...
          if (!authenticated) {
            // Redirect to the sign-in page
            this._router.navigate(['login'], { queryParams: { redirectURL } });

            // Prevent the access
            return of(false);
          }

          // Allow the access
          return of(true);
        })
      );
  }

  checkRole(route: ActivatedRouteSnapshot, redirectURL: string) {
    // here i take user's role type
    const userRole = this._authService.getRole();
    const userRoles = this._authService.getRoles();
    let set2 = new Set(userRoles);
    if (route.data['role']) {
      // in this line i checked role define in routing module is -1 or not;
      // if (route.data['role'] && route.data['role'].indexOf(userRole) === -1) {// in this line i checked role define in routing module is -1 or not;

      // console.log('set2==>',set2)
      let routeRoles: [] = route.data['role'];
      // console.log('route==>',routeRoles.filter(item => set2.has(item)).length)

      let role = routeRoles.filter(item => set2.has(item));
      if (role.length == 0) {
        this._router.navigate(['login'],{queryParams: {redirectURL}});// & routing to nsign in page
        return false;
      }

    }

    // Check the authentication status
    return this._authService.check()
      .pipe(
        switchMap((authenticated) => {
          // If the user is not authenticated...
          if (!authenticated) {
            // Redirect to the sign-in page
            this._router.navigate(['login'], { queryParams: { redirectURL } });

            // Prevent the access
            return of(false);
          }
          // Allow the access
          return of(true);
        })
      );
  }
}
