import type { InfiniteData } from "@tanstack/react-query";

export const reorderInfiniteData = <
  T,
  TPage extends { results: T[] },
  TPageParam,
>(
  data: InfiniteData<TPage, TPageParam>,
  items: T[],
): InfiniteData<TPage, TPageParam> => {
  let offset = 0;

  return {
    ...data,
    pages: data.pages.map((page) => {
      const results = items.slice(offset, offset + page.results.length);
      offset += page.results.length;
      return { ...page, results };
    }),
  };
};
