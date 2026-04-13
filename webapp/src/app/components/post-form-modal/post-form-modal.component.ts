import {Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post.model';
@Component({
  selector: 'app-post-form-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post-form-modal.component.html',
  styleUrls: ['./post-form-modal.component.scss']
})
export class PostFormModalComponent {
  @Input() userId!: string;
  @Input() username!: string;

  content: string = '';
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  constructor(public activeModal: NgbActiveModal) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e) => this.imagePreview = e.target?.result as string;
      reader.readAsDataURL(file);
    }
  }

  submit() {
    const newPostData = {
      content: this.content,
      file: this.selectedFile,
      userId: this.userId,
      username: this.username
    };

    this.activeModal.close(newPostData);
  }
}
