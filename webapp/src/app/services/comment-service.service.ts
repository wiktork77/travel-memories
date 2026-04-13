import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment";
import {AddPostCommentDto} from "../models/comment.model";
import {Observable, Subject, tap} from "rxjs";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class CommentServiceService {
  private apiUrl = `${environment.api.url}/api/comments`;

  private commentAddedSource = new Subject<void>();
  commentAdded$ = this.commentAddedSource.asObservable();

  constructor(private http: HttpClient) {}


  addComment(postId: number, content: AddPostCommentDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/post/${postId}`, content).pipe(
      tap(() => {
        this.commentAddedSource.next();
      })
    );
  }

  getCommentsByPostId(postId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/post/${postId}`);
  }
}
