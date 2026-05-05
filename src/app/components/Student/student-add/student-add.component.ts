import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SendData } from 'src/app/interface/send-data';
import { AddStudentView } from 'src/app/interface/student-data';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-student-add',
  templateUrl: './student-add.component.html',
  styleUrls: ['./student-add.component.css']
})
export class StudentAddComponent {
  isloading: boolean = false;
  addstudentform: FormGroup = new FormGroup({
    id: new FormControl(null, [Validators.pattern(/^[123456][fgh][ea][0-9]{2}$/), Validators.required]),
    password: new FormControl(null, [Validators.required]),
    name: new FormControl(null, [Validators.maxLength(400), Validators.minLength(3), Validators.required]),
    phoneNumber: new FormControl(null, [Validators.maxLength(11), Validators.minLength(11), Validators.required]),
    parentPhoneNumber: new FormControl(null, [Validators.maxLength(11), Validators.minLength(11), Validators.required])
  });
  addstudentformdata: AddStudentView = undefined!;
  constructor(private _StudentService: StudentService, private _Share: ShareService) {
  }

  addstudent(dataform: FormGroup) {

    this.addstudentformdata = {
      id:dataform.value.id,
      name: dataform.value.name,
      parentPhoneNumber: dataform.value.parentPhoneNumber,
      phoneNumber: dataform.value.phoneNumber,
      password:dataform.value.password,
    };

    this.isloading = true;
    this._Share.changeisloading(true);
    if (dataform.valid) {
      let senddata = { request: this.addstudentformdata, token: localStorage.getItem('token')! } as SendData;
      this._StudentService.AddStudent(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            this.addstudentform.get('id')?.setValue(null);
            this.addstudentform.get('password')?.setValue(null);
            this.addstudentform.get('name')?.setValue(null);
            this.addstudentform.get('parentPhoneNumber')?.setValue(null);
            this.addstudentform.get('phoneNumber')?.setValue(null);
            this.addstudentform.reset();
            this._Share.changeApiError(response.message)
            this.isloading = false;
            this._Share.changeisloading(false);
          } else {
             this._Share.changeApiError(response.message)
            this.isloading = false;
            this._Share.changeisloading(false);
          }
        },
        error: (err: any) => {
          this.isloading = false;
          let apierror:string=err.error.message;
          if (err.error.errors) {
            apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
          }
          this._Share.changeApiError(apierror);
          this._Share.changeisloading(false);
        }
      })
    }
  }
}
