export type PostType = 'image' | 'text';
export type PostStatus = 'draft' | 'published';

export interface Post {
  id: string;
  slug: string;
  post_type: PostType;
  title: string | null;
  content: string;
  image_url: string | null;
  image_public_id: string | null;
  status: PostStatus;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export interface DashboardStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  imagePosts: number;
  textPosts: number;
}

export interface PostCreateInput {
  post_type: PostType;
  title?: string | null;
  content: string;
  slug?: string;
  image_url?: string | null;
  image_public_id?: string | null;
  status: PostStatus;
}

export interface PostUpdateInput {
  post_type?: PostType;
  title?: string | null;
  content?: string;
  slug?: string;
  image_url?: string | null;
  image_public_id?: string | null;
  status?: PostStatus;
}

export interface AdminSession {
  username: string;
  exp: number;
}
