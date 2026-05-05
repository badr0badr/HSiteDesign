import { Component } from '@angular/core';
import { User } from 'src/app/interface/auth';
import { AuthService } from 'src/app/Services/auth.service';
import { ShareService } from 'src/app/Services/share.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private _AuthService: AuthService, private _Share: ShareService) { }
  private subscription1: Subscription = new Subscription();
  private subscription2: Subscription = new Subscription();
  private subscription3: Subscription = new Subscription();
  private subscription4: Subscription = new Subscription();
  private subscription5: Subscription = new Subscription();
  SectionName: string = 'home';
  isloading: boolean = false;
  apierror: string = '';
  LoginRole: string = '';
  User: User = undefined!;
  ngOnInit(): void {
    this.subscription1 = this._Share.isloading.subscribe((e) => { this.isloading = e; });
    this.subscription2 = this._Share.User.subscribe((e) => { this.User = e; });
    this.subscription3 = this._Share.ApiError.subscribe((e) => { this.apierror = e; });
    this.subscription4 = this._Share.Section.subscribe((e) => { this.SectionName = e; });
    this.subscription5 = this._Share.LoginRole.subscribe((e) => { this.LoginRole = e; });
  }
  ChangeSection(section: string) {
    this._Share.changeApiError('');
    this._Share.changeSection(section);
    this.SectionName = section;
  }
  LogOut() {
    this._AuthService.logout();
  }
}
