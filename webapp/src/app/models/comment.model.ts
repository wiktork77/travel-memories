export interface PostComment {
  id?: number;
  userId: string;
  username: string;
  text: string;
  date?: string;
  postId: number;
}

export interface AddPostCommentDto {
  userId: string;
  username: string;
  text: string;
}
