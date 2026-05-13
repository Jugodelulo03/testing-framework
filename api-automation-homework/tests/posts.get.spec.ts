import { expect, test } from '@playwright/test';
import {
  expectPostStructure,
  expectPostsListStructure,
  type PostResponse,
  type PostsListResponse,
} from '../src/assertions/postsAssertions';
import { ApiClient } from '../src/clients/apiClient';
import { PostsEndpoint } from '../src/endpoints/postsEndpoint';
import { searchQuery } from '../src/test-data/postsData';

test.describe('GET /posts', () => {
  let postsEndpoint: PostsEndpoint;

  test.beforeEach(async ({ request }) => {
    postsEndpoint = new PostsEndpoint(new ApiClient(request));
  });

  test('should get all posts', async () => {
    const response = await postsEndpoint.getAllPosts();

    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as PostsListResponse;

    expectPostsListStructure(responseBody);
    expect(responseBody.posts.length).toBeGreaterThan(0);
  });

  test('should get a post by id', async () => {
    const postId = 1;
    const response = await postsEndpoint.getPostById(postId);

    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as PostResponse;

    expectPostStructure(responseBody);
    expect(responseBody.id).toBe(postId);
  });

  test('should search posts by query', async () => {
    const response = await postsEndpoint.searchPosts(searchQuery);

    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as PostsListResponse;
    const matchingPostExists = responseBody.posts.some((post) =>
      `${post.title} ${post.body}`.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    expectPostsListStructure(responseBody);
    expect(matchingPostExists).toBe(true);
  });
});