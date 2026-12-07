import type { Credentials, Post, SessionResult } from './types';

type Fetcher = typeof fetch;
export declare function createApiClient(options?: { baseUrl?: string; fetcher?: Fetcher }): {
  signIn(input: Credentials): Promise<SessionResult>;
  signUp(input: Credentials): Promise<SessionResult>;
  listPosts(): Promise<Post[]>;
  createPost(input: Record<string, unknown>): Promise<unknown>;
  exportData(): Promise<unknown>;
};
export declare const apiClient: ReturnType<typeof createApiClient>;
