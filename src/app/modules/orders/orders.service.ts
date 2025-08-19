import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Product } from '../products/products.types';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  baseUrl = `${environment.apiUrl}/api/orders`;
  baseUrl2 = `${environment.apiUrl}/api/orders/p/products`;
  baseUrl3 = `${environment.apiUrl}/api/orders/pp/ordered`;
  baseUrl4 = `${environment.apiUrl}/api/orders/pp/products`;
  constructor(private _httpClient: HttpClient) { }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------



  // Orders
  getOrders(params) {
    return this._httpClient.get<any>(this.baseUrl, {params: params});
  }

  getOrderOverview(params) {
    return this._httpClient.get<any>(this.baseUrl + '/overview/status', {params: params});
  }

  getAllOrders() {
    return this._httpClient.get<any>(this.baseUrl + '/api/ordersAll');
  }

  getOrderById(id: number) {
    return this._httpClient.get<any>(`${this.baseUrl}/${id}`);
  }

  createOrder(obj) {
    return this._httpClient.post(this.baseUrl, obj);
  }

  updateOrder(id,obj) {
    return this._httpClient.put(`${this.baseUrl}/${id}`, obj);
  }

  deleteOrder(id) {
    return this._httpClient.delete(`${this.baseUrl}/${id}`);
  }

  getPictureUrl() {
    return `${this.baseUrl}/picture/`;
  }

  getOrdersByTerm(term: string) {
    return this._httpClient.get<any>(`${this.baseUrl}?filter=${term}`);
  }

  // Products
  getProducts(params) {
    return this._httpClient.get<any>(this.baseUrl2, {params: params});
  }

  getProductsByTerm(term: string, club?: string) {
    return this._httpClient.get<any>(`${this.baseUrl4}?filter=${term}&club=${club}`);
  }

  getProductById(id: number) {
    return this._httpClient.get<any>(`${this.baseUrl2}/${id}`);
  }

  getShipperProduct() {
    return this._httpClient.get<any>(`${this.baseUrl2}/shipper`);
  }

  createProduct(obj) {
    return this._httpClient.post(this.baseUrl2, obj);
  }

  updateProduct(id, obj) {
    console.log('id==>', id);
    
    return this._httpClient.put(`${this.baseUrl2}/${id}`, obj);
  }

  deleteProduct(id) {
    return this._httpClient.delete(`${this.baseUrl2}/${id}`);
  }

  getProductPictureUrl() {
    return `${this.baseUrl2}/picture/`;
  }

  sendPickupEmail(obj) {
    return this._httpClient.post(`${this.baseUrl}/emails/pickup/send`, obj);
  }

  sendReceiptEmail(obj) {
    return this._httpClient.post(`${this.baseUrl}/emails/receipt/send`, obj);
  }

  sendRuckstandEmail(obj) {
    return this._httpClient.post(`${this.baseUrl}/emails/ruckstand/send`, obj);
  }

  sendErinnerungAboholungEmail(obj) {
    return this._httpClient.post(`${this.baseUrl}/emails/erinnerung-aboholung/send`, obj);
  }

  generateReceipt(id: number) {
    return this._httpClient.get<any>(`${this.baseUrl}/${id}/receipt`, { responseType: 'blob' as 'json' });
  }

  sendDieWareWurdeVersendetEmail(obj) {
    return this._httpClient.post(`${this.baseUrl}/emails/diewarewurde/send`, obj);
  }

  generateInitalsReceipt(id: number) {
    return this._httpClient.get<any>(`${this.baseUrl}/${id}/initals-receipt`, { responseType: 'blob' as 'json' });
  }

  // Ordered Products
  generateOrderedProductsPDF(obj) {
    return this._httpClient.post<any>(`${this.baseUrl3}/pdf`, obj, { responseType: 'blob' as 'json' });
  }

  getOrderedProducts(page) {
    return this._httpClient.get<any>(this.baseUrl3, {
      params: page,
    });
  }

  updateOrderedProduct(obj) {
    return this._httpClient.put<any>(`${this.baseUrl3}/update`, obj);
  }
  }
