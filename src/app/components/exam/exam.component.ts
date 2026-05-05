import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Student } from './../../interface/auth';
import { ExamService } from './../../Services/exam.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentClaims } from 'src/app/interface/auth';
import { SendExamAnswer, SendExamViews } from 'src/app/interface/exam-views';
import { SendData } from 'src/app/interface/send-data';
import { AuthService } from 'src/app/Services/auth.service';
declare function preventAction(e:boolean): void;
@Component({
  selector: 'app-exam',
  templateUrl: './exam.component.html',
  styleUrls: ['./exam.component.css']
})
export class ExamComponent implements OnInit, OnDestroy {
  constructor(private fb: FormBuilder, private _AuthService: AuthService, private _Router: Router, private _ExamService: ExamService) { }
  isloding: boolean = true;
  Studentid: string = '';
  Examtype: string = '';
  StudentName: string = '';
  AnswerForm: FormGroup = new FormGroup({
    answer: new FormControl(null),
  });
  hours: string = '02';
  minutes: string = '00';
  seconds: string = '00';
  totalSeconds: number = 0;
  timeUp: boolean = false;
  questions: string[] = [];
  QN: number = 60;
  QuestionNumbers: number[] = Array.from({ length: this.QN }, (_, i) => i + 1);
  studentdata: StudentClaims = this._AuthService.DecodeStudent(localStorage.getItem('token')!);
  studentexamdata: StudentClaims = this._AuthService.DecodeStudent(localStorage.getItem('examtoken')!);
  currentQuestion: number = 1;
  selectedAnswer: string = '';
  apierror: string = '';
   ngOnInit() {
   this.StartExam();

  }
  ngOnDestroy() {
    this.apierror = '';
    this.isloding = true;
    let des = false;
    if (this.selectedAnswer === '') {
      this.selectedAnswer = 'A';
      des = true;
    }
    let request = {
      examId: Number.parseInt(this.studentexamdata.name),
      studentId: this.Studentid,
      answer: this.selectedAnswer,
      questionNumber: this.currentQuestion
    } as SendExamAnswer;
    let senddata = { request: request, token: localStorage.getItem('token') } as SendData;
    console.log(senddata);
    this._ExamService.FinshExam(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.timeUp = true;
          if (des)
            alert('You Have Been Baned From Exam');
        }
      },
      error: (err: any) => {
        console.log(err);
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror = '';
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        //alert('Answer not saved try again');
      }
    })
    this.isloding = false;
    this._Router.navigate(['/login']);
  }
  StartExam() {
    let senddata = { id: Number.parseInt(this.studentexamdata.name), token: localStorage.getItem('token'), studentId: this.studentdata.id } as SendExamViews;
    this._ExamService.GetExam(senddata).subscribe({
      next: (response) => {
        if (response.isFinsh) {
          alert('Your exam is finshed');
          this._Router.navigate(['/login']);
          return;
        }
        this.Studentid = response.studentId;
        this.StudentName = response.studentName;
        this.currentQuestion = response.lastQuestion;
        this.hours = response.hours.toString().padStart(2, '0');
        this.minutes = response.minutes.toString().padStart(2, '0');
        this.seconds = response.seconds.toString().padStart(2, '0');
        this.totalSeconds = response.totalSeconds;
        this.QN = response.questionCount;
        this.QuestionNumbers = Array.from({ length: this.QN }, (_, i) => i + 1);
        this.questions = response.questionPaths;
        this.Examtype = response.examType;
            if (this.Examtype === 'Monthly') {
      preventAction(true);
    }
        this.startTimer();
        this.isloding = false;
      },
      error: (err: any) => {
        console.log(err);
        alert(err.error.message);
        this._Router.navigate(['/login']);
      }
    })
  }
  startTimer() {
    const timerInterval = setInterval(() => {
      if (this.totalSeconds > 0 && !this.timeUp) {
        this.totalSeconds--;
        const h = Math.floor(this.totalSeconds / 3600);
        const m = Math.floor((this.totalSeconds % 3600) / 60);
        const s = this.totalSeconds % 60;

        this.hours = h.toString().padStart(2, '0');
        this.minutes = m.toString().padStart(2, '0');
        this.seconds = s.toString().padStart(2, '0');
      } else {
        clearInterval(timerInterval);
        this.timeUp = true;
      }
    }, 1000);
  }
  changeAnswer(ans: string) {
    this.isloding = true;
    this.apierror = '';
    this.selectedAnswer = ans;
    this.isloding = false;
  }
  nextQuestion() {
    this.apierror = '';
    this.isloding = true;
    if (this.currentQuestion < this.QN) {
      let request = {
        examId: Number.parseInt(this.studentexamdata.name),
        studentId: this.Studentid,
        answer: this.selectedAnswer,
        questionNumber: this.currentQuestion
      } as SendExamAnswer;
      let senddata = { request: request, token: localStorage.getItem('token') } as SendData;
      this._ExamService.sendExamAnswer(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            this.selectedAnswer = '';
            this.AnswerForm.get('answer')?.setValue(null);
            this.currentQuestion++;
            this.isloding = false;
          }
        },
        error: (err: any) => {
          console.log(err);
          this.apierror = err.error.message;
          if (err.error.errors) {
            this.apierror = '';
            this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
          }
          this.isloding = false;
        }
      })
    }
  }
  goToQuestion(num: number) {
    this.isloding = true;
    this.currentQuestion = num;
    this.AnswerForm.get('answer')?.setValue(null);
    this.apierror = '';
    this.isloding = false;
  }
  finishExam() {
    this.apierror = '';
    this.isloding = true;
    let request = {
      examId: Number.parseInt(this.studentexamdata.name),
      studentId: this.Studentid,
      answer: this.selectedAnswer,
      questionNumber: this.currentQuestion
    } as SendExamAnswer;
    let senddata = { request: request, token: localStorage.getItem('token') } as SendData;
    this._ExamService.FinshExam(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.timeUp = true;
          alert('Exam Finished Successfully');
        }
        this.isloding = false;
      },
      error: (err: any) => {
        console.log(err);
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror = '';
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this.isloding = false;
      }
    })
    this._Router.navigate(['/login']);
  }
}
