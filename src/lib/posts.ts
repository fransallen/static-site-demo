import { getCollection, type CollectionEntry } from "astro:content";

export const PAGE_SIZE = 50;

export async function sortedPosts(): Promise<CollectionEntry<"posts">[]> {
  const posts = await getCollection("posts");
  return posts.sort(
    (a, b) =>
      b.data.published.valueOf() - a.data.published.valueOf() ||
      a.id.localeCompare(b.id),
  );
}

export function pageHref(page: number): string {
  return page === 1 ? "/" : `/page/${page}`;
}
