import { Component } from '@angular/core';
import { StudentClaims, User } from 'src/app/interface/auth';
import { SendData } from 'src/app/interface/send-data';
import { ExamViewParentResponse, PeriodicReportViewParentResponse, ReportViewParentResponse } from 'src/app/interface/student-data';
import { AuthService } from 'src/app/Services/auth.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-parent-home',
  templateUrl: './parent-home.component.html',
  styleUrls: ['./parent-home.component.css']
})
export class ParentHomeComponent {
  constructor(private _Share: ShareService, private _StudentService: StudentService) { }
  SectionName: string = "";
  StudentName: string = "name";
  StudentID: string = "SId";
  studentdata: User = undefined!;
  Report: ReportViewParentResponse = undefined!;
  exams: ExamViewParentResponse[] = [];
  ngOnInit() {
    this._Share.changeisloading(true);
    this._Share.User.subscribe((e) => { this.studentdata = e; });
    this.GetMonths();
  }
  GetMonths() {
    let senddata = { request: this.studentdata.id, token: "String" } as SendData;
    this._StudentService.GetReportMonths(senddata).subscribe({
      next: (response) => {
        this.exams = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    })
  }
  ViewReport(examId: number) {
    this._Share.changeisloading(true);
    let senddata = { request: examId, token: "String" } as SendData;
    this._StudentService.GetReportView(senddata).subscribe({
      next: (response) => {
        this.Report = response;
        this.viewData(examId);
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        alert(err.error.message);
        this._Share.changeisloading(false);
      }
    })
  }
  viewData(examId: number) {
    let senddata = { request: examId, token: "String" } as SendData;
    this._StudentService.ReportSeen(senddata).subscribe({
      next: (response) => {
        console.log(response.message);
      },
      error: (err: any) => {
        console.log(err.error.message);
      }
    })
  }
}
