import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/interface/auth';
import { EnterExamView } from 'src/app/interface/exam-views';
import { SendData } from 'src/app/interface/send-data';
import { AuthService } from 'src/app/Services/auth.service';
import { ExamService } from 'src/app/Services/exam.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-student-exam',
  templateUrl: './student-exam.component.html',
  styleUrls: ['./student-exam.component.css']
})
export class StudentExamComponent {
  constructor(private _ExamService: ExamService, private _Router: Router, private _Share: ShareService) { }
  selectedExam: string = null!;
  showExamButton = false;
  showExtraDropdowns = false;
  extraOptions1: string[] = [];
  extraOptions2: string[] = [];
  studentdata:User=undefined!;
  selectedDepartment: string | null = null;
ngOnInit(): void {
    this._Share.User.subscribe((e) => { this.studentdata = e; });
}
  selectExam(examType: string) {
    this.selectedExam = examType;

    if (['Monthly', 'Periodic', 'Weekly'].includes(examType)) {
      this.showExamButton = true;
      this.showExtraDropdowns = false;
    }
    else if (examType === 'Test Yourself') {
      this.showExamButton = false;
      this.showExtraDropdowns = true;
      let grade = this.studentdata.id.substring(0, 2);
      if (grade === '1h') {
        this.extraOptions1 = ['All', 'Algebra', 'Geametry', 'Trigonometry'];
      }
      else if (grade === '2h') {
        this.extraOptions1 = ['Algebra', 'Calcules', 'Applied Maths'];
      }
      else if (grade === '3h') {
        this.extraOptions1 = ['Pure Maths', 'Applied Maths', 'Algebra', 'Calcules', 'statics', 'Dynamics'];
      }
      else if (grade === '3g') {
        this.extraOptions1 = ['All', 'Algebra', 'Geametry'];
      }
    }
  }
  selectdepartment(department: string) {
    this.selectedDepartment = department;
    let grade = this.studentdata.id.substring(0, 2);
    if (grade === '3h') {
      if (department === 'Pure Maths') {
        this.extraOptions2 = ['Pure Maths'];
      }
      else if (department === 'Applied Maths') {
        this.extraOptions2 = ['Applied Maths'];
      }
      else if (department === 'Algebra') {
        this.extraOptions2 = ['UL 1.01', 'UL 2.01', 'UL 2.02', 'UL 3.01', 'UL 3.02', 'UL 3.03', 'UL 3.04', 'UL 4.01', 'UL 4.02'];
      }
    }
  }
  EnterExam() {
    this._Share.changeisloading(true);
    let EnterExamView = { examType: this.selectedExam, id: this.studentdata.id } as EnterExamView;
    let SendData = { request: EnterExamView, token: localStorage.getItem('token') } as SendData;
    this._ExamService.EnterExam(SendData).subscribe({
      next: (response) => {
        if (response) {
          localStorage.setItem('examtoken', response.token);
          this._Router.navigate(['/exam']);
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
}