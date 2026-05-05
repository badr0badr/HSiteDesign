import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ResponseDataView, SendData } from '../interface/send-data';
import { Observable } from 'rxjs';
import { ExamViewParentResponse, GetGraduatedView, PeriodicReportViewParentResponse, ReportViewParentResponse, UnSeenReportsData } from '../interface/student-data';
import { environment } from 'src/environments/environment.staging';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private _HttpClient: HttpClient, private router: Router) { }
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('usertoken')}` });
  GetReportView(data: SendData): Observable<ReportViewParentResponse> {
    return this._HttpClient.post<ReportViewParentResponse>(`${this.BaseUrl}/api/Student/GetReportByExamId`, data);
  }
  GetPeriodicReportView(data: SendData): Observable<PeriodicReportViewParentResponse> {
    return this._HttpClient.post<PeriodicReportViewParentResponse>(`${this.BaseUrl}/api/Student/GetPeriodicReportView`, data);
  }
  GetReportMonths(data: SendData): Observable<ExamViewParentResponse[]> {
    return this._HttpClient.post<ExamViewParentResponse[]>(`${this.BaseUrl}/api/Student/GetReportMonths`, data);
  }
  AddStudent(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/AddStudent`, data);
  }
  GetGraduated(): Observable<GetGraduatedView[]> {
    return this._HttpClient.post<GetGraduatedView[]>(`${this.BaseUrl}/api/Student/GetGraduated`, {});
  }
  ReportSeen(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Student/ReportSeen`, data);
  }
  GetUnSeenReports(data: SendData): Observable<UnSeenReportsData[]> {
    return this._HttpClient.post<UnSeenReportsData[]>(`${this.BaseUrl}/api/Student/GetUnSeenReports`, data);
  }
}
