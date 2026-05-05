import { Component } from '@angular/core';
import { GetGraduatedView } from 'src/app/interface/student-data';
import { AuthService } from 'src/app/Services/auth.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-graduated',
  templateUrl: './graduated.component.html',
  styleUrls: ['./graduated.component.css']
})
export class GraduatedComponent {

  constructor(private _Share: ShareService, private _StudentService: StudentService) { }

  Graduated: GetGraduatedView[] = [];
  IsAll: boolean = true;
  filterGraduated: GetGraduatedView[] = [];

  ngOnInit(): void {
    this.GetGraduated();
  }
  GetGraduated() {
    this._Share.changeisloading(true);
    this._StudentService.GetGraduated().subscribe({
      next: (response) => {
        if (response) {
          this.Graduated = response;
          this._Share.changeisloading(false);
          this.ChangeGraduatedview();
        }
      },
      error: (err) => {
        this._Share.changeApiError(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
  ChangeGraduatedview() {
    if (this.IsAll === true) {
      this.filterGraduated = this.Graduated.filter(p => p.isView == true);
      this.IsAll = false;
    }
    else {
      this.filterGraduated = this.Graduated;
      this.IsAll = true;
    }
  }
}
