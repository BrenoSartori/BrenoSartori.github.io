import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { listarPosts } from '../posts';
import { SITE } from '../site';

export async function GET(context: APIContext) {
  return rss({
    title: SITE.nome,
    description: SITE.frase,
    site: context.site!,
    customData: '<language>pt-BR</language>',
    items: (await listarPosts()).map((post) => ({
      title: post.data.titulo,
      description: post.data.resumo,
      pubDate: post.data.data,
      link: `/posts/${post.id}/`,
    })),
  });
}
