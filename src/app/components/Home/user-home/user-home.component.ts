import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/interface/auth';
import { SendData } from 'src/app/interface/send-data';
import { AuthService } from 'src/app/Services/auth.service';
import { ExamService } from 'src/app/Services/exam.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-user-home',
  templateUrl: './user-home.component.html',
  styleUrls: ['./user-home.component.css']
})
export class UserHomeComponent implements OnInit {
  constructor(private _AuthService: AuthService, private _StudentService: StudentService, private _ExamService: ExamService, private _Router: Router) { }
  SectionName: string = "";
  isloading: boolean = false;
  apierror: string = '';
  Userdata: User = {
    id: '',
    name: '',
    role: ''
  };
  ngOnInit(): void {
    let usertoken="";
     usertoken=localStorage.getItem('token')!;
    if(!usertoken){
      this._Router.navigateByUrl('/login');
    }
    this.isloading = true;
    let SendData = { request: usertoken, token: localStorage.getItem('token') } as SendData;
    this._AuthService.GetUserDataByToken(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Userdata = response;
          this.isloading = false;
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this.isloading = false;
      }
    });
    
  }
  ChangSection(section: string) {
    this.SectionName = section;
  }
}
