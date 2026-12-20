import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const posts = (
    await getCollection('docs', ({ id, data }) =>
      id.startsWith('logs/zh/') && !id.endsWith('/index') && Boolean(data.date),
    )
  ).sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0));

  return rss({
    title: 'LOST IN ORBIT',
    description: '关于工程、工具与在轨道上构建东西的笔记。',
    site: context.site ?? 'https://luozhouyang.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/${post.id}/`,
    })),
    customData: '<language>zh-CN</language>',
  });
}
