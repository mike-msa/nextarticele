export interface createArticle {
  title: string;
  description: string;
}
export interface UpdateArticle {
  title?: string;
  description?: string;
}
export interface RegisterUser {
  username: string;
  email: string;
  password: string;
}
export interface LoginUser {
  email: string;
  password: string;
}

export interface userUpdate {
  email?: string;
  password?: string;
  username?: string;
}
export interface CreatComment {
  text: string;
  articleId: number;
}
export interface UpdateComment {
  text: string;
}
