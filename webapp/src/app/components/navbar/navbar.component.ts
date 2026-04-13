import {Component, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PostFormModalComponent } from '../post-form-modal/post-form-modal.component';
import {AuthService} from "../../services/auth.service";
import {PostAddDto} from "../../models/post-add-dto.model";
import {PostService} from "../../services/post.service";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Input() onSignOut?: () => void;

  constructor(
    private postService: PostService,
    private authService: AuthService,
    private modalService: NgbModal
  ) {}

  openAddPostModal() {
    const user = this.authService.getUser();
    if (!user) return;


    const modalRef = this.modalService.open(PostFormModalComponent, {
      centered: true,
      size: 'lg',
      backdrop: 'static',
      keyboard: false
    });

    modalRef.componentInstance.userId = user.userId;
    modalRef.componentInstance.username = user.nickname;

    modalRef.result.then((result) => {
      if (result && result.file) {
        const dto: PostAddDto = {
          content: result.content,
          userId: result.userId,
          username: result.username
        };

        this.postService.createPost(dto, result.file).subscribe({
          next: (response) => {
            console.log('Post created successfully!', response);
          },
          error: (err) => console.error('Upload failed', err)
        });
      }
    }).catch(() => {});
  }


  handleSignOut() {
    if (this.onSignOut) {
      this.onSignOut();
    }
  }
}
