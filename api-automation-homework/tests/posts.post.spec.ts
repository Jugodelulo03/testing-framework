import { expect, test } from '@playwright/test';
import {
  expectCreatedPostMatchesPayload,
  type PostResponse,
} from '../src/assertions/postsAssertions';
import { ApiClient } from '../src/clients/apiClient';
import { PostsEndpoint } from '../src/endpoints/postsEndpoint';
import {
  anotherValidPostPayload,
  postWithSpecialCharacters,
  validPostPayload,
} from '../src/test-data/postsData';

test.describe('POST /posts/add', () => {
  let postsEndpoint: PostsEndpoint;

  test.beforeEach(async ({ request }) => {
    postsEndpoint = new PostsEndpoint(new ApiClient(request));
  });

  test('should create a post with valid data', async () => {
    const response = await postsEndpoint.createPost(validPostPayload);

    expect(response.status()).toBe(201);

    const responseBody = (await response.json()) as PostResponse;

    expectCreatedPostMatchesPayload(responseBody, validPostPayload);
  });

  test('should create a post with another user id', async () => {
    const response = await postsEndpoint.createPost(anotherValidPostPayload);

    expect(response.status()).toBe(201);

    const responseBody = (await response.json()) as PostResponse;

    expectCreatedPostMatchesPayload(responseBody, anotherValidPostPayload);
  });

  test('should create a post with special characters', async () => {
    const response = await postsEndpoint.createPost(postWithSpecialCharacters);

    expect(response.status()).toBe(201);

    const responseBody = (await response.json()) as PostResponse;

    expectCreatedPostMatchesPayload(responseBody, postWithSpecialCharacters);
  });
});