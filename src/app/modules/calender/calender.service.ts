import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";




@Injectable()
export class CalendarEventService {
  constructor(private http: HttpClient) {}
  baseUrl: string = environment.apiUrl;

  modalInstance: any;

  getCalendarEvents(params) {
    return this.http.get<any>(this.baseUrl + "/api/reservations/all/fetch", {
      params: params,
    });
  }

  getCalendarEventById(id: number) {
    return this.http.get(this.baseUrl + "/" + id);
  }

  createCalendarEvent(event ) {
    return this.http.post<any>(this.baseUrl + "/api/reservations", event);
  }

  updateCalendarEvent(id,event ) {
    return this.http.put(
      this.baseUrl + "/api/reservations/" + id,
      event
    );
  }

  deleteCalendarEvent(id: string) {
    return this.http.delete(this.baseUrl + "/api/reservations/" + id);
  }
}
