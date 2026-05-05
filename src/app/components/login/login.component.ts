import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LogIn, User } from 'src/app/interface/auth';
import { SendData } from 'src/app/interface/send-data';
import { AuthService } from 'src/app/Services/auth.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  apierror: string = '';
  isloading: boolean = false;
  loginform: FormGroup = new FormGroup({
    id: new FormControl(null, [Validators.required, Validators.minLength(3)]),
    password: new FormControl(null, [Validators.required]),
  });
  loginformdata: LogIn = undefined!;
  constructor(private _AuthService: AuthService, private _Share: ShareService, private _Router: Router) { }

  Radio: string = undefined!;
  changeRadio(rad: string) {
    this.Radio = rad;
  }

  submitlogin(dataform: FormGroup) {
    this.loginformdata = {
      id: dataform.value.id,
      password: dataform.value.password
    };
    this.isloading = true;
    if (dataform.valid) {
      let senddata: SendData = { request: this.loginformdata, token: "" };
      if (this.Radio === "Horizon") {
        this._AuthService.loginUser(senddata).subscribe({
          next: (response) => {
            localStorage.setItem('token', response.token);
            if (response) {
              let us: User = {
                id: response.id,
                name: response.name,
                role: response.role
              }
              this._Share.changeUser(us);
              this._Share.changeLoginRole('H');
              this._Router.navigate(['/home']);
              this.isloading = false;
            }
          },
          error: (err: any) => {
            console.log(err);
            this.isloading = false;
            this.apierror = err.error.message;
          }
        })
      }
      else if (this.Radio === "Student") {
        this._AuthService.loginStudent(senddata).subscribe({
          next: (response) => {
            localStorage.setItem('token', response.token);
            if (response) {
              let us: User = {
                id: response.id,
                name: response.name,
                role: 'Student'
              }
              this._Share.changeUser(us)
              this._Share.changeLoginRole('S');
              this._Router.navigate(['/home']);
              this.isloading = false;
            }
          },
          error: (err: any) => {
            console.log(err);
            this.isloading = false;
            this.apierror = err.error.message;
          }
        })
      }
      else if (this.Radio === "Parent") {
        this._AuthService.loginParent(senddata).subscribe({
          next: (response) => {
            localStorage.setItem('token', response.token);
            if (response) {
              let us: User = {
                id: response.id,
                name: response.name,
                role: 'Parent'
              }
              this._Share.changeUser(us)
              this._Share.changeLoginRole('P');
              this._Router.navigate(['/home']);
              this.isloading = false;
            }
          },
          error: (err: any) => {
            console.log(err);
            this.isloading = false;
            this.apierror = err.error.message;
          }
        })
      }
      else {
        this.isloading = false;
        this.apierror = 'Select Type';
      }
    }
  }
  GuestLogin() {
    localStorage.setItem('token', 'guest-token');
    this._Share.changeLoginRole('G');
    this._Share.changeUser({
      id: 'guest',
      name: 'Guest User',
      role: 'Guest'
    });
    this._Router.navigate(['/home']);
  }
  // تأثير فرقعه الفقاعة
  popBubble(event: any) {
    const bubble = event.target;
    if (bubble.classList.contains('popping')) return;

    bubble.classList.add('popping');

    setTimeout(() => {
      bubble.classList.remove('popping');

      const randomTop = Math.floor(Math.random() * 85) + '%';
      const randomLeft = Math.floor(Math.random() * 90) + '%';
      const randomSize = Math.floor(Math.random() * 60) + 30 + 'px';

      bubble.style.top = randomTop;
      bubble.style.left = randomLeft;
      bubble.style.width = randomSize;
      bubble.style.height = randomSize;

      bubble.style.opacity = '0';
      setTimeout(() => bubble.style.opacity = '1', 50);
    }, 400);
  }


}
