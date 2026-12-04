import type { InfiniteData } from "@tanstack/react-query";

export function reorderInfiniteData<T, TPage extends { results: T[] }>(
  data: InfiniteData<TPage>,
  items: T[],
): InfiniteData<TPage> {
  let offset = 0;

  return {
    ...data,
    pages: data.pages.map((page) => {
      const results = items.slice(offset, offset + page.results.length);
      offset += page.results.length;
      return { ...page, results };
    }),
  };
}
