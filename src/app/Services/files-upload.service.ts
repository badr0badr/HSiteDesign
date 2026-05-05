import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.staging';

@Injectable({
  providedIn: 'root'
})
export class FilesUploadService {

    private BaseUrl = environment.API_BASE_URL;
    private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('usertoken')}` });
  
  constructor(private http: HttpClient) { }

  upload(file: File): Observable<any> {
    const formData: FormData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.BaseUrl}/api/Upload/UploadFile`, formData, {
      reportProgress: true,
      observe: 'events'
    });
  }
}
