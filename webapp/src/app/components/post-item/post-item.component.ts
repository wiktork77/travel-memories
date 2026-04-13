import {Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import {Post} from "../../models/post.model";
import {environment} from "../../../environments/environment";
import {NgbActiveModal, NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {AuthService} from "../../services/auth.service";
import {PostService} from "../../services/post.service";
import {PostCommentModalComponent} from "../post-comment-modal/post-comment-modal.component";
import {CommentServiceService} from "../../services/comment-service.service";
import {AddPostCommentDto} from "../../models/comment.model";

@Component({
  selector: 'app-post-item',
  standalone: true,
  imports: [CommonModule, PostCommentModalComponent],
  templateUrl: './post-item.component.html',
  styleUrls: ['./post-item.component.scss']
})
export class PostItemComponent {
  @Input() post!: Post;

  constructor(
    private modalService: NgbModal,
    private authService: AuthService,
    private commentServiceService: CommentServiceService
  ) {}

  get formattedDate() {
    return this.post.createdAt ? new Date(this.post.createdAt).toLocaleDateString() : '';
  }

  transformImageUrl(imageUrl: string) {
    if (imageUrl && (imageUrl.startsWith('http://') || imageUrl.startsWith('https://'))) {
      return imageUrl;
    }
    return `${environment.api.url}${imageUrl}`;
  }

  openCommentModal(postId: number) {
    const user = this.authService.getUser();
    if (!user) {
      alert('You must be logged in to comment!');
      return;
    }

    const modalRef = this.modalService.open(PostCommentModalComponent, {
      centered: true,
      size: 'md'
    });

    modalRef.componentInstance.postId = postId;
    modalRef.componentInstance.username = user.nickname;


    modalRef.result.then((result) => {
      if (result) {
        const commentDto: AddPostCommentDto = {
          text: result.text,
          userId: user.userId,
          username: user.nickname
        };

        this.commentServiceService.addComment(result.postId, commentDto).subscribe({
          next: (response) => {
            console.log('Comment saved!', response);
          },
          error: (err) => console.error('Error adding comment:', err)
        });
      }
    }).catch(() => {
    });
  }}
