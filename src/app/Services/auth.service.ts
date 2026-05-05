import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Student, StudentClaims, User, UserClaims, UserResponse, userTokenClaims } from '../interface/auth';
import { SendData } from '../interface/send-data';
import { environment } from 'src/environments/environment.staging';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private BaseUrl = environment.API_BASE_URL;
  private header = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  constructor(private _HttpClient: HttpClient, private router: Router) { 
  }
DecodeUser(token:string):UserClaims{
  let usertoken=JSON.stringify(token);
    let decodetoken:any=jwtDecode(usertoken);
    let Claims: UserClaims = {
      id: decodetoken['id'] as string,
      role: decodetoken['role'] as string
    };
    return Claims;
}
DecodeStudent(token:string):StudentClaims{
  let usertoken=JSON.stringify(token);
    let decodetoken:any=jwtDecode(usertoken);
    let Claims: StudentClaims = {
      id: decodetoken['id'] as string,
      name: decodetoken['role'] as string
    };
    return Claims;
}
logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('examtoken');
    this.router.navigateByUrl('/login');
  }

loginUser(data:SendData): Observable<UserResponse> {
    return this._HttpClient.post<UserResponse>(`${this.BaseUrl}/api/User/UserLogin`, data);
  }

loginStudent(data:SendData): Observable<Student> {
    return this._HttpClient.post<Student>(`${this.BaseUrl}/api/User/StudentLogin`, data);
  }

  loginParent(data:SendData): Observable<Student> {
    return this._HttpClient.post<Student>(`${this.BaseUrl}/api/User/ParentLogin`, data);
  }
  GetUserDataByToken(data:SendData): Observable<User> {
    return this._HttpClient.post<User>(`${this.BaseUrl}/api/User/GetUserDataByToken`, data);
  }





  
}
