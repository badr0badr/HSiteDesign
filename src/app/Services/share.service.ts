import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../interface/auth';

@Injectable({
  providedIn: 'root'
})
export class ShareService {

  constructor() { }
  private Apier = new BehaviorSubject<string>('');
  ApiError = this.Apier.asObservable();
  changeApiError(name: string) {
    this.Apier.next(name);
  }

  private SectionName = new BehaviorSubject<string>('home');
  Section = this.SectionName.asObservable();
  changeSection(name: string) {
    this.SectionName.next(name);
  }

  private LoginRol = new BehaviorSubject<string>('G');
  LoginRole = this.LoginRol.asObservable();
  changeLoginRole(name: string) {
    this.LoginRol.next(name);
  }

  private isload = new BehaviorSubject<boolean>(false);
  isloading = this.isload.asObservable();
  changeisloading(is: boolean) {
    this.isload.next(is);
  }

  private use = new BehaviorSubject<User>(undefined!);
  User = this.use.asObservable();
  changeUser(U: User) {
    this.use.next(U);
  }

}
