import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { HomeComponent } from './components/Home/home/home.component';
import { ParentHomeComponent } from './components/Home/parent-home/parent-home.component';
import { ExamComponent } from './components/exam/exam.component';
import { StudentAddComponent } from './components/Student/student-add/student-add.component';
import { StudentEditComponent } from './components/Student/student-edit/student-edit.component';
import { StudentTableComponent } from './components/Student/student-table/student-table.component';
import { UserHomeComponent } from './components/Home/user-home/user-home.component';
import { StudentHomeComponent } from './components/Home/student-home/student-home.component';
import { LoginComponent } from './components/login/login.component';
import {HttpClientModule} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StartExamComponent } from './components/Student/start-exam/start-exam.component';
import { EditExamComponent } from './components/Student/edit-exam/edit-exam.component';
import { ExamResultsComponent } from './components/Student/exam-results/exam-results.component';
import { ExamAvargeComponent } from './components/Student/exam-avarge/exam-avarge.component';
import { FinshExamComponent } from './components/Student/finsh-exam/finsh-exam.component';
import { Newexamfor3hComponent } from './components/Student/newexamfor3h/newexamfor3h.component';
import { StartHomeComponent } from './components/Home/start-home/start-home.component';
import { GraduatedComponent } from './components/Home/graduated/graduated.component';
import { StudentExamComponent } from './components/StudentViews/student-exam/student-exam.component';
import { StudentReviwExamComponent } from './components/StudentViews/student-reviw-exam/student-reviw-exam.component';
import { AddReportsComponent } from './components/Student/add-reports/add-reports.component';
import { PeriodicreportComponent } from './components/Student/periodicreport/periodicreport.component';
import { UnseenReportsComponent } from './components/Student/unseen-reports/unseen-reports.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    LoginComponent,
    FooterComponent,
    NotfoundComponent,
    HomeComponent,
    ParentHomeComponent,
    ExamComponent,
    StudentAddComponent,
    StudentEditComponent,
    StudentTableComponent,
    UserHomeComponent,
    StudentHomeComponent,
    StartExamComponent,
    EditExamComponent,
    ExamResultsComponent,
    ExamAvargeComponent,
    FinshExamComponent,
    Newexamfor3hComponent,
    StartHomeComponent,
    GraduatedComponent,
    StudentExamComponent,
    StudentReviwExamComponent,
    AddReportsComponent,
    PeriodicreportComponent,
    UnseenReportsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
