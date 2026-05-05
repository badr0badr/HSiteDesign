import { Component } from '@angular/core';
import { User } from 'src/app/interface/auth';
import { SendData } from 'src/app/interface/send-data';
import { UnSeenReportsData } from 'src/app/interface/student-data';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-unseen-reports',
  templateUrl: './unseen-reports.component.html',
  styleUrls: ['./unseen-reports.component.css']
})
export class UnseenReportsComponent {
  constructor(private _Share: ShareService, private _StudentService: StudentService) { }
    studentdata: User = undefined!;
    search: string = '';
    Reports: UnSeenReportsData[] = [];
    ngOnInit() {
      this._Share.User.subscribe((e) => { this.studentdata = e; });
    }
  ViewReport() {
    this._Share.changeisloading(true);
    let senddata = { request: this.search, token: "String" } as SendData;
    this._StudentService.GetUnSeenReports(senddata).subscribe({
      next: (response) => {
        this.Reports = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        alert(err.error.message);
        this._Share.changeisloading(false);
      }
    })
  }
}
