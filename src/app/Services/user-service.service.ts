import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.staging';
import { ResponseDataView, SendData } from '../interface/send-data';
import { Observable } from 'rxjs';
import { AllExamResultView, GetStudentsView } from '../interface/userinterface';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  constructor(private _HttpClient: HttpClient, private router: Router) { }
    private BaseUrl = environment.API_BASE_URL;
    private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('usertoken')}` });
    AddExamForStudent(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Exam/AddExam`, data);
    }
    AddExamForGrade(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Exam/AddExamForGrade`, data);
    }
    ResetFinishExam(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Exam/ResetFinishExam`, data);
    }
    FinishAllExams(data: SendData): Observable<ResponseDataView> {
      return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Exam/FinishAllExams`, data);
    }
    GetStudents(data: SendData): Observable<GetStudentsView[]> {
      return this._HttpClient.post<GetStudentsView[]>(`${this.BaseUrl}/api/Student/GetStudentTable`, data);
    }
    GetAllExamResult(data: SendData): Observable<AllExamResultView[]> {
      return this._HttpClient.post<AllExamResultView[]>(`${this.BaseUrl}/api/Exam/GetAllExamTable`, data);
    }
}
