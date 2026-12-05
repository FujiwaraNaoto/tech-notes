import { getCollection } from 'astro:content';

/** 公開済み記事を新しい順で取得（draft は本番ビルドから除外） */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
