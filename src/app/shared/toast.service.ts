import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnotifyService, SnotifyPosition, SnotifyToastConfig } from 'ng-snotify';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private snackBar:MatSnackBar) { }

  /**
   * It takes three parameters
   * 1) the message string
   * 2) the action
   * 3) the type
   * 4) the duration, alignment, etc.
  */
  showToast(message: string, action: string, type: string) {
    this.snackBar.open(message, action, {
      duration: 3000,
      panelClass: [type,'toaster','toaster_bottom_right' ],
    });
  };
  onSuccess(message: string, action: string, type: string) {
    this.snackBar.open(message, action, {
      duration: 3000,
      panelClass: [type,'toaster','toaster_bottom_right' ],
    });
  };
  onError(message: string, action: string, type: string) {
    this.snackBar.open(message, action, {
      duration: 3000,
      panelClass: [type,'toaster','toaster_bottom_right' ],
    });
  };
}



@Injectable({
  providedIn: 'root'
})
export class Toaster {

constructor(private snotifyService: SnotifyService) { }

position: SnotifyPosition = SnotifyPosition.centerCenter;

/*
Change global configuration
 */
getConfig(): SnotifyToastConfig {
  return {
    position: this.position
  };
}

onSuccess(body: string, title: string) {
  this.snotifyService.success(body, title, this.getConfig());
}

onInfo(body: string, title: string) {
  this.snotifyService.info(body, title, this.getConfig());
}

onError(body: string, title: string) {
  this.snotifyService.error(body, title, this.getConfig());
}

onWarning(body: string, title: string) {
  this.snotifyService.warning(body, title, this.getConfig());
}

onClear() {
  this.snotifyService.clear();
}
}
