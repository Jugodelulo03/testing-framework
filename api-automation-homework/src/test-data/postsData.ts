export interface PostPayload {
  title: string;
  body: string;
  userId: number;
}

export const searchQuery = 'love';

export const validPostPayload: PostPayload = {
  title: 'Learning API automation with Playwright',
  body: 'This homework covers API automation using reusable layers and assertions.',
  userId: 101,
};

export const anotherValidPostPayload: PostPayload = {
  title: 'Contract testing mindset for reliable APIs',
  body: 'Reusable clients and endpoints reduce duplication and keep tests easier to maintain.',
  userId: 202,
};

export const postWithSpecialCharacters: PostPayload = {
  title: 'API test with symbols !@#$%^&*()_+',
  body: 'Validating payloads with accents and punctuation: áéíóú ñ ¿? [] {} <>.',
  userId: 5,
};

export const updatePostPayload: PostPayload = {
  title: 'Updated title for post 1',
  body: 'This post was updated using the Playwright APIRequestContext layer.',
  userId: 11,
};

export const anotherUpdatePostPayload: PostPayload = {
  title: 'Updated title for post 2',
  body: 'This request updates a different post to keep PUT coverage independent and clear.',
  userId: 12,
};

export const updatePostLongPayload: PostPayload = {
  title: 'Updated post with longer content',
  body: 'This update verifies that the framework can handle longer request bodies without relying on persisted server state. It also proves that assertions compare the echoed response against the payload that was sent in the request.',
  userId: 22,
};