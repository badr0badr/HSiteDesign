import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AllExamResultView } from 'src/app/interface/userinterface';
import { ShareService } from 'src/app/Services/share.service';
import { UserServiceService } from 'src/app/Services/user-service.service';

@Component({
  selector: 'app-exam-results',
  templateUrl: './exam-results.component.html',
  styleUrls: ['./exam-results.component.css']
})
export class ExamResultsComponent {
constructor(private _UserServiceService: UserServiceService, private _Share: ShareService) {}
  search: string = '';
  selectedMonth: string = '';
  examtype: string = '';
  StudentsView: AllExamResultView[] = [];
  GetStudents(){
    this._Share.changeisloading(true);
    this._UserServiceService.GetAllExamResult({ request:{search: this.search,month:this.selectedMonth,examType:this.examtype} , token: localStorage.getItem('token')! }).subscribe({
      next: (response) => {
        this.StudentsView = response;
        this._Share.changeisloading(false);
      },
      error: (err) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
}
