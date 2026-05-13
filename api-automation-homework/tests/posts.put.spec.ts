import { expect, test } from '@playwright/test';
import {
  expectUpdatedPostMatchesPayload,
  type PostResponse,
} from '../src/assertions/postsAssertions';
import { ApiClient } from '../src/clients/apiClient';
import { PostsEndpoint } from '../src/endpoints/postsEndpoint';
import {
  anotherUpdatePostPayload,
  updatePostLongPayload,
  updatePostPayload,
} from '../src/test-data/postsData';

test.describe('PUT /posts/:id', () => {
  let postsEndpoint: PostsEndpoint;

  test.beforeEach(async ({ request }) => {
    postsEndpoint = new PostsEndpoint(new ApiClient(request));
  });

  test('should update post title and body', async () => {
    const postId = 1;
    const response = await postsEndpoint.updatePost(postId, updatePostPayload);

    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as PostResponse;

    expectUpdatedPostMatchesPayload(responseBody, updatePostPayload, postId);
  });

  test('should update another post', async () => {
    const postId = 2;
    const response = await postsEndpoint.updatePost(postId, anotherUpdatePostPayload);

    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as PostResponse;

    expectUpdatedPostMatchesPayload(responseBody, anotherUpdatePostPayload, postId);
  });

  test('should update post with long content', async () => {
    const postId = 1;
    const response = await postsEndpoint.updatePost(postId, updatePostLongPayload);

    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as PostResponse;

    expectUpdatedPostMatchesPayload(responseBody, updatePostLongPayload, postId);
  });
});