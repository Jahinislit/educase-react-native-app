import {Post} from '../types';

export const fetchPosts = async (
  page: number,
  limit: number,
): Promise<Post[]> => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`,
  );

  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }

  return response.json();
};