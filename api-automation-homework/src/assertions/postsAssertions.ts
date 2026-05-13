import { expect } from '@playwright/test';
import type { PostPayload } from '../test-data/postsData';

export interface PostResponse {
  id: number;
  title: string;
  body: string;
  userId: number;
  tags?: string[];
  views?: number;
  reactions?: unknown;
}

export interface PostsListResponse {
  posts: PostResponse[];
  total: number;
  skip: number;
  limit: number;
}

export function expectPostStructure(post: PostResponse): void {
  expect(post.id).toBeGreaterThan(0);
  expect(typeof post.title).toBe('string');
  expect(post.title.trim().length).toBeGreaterThan(0);
  expect(typeof post.body).toBe('string');
  expect(post.body.trim().length).toBeGreaterThan(0);
  expect(post.userId).toBeGreaterThan(0);

  if (post.tags !== undefined) {
    expect(Array.isArray(post.tags)).toBe(true);
  }

  if (post.views !== undefined) {
    expect(post.views).toBeGreaterThanOrEqual(0);
  }
}

export function expectPostsListStructure(responseBody: PostsListResponse): void {
  expect(Array.isArray(responseBody.posts)).toBe(true);
  expect(responseBody.posts.length).toBeGreaterThan(0);
  expect(responseBody.total).toBeGreaterThan(0);
  expect(responseBody.skip).toBeGreaterThanOrEqual(0);
  expect(responseBody.limit).toBeGreaterThan(0);
  expect(responseBody.posts.length).toBeLessThanOrEqual(responseBody.limit);
  expect(responseBody.total).toBeGreaterThanOrEqual(responseBody.posts.length);

  expectPostStructure(responseBody.posts[0]);
}

export function expectCreatedPostMatchesPayload(responseBody: PostResponse, payload: PostPayload): void {
  expect(responseBody.id).toBeGreaterThan(0);
  expect(responseBody.title).toBe(payload.title);
  expect(responseBody.body).toBe(payload.body);
  expect(responseBody.userId).toBe(payload.userId);
}

export function expectUpdatedPostMatchesPayload(
  responseBody: PostResponse,
  payload: PostPayload,
  id: number,
): void {
  expect(responseBody.id).toBe(id);
  expect(responseBody.title).toBe(payload.title);
  expect(responseBody.body).toBe(payload.body);
  expect(responseBody.userId).toBe(payload.userId);
}