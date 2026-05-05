import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ExamReview, ExamTableReview, GetExamViews, SendExamViews } from '../interface/exam-views';
import { Observable } from 'rxjs';
import { ResponseDataView, SendData } from '../interface/send-data';
import { Student } from '../interface/auth';
import { environment } from 'src/environments/environment.staging';
import { GetExamLessonsView } from '../interface/userinterface';

@Injectable({
  providedIn: 'root'
})
export class ExamService {

  constructor(private _HttpClient: HttpClient, private router: Router) { }
  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('usertoken')}` });

  GetExam(view: SendExamViews): Observable<GetExamViews> {
    return this._HttpClient.get<GetExamViews>(`${this.BaseUrl}/api/Exam/GetExamById`, {
      headers: this.header,
      params: {
        Token: view.token,
        Id: view.id,
        StudentId: view.studentId
      },
    });
  }
  sendExamAnswer(data: SendData): Observable<any> {
    return this._HttpClient.post<any>(`${this.BaseUrl}/api/Exam/NextQuestion`, data);
  }
  FinshExam(data: SendData): Observable<any> {
    return this._HttpClient.post<any>(`${this.BaseUrl}/api/Exam/FinshExam`, data);
  }
  EnterExam(data: SendData): Observable<Student> {
    return this._HttpClient.post<Student>(`${this.BaseUrl}/api/Exam/EnterExam`, data);
  }
  GetExamsTableReview(data: SendData): Observable<ExamTableReview[]> {
    return this._HttpClient.post<ExamTableReview[]>(`${this.BaseUrl}/api/Exam/GetExamsTableReview`, data);
  }
  GetExamReview(data: SendData): Observable<ExamReview[]> {
    return this._HttpClient.post<ExamReview[]>(`${this.BaseUrl}/api/Exam/GetExamReview`, data);
  }
  AddExamForRandom(data: SendData): Observable<ResponseDataView> {
    return this._HttpClient.post<ResponseDataView>(`${this.BaseUrl}/api/Exam/AddExamForRandom`, data);
  }
  GetLessons(): Observable<GetExamLessonsView> {
    return this._HttpClient.post<GetExamLessonsView>(`${this.BaseUrl}/api/Exam/GetLessons`, {});
  }
}
