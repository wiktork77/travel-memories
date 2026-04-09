import { Component } from '@angular/core';
import {PostItem} from '../post-item/post-item';

@Component({
  selector: 'app-post-list',
  imports: [
    PostItem
  ],
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss',
  standalone: true
})
export class PostList {
  posts = [
    {
      id: 1,
      text: 'Today me was ate chicken and played basketball! 🏀🍗',
      image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c'
    },
    {
      id: 2,
      text: 'Amazing view from the mountains. Travel is life! 🏔️',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b'
    },
    {
      id: 3,
      text: 'Pizza night with friends. Best pepperoni in town. 🍕',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591'
    },
    {
      id: 4,
      text: 'Finally started my master thesis project in Angular! 💻',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97'
    }
  ];
}
