import { HttpEventType, HttpResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FilesUploadService } from 'src/app/Services/files-upload.service';

@Component({
  selector: 'app-add-reports',
  templateUrl: './add-reports.component.html',
  styleUrls: ['./add-reports.component.css']
})
export class AddReportsComponent {

selectedFiles?: FileList;
  currentFile?: File;
  message = '';
  progress = 0;

  constructor(private uploadService: FilesUploadService) { }

  // 1. Capture the file when selected
  selectFile(event: any): void {
    this.selectedFiles = event.target.files;
  }

  // 2. Upload the file
  upload(): void {
    this.progress = 0;

    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0);

      if (file) {
        this.currentFile = file;

        this.uploadService.upload(this.currentFile).subscribe({
          next: (event: any) => {
            // Calculate progress percentage
            if (event.type === HttpEventType.UploadProgress) {
              this.progress = Math.round(100 * event.loaded / event.total);
            } else if (event instanceof HttpResponse) {
              this.message = event.body.message;
            }
          },
          error: (err: any) => {
            console.log(err);
            this.progress = 0;

            if (err.error && err.error.message) {
              this.message = err.error.message;
            } else {
              this.message = 'Could not upload the file!';
            }

            this.currentFile = undefined;
          }
        });
      }
      this.selectedFiles = undefined;
    }
  }
}