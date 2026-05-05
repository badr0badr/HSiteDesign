import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/interface/auth';
import { ExamReview, ExamTableReview } from 'src/app/interface/exam-views';
import { SendData } from 'src/app/interface/send-data';
import { ExamService } from 'src/app/Services/exam.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-student-reviw-exam',
  templateUrl: './student-reviw-exam.component.html',
  styleUrls: ['./student-reviw-exam.component.css']
})
export class StudentReviwExamComponent {
  constructor(private _ExamService: ExamService, private _Router: Router, private _Share: ShareService) { }
  studentdata: User = undefined!;
  selectedLesson: string | null = null;
  exams: ExamTableReview[] = [];
  examreview: ExamReview[] = [];
  currentQuestion: number = 1;
  ngOnInit(): void {
    this._Share.User.subscribe((e) => { this.studentdata = e; });
    this.GetExamsTableReview();
  }
  GetExamsTableReview() {
    this._Share.changeisloading(true);
    let SendData = { request: this.studentdata.id, token: localStorage.getItem('token') } as SendData;
    this._ExamService.GetExamsTableReview(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.exams = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
  viewDetails(exam: number) {
    this._Share.changeisloading(true);
    let SendData = { request: exam, token: localStorage.getItem('token') } as SendData;
    this._ExamService.GetExamReview(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.examreview = response;
          this.currentQuestion = 1;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
  goToQuestion(num: number) {
    this.currentQuestion = num;
  }
}
