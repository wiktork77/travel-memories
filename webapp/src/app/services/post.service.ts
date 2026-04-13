import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable, Subject, tap} from 'rxjs';
import { PostAddDto } from '../models/post-add-dto.model';
import {environment} from "../../environments/environment";
import {Post} from "../models/post.model";
import {AddPostCommentDto} from "../models/comment.model";

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiUrl = `${environment.api.url}/api/posts`;

  private postAddedSource = new Subject<void>();
  postAdded$ = this.postAddedSource.asObservable();


  constructor(private http: HttpClient) {}

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl);
  }

  createPost(dto: PostAddDto, file: File): Observable<any> {

    const formData = new FormData();

    const blob = new Blob([JSON.stringify(dto)], { type: 'application/json' });
    formData.append('data', blob);
    formData.append('file', file);

    console.log("sending on " + this.apiUrl)

    return this.http.post(this.apiUrl, formData).pipe(
      tap(() => {
        this.postAddedSource.next();
      })
    );
  }

}
