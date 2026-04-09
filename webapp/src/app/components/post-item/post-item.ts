import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-post-item',
  imports: [],
  templateUrl: './post-item.html',
  styleUrl: './post-item.scss',
  standalone: true
})
export class PostItem {
  @Input() content: string = '';
  @Input() imageUrl: string = '';
}
