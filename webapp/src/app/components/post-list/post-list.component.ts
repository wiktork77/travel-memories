import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {Post} from "../../models/post.model";
import {PostItemComponent} from "../post-item/post-item.component";
import {PostService} from "../../services/post.service";
import {environment} from "../../../environments/environment";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, PostItemComponent],
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
  posts: Post[] = [];
  private postSubscription?: Subscription;

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts()

    this.postSubscription = this.postService.postAdded$.subscribe(() => {
      this.loadPosts();
    });
  }

  loadPosts(): void {
    this.postService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
      },
      error: (err) => {
        console.error('Error loading posts: ', err);
      }
    });
  }

}
