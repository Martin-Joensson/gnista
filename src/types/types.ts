export interface InspirationPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  imageUrl: string;
  externalUrl: string;
  sourceType: string;
  tags: string[];
  createdAt: string;
  editedAt: string;
}

export interface Post {
  id: string;
  type: string;
  author?: string;
  title?: string;
  summary?: string;
  content?: string;
  imageUrl?: string;
  externalUrl?: string;
  sourceType: string;
  course?: Course;
  userId: string;
  user: User;
  tags: string[];
  createdAt: string;
  editedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  posts: Post[];
}

export interface Tag {
  name: string;
  score: number;
  posts: string[];
}

export interface Course {
  postId: string;
  post: Post;
  teacher?: string;
  price?: number;
  hours?: number;
  pricePerHour?: number;
  courseDates: Date[];
}
