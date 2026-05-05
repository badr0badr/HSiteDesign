import { Component } from '@angular/core';
import { SendData } from 'src/app/interface/send-data';
import { AddExamForRandomView, examDataView, GetExamLessonsView } from 'src/app/interface/userinterface';
import { ExamService } from 'src/app/Services/exam.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-newexamfor3h',
  templateUrl: './newexamfor3h.component.html',
  styleUrls: ['./newexamfor3h.component.css']
})
export class Newexamfor3hComponent {
  examtype: string = "";
  duration: number = 0;
  department: string = "";
  ExamData: examDataView[] = [];
  lessondepartment: string = "";
  lesson: string = ""
  questionsCount: number = 0;
  lessons: GetExamLessonsView = { al: [], cl: [], st: [], di: [] };
  constructor(private _ExamService: ExamService,private _Share: ShareService) { }
  ngOnInit(): void {
    this.getExamLessons();
  }
  getExamLessons() {
    this._Share.changeisloading(true);
    this._ExamService.GetLessons().subscribe({
      next: (response) => {
        if (response) {
          this.lessons = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        alert(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
AddToExamData(){
  this.ExamData.push({
    department: this.lessondepartment,
    lesson: this.lesson,
    qn: this.questionsCount
  });
}
  RemoveFromExamData(index: number) {
    this.ExamData.splice(index, 1);
  }
  saveExam(){
    this._Share.changeisloading(true);
    let examinfo:AddExamForRandomView={
      examType:this.examtype,
      duration:this.duration,
      examData:this.ExamData,
      department:this.department,
      grade:"3he"
    };
    this._ExamService.AddExamForRandom({ request: examinfo, token: localStorage.getItem('token') } as SendData).subscribe({
      next:(response)=>{
        if(response){
          if(response.status===200){
            alert('Exam created successfully!');
            this._Share.changeSection('');
          }
          else
            alert(response.message);
          this._Share.changeisloading(false);
        }
      },
      error:(err)=>{
        alert(err.error.message);
        this._Share.changeisloading(false);
      }
    });
  }
}
