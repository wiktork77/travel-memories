import {Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {PostService} from "../../services/post.service";
import {CommentServiceService} from "../../services/comment-service.service";
import {PostComment} from "../../models/comment.model";

@Component({
  selector: 'app-post-comment-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post-comment-modal.component.html',
  styleUrls: ['./post-comment-modal.component.scss']
})
export class PostCommentModalComponent {
  @Input() postId!: number;
  @Input() username!: string;

  comments: PostComment[] = [];
  content: string = '';
  isLoading: boolean = true;

  constructor(
    public activeModal: NgbActiveModal,
    private commentService: CommentServiceService
  ) {}

  ngOnInit() {
    this.loadComments();
  }

  loadComments() {
    this.commentService.getCommentsByPostId(this.postId).subscribe({
      next: (data) => {
        this.comments = data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  submit() {
    console.log(this.content)
    if (this.content.trim()) {
      this.activeModal.close({
        text: this.content,
        postId: this.postId
      });
    }
  }
}
