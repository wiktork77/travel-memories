import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostCommentModalComponent } from './post-comment-modal.component';

describe('PostCommentModalComponent', () => {
  let component: PostCommentModalComponent;
  let fixture: ComponentFixture<PostCommentModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PostCommentModalComponent]
    });
    fixture = TestBed.createComponent(PostCommentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
