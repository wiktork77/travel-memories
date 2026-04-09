import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {PostItem} from './components/post-item/post-item';
import {Navbar} from './components/navbar/navbar';
import {PostList} from './components/post-list/post-list';
import {PostForm} from './components/post-form/post-form';
import {CommentModal} from './components/comment-modal/comment-modal';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    PostForm,
    PostList,
    PostItem,
    CommentModal
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true
})
export class App {
  protected readonly title = signal('webapp');
}
