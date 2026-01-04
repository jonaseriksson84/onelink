import { defineCollection, z } from 'astro:content';

const bio = defineCollection({
  type: 'content',
});

export const collections = { bio };
