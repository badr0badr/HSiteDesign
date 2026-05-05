import { Component } from '@angular/core';
import { GetStudentsView } from 'src/app/interface/userinterface';
import { ShareService } from 'src/app/Services/share.service';
import { UserServiceService } from 'src/app/Services/user-service.service';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.css']
})
export class StudentTableComponent {
constructor(private _UserServiceService: UserServiceService, private _Share: ShareService) {}
  search: string = '';
  StudentsView: GetStudentsView[] = [];
  GetStudents(){
   this._Share.changeisloading(true);
    this._UserServiceService.GetStudents({ request:{search: this.search} , token: localStorage.getItem('token')! }).subscribe({
      next: (response) => {
        console.log(response);
        this.StudentsView = response;
        this._Share.changeisloading(false);
      },
      error: (err) => {
        console.log(err)
        this._Share.changeApiError(err.error.message)
        this._Share.changeisloading(false);
      }
    });
  }
}
