export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(colName?: string): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[]; success: boolean }>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<Array<{ results: T[]; success: boolean }>>;
  exec(query: string): Promise<unknown>;
}

export interface CloudflareEnv {
  DB?: D1Database;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD_HASH?: string;
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
  CLOUDINARY_CLOUD_NAME?: string;
  CLOUDINARY_API_KEY?: string;
  CLOUDINARY_API_SECRET?: string;
  CLOUDINARY_UPLOAD_FOLDER?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  NEXT_PUBLIC_LOGO_URL?: string;
  NEXT_PUBLIC_COVER_URL?: string;
  NEXT_PUBLIC_CONTACT_EMAIL?: string;
  NEXT_PUBLIC_FACEBOOK_URL?: string;
  NEXT_PUBLIC_INSTAGRAM_URL?: string;
  APP_URL?: string;
  [key: string]: unknown;
}

export interface CloudflareContext {
  env: CloudflareEnv;
  ctx?: {
    waitUntil(promise: Promise<unknown>): void;
  };
}
