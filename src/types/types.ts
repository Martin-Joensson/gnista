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

export interface Tag {
  name: string;
  score: number;
  posts: string[];
}
