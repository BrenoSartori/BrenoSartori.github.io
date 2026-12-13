import { getCollection } from 'astro:content';

export async function listarPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.rascunho);
  return posts.sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}

export const formatarData = (data: Date) =>
  data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
