import { Component } from '@angular/core';
import { User } from 'src/app/interface/auth';
import { SendData } from 'src/app/interface/send-data';
import { PeriodicReportViewParentResponse } from 'src/app/interface/student-data';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-periodicreport',
  templateUrl: './periodicreport.component.html',
  styleUrls: ['./periodicreport.component.css']
})
export class PeriodicreportComponent {
  constructor(private _Share: ShareService, private _StudentService: StudentService) { }
  studentdata: User = undefined!;
  PeriodicReport: PeriodicReportViewParentResponse = undefined!;
  ngOnInit() {
    this._Share.User.subscribe((e) => { this.studentdata = e; });
    this.ViewReport();
  }
  ViewReport() {
    this._Share.changeisloading(true);
    let senddata = {
      request: {
        studentId: this.studentdata.id,
        periodicNumber: 1
      }, token: "String"
    } as SendData;
    this._StudentService.GetPeriodicReportView(senddata).subscribe({
      next: (response) => {
        this.PeriodicReport = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        alert(err.error.message);
        this._Share.changeisloading(false);
      }
    })
  }
}
