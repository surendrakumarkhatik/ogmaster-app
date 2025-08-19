import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ResVeoService {

  constructor(private http: HttpClient) {}
  baseUrl: string = environment.apiUrl;

  modalInstance: any;

  getResVeoEvents(params) {
    return this.http.get<any>(this.baseUrl + "/api/res-veo/all/fetch", {
      params: params,
    });
  }

  getResVeoEventById(id: number) {
    return this.http.get(this.baseUrl + "/" + id);
  }

  createResVeoEvent(event ) {
    return this.http.post<any>(this.baseUrl + "/api/res-veo", event);
  }

  updateResVeoEvent(id,event ) {
    return this.http.put(
      this.baseUrl + "/api/res-veo/" + id,
      event
    );
  }

  deleteResVeoEvent(id: string) {
    return this.http.delete(this.baseUrl + "/api/res-veo/" + id);
  }


}
