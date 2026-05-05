import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserServiceService } from 'src/app/Services/user-service.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-finsh-exam',
  templateUrl: './finsh-exam.component.html',
  styleUrls: ['./finsh-exam.component.css'],
})
export class FinshExamComponent {
  constructor(private _UserServiceService: UserServiceService, private _Share: ShareService) {}
  studentId: string = '';
  GroupId: string = '';
  ResetFinishExam() {
this._Share.changeisloading(true);
    this._UserServiceService.ResetFinishExam({ request: this.studentId, token: localStorage.getItem('token')! }).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this._Share.changeisloading(false);
          alert("Exam reset successfully");
        } else {
          this._Share.changeApiError(response.message);
        this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
  FinishAllExams() {
    this._Share.changeisloading(true);
    this._UserServiceService.FinishAllExams({ request: this.GroupId, token: localStorage.getItem('token')! }).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this._Share.changeisloading(false);
          alert("All exams finished successfully");
        } else {
          this._Share.changeApiError(response.message);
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