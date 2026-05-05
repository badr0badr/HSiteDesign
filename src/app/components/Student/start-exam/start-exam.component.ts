import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AddExamForGrade, AddExamForStudent } from 'src/app/interface/userinterface';
import { UserServiceService } from 'src/app/Services/user-service.service';

@Component({
  selector: 'app-start-exam',
  templateUrl: './start-exam.component.html',
  styleUrls: ['./start-exam.component.css']
})
export class StartExamComponent {
    constructor(private _UserServiceService: UserServiceService, private _Router: Router) {}
    studentId: string = '';
    grade: string = '';
    AddExamForStudent() {
      let request = {
        studentId: this.studentId,
        department: 'AL',
        examType: 'Monthly'
            } as AddExamForStudent;
      this._UserServiceService.AddExamForStudent({ request: request, token: localStorage.getItem('token')! }).subscribe({
        next: (response) => {
          alert(response.message);
        },
        error: (err) => {
          alert("Error: " + err.error.message);
        }
      });
    }
    AddExamForGrade() {
      let request = {
        grade: this.grade,
        department: 'AL',
        examType: 'Monthly'
            } as AddExamForGrade;
      this._UserServiceService.AddExamForGrade({ request: request, token: localStorage.getItem('token')! }).subscribe({
        next: (response) => {
          alert(response.message);
        },
        error: (err) => {
          alert("Error: " + err.error.message);
        }
      });
    }
}
