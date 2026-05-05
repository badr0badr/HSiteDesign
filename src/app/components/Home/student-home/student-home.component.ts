import { SendData } from './../../../interface/send-data';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentClaims } from 'src/app/interface/auth';
import { EnterExamView, ExamReview, ExamTableReview } from 'src/app/interface/exam-views';
import { GetGraduatedView } from 'src/app/interface/student-data';
import { AuthService } from 'src/app/Services/auth.service';
import { ExamService } from 'src/app/Services/exam.service';
import { StudentService } from 'src/app/Services/student.service';


@Component({
  selector: 'app-student-home',
  templateUrl: './student-home.component.html',
  styleUrls: ['./student-home.component.css']
})
export class StudentHomeComponent {

}