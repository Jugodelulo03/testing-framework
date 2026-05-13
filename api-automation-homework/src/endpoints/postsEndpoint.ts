import type { APIResponse } from '@playwright/test';
import { ApiClient } from '../clients/apiClient';
import { environment } from '../config/environment';
import type { PostPayload } from '../test-data/postsData';

export class PostsEndpoint {
  constructor(private readonly apiClient: ApiClient) {}

  getAllPosts(): Promise<APIResponse> {
    return this.apiClient.get(environment.endpoints.posts);
  }

  getPostById(id: number): Promise<APIResponse> {
    return this.apiClient.get(`${environment.endpoints.posts}/${id}`);
  }

  searchPosts(query: string): Promise<APIResponse> {
    return this.apiClient.get(environment.endpoints.searchPosts, { q: query });
  }

  createPost(payload: PostPayload): Promise<APIResponse> {
    return this.apiClient.post(environment.endpoints.createPost, payload);
  }

  updatePost(id: number, payload: PostPayload): Promise<APIResponse> {
    return this.apiClient.put(`${environment.endpoints.posts}/${id}`, payload);
  }
}