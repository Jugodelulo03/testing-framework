export const environment = {
  baseURL: process.env.BASE_URL ?? 'https://dummyjson.com',
  endpoints: {
    posts: '/posts',
    searchPosts: '/posts/search',
    createPost: '/posts/add',
  },
} as const;