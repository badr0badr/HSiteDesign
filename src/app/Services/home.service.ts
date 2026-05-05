import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.staging';
import { SendData } from '../interface/send-data';

@Injectable({ providedIn: 'root' })
export class HomeService {
  private apiUrl = 'http://localhost:4200/api'; 
  

  constructor(private _HttpClient: HttpClient) { }
    private BaseUrl = environment.API_BASE_URL;
    private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('usertoken')}` });

    GetImageUrls(): Observable<string[]> {
      return this._HttpClient.post<string[]>(`${this.BaseUrl}/api/Home/GetImageUrls`, {});
    }
    deleteImage(data: string): Observable<any> {
    return this._HttpClient.post(`${this.apiUrl}/Home/DeleteImage`, data);
  }
  uploadImage(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', file);
    return this._HttpClient.post(`${this.apiUrl}/Home/UploadImage`, formData);
  }
}