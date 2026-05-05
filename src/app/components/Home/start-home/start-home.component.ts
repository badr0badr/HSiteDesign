import { Component, HostListener, OnInit } from '@angular/core';
import { GetGraduatedView } from 'src/app/interface/student-data';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';
import { Post } from 'src/app/interface/others';
import { HomeService } from 'src/app/Services/home.service';
import { Subscription } from 'rxjs';

declare var bootstrap: any;

@Component({
  selector: 'app-start-home',
  templateUrl: './start-home.component.html',
  styleUrls: ['./start-home.component.css']
})
export class StartHomeComponent implements OnInit {
  Posts: Post[] = [];
  sliderImages: any[] = [];
  isAdmin: boolean = true; 
  Graduated: GetGraduatedView[] = [];
  IsAll: boolean = true;
  filterGraduated: GetGraduatedView[] = [];
  hasShownPopup = false;
  imageUrls: string[] = [];
    LoginRole: string = '';
    private subscription5: Subscription = new Subscription();
  constructor(
    private _Share: ShareService, 
    private _StudentService: StudentService,
    private _HomeService: HomeService 
  ) { }

  ngOnInit(): void {
    this.subscription5 = this._Share.LoginRole.subscribe((e) => { this.LoginRole = e; });
    this.GetGraduated();
    this.GetImageUrls();
  }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this._HomeService.uploadImage(file).subscribe({
        next: () => {
          alert('تم الرفع بنجاح');
          this.GetImageUrls(); 
        },
        error: (err) => console.error('خطأ في الرفع', err)
      });
    }
  }
  DeleteImage(url: string) {
    this._HomeService.deleteImage(url).subscribe({
      next: () => {
        alert('تم الحذف بنجاح');
        this.GetImageUrls(); 
      },
      error: (err) => console.error('خطأ في الحذف', err)
    });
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
  GetImageUrls() {
    this._Share.changeisloading(true);
    this._HomeService.GetImageUrls().subscribe({
      next: (response) => {
        if (response) {
          this.imageUrls = response;
          this._Share.changeisloading(false);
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

  // ------------emoji--------------------------
  reactions = [
    { icon: '😍', label: 'Happy', value: 10, color: '#2eb82e' },
    { icon: '😐', label: 'Neutral', value: 5, color: '#ffad33' },
    { icon: '😢', label: 'Sad', value: 1, color: '#ff4d4d' }
  ];

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (event.clientY < 5 && !this.hasShownPopup) {
      this.showExitModal();
    }
  }

  showExitModal() {
    const modalElement = document.getElementById('ratingModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      this.hasShownPopup = true;
    }
  }

  submitRating(reaction: any) {
    console.log('User Reaction:', reaction);
    const modalElement = document.getElementById('ratingModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) {
      modal.hide();
    }
  }
}