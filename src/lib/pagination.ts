// Shared paging for the /rankings and /category lists. Page 1 lives at the base URL,
// page N at `${base}/page/N`. All pages are prerendered (static export), and the
// numbered links are plain <a> tags so search engines can follow them.
export const PER_PAGE = 24;

export function pageCount(total: number) {
  return Math.max(1, Math.ceil(total / PER_PAGE));
}

export function pageSlice<T>(items: T[], page: number) {
  return items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
}

export function pageHref(base: string, page: number) {
  return page <= 1 ? base : `${base}/page/${page}`;
}

/** Static params for pages 2..N (page 1 is the base route). */
export function extraPageParams(total: number) {
  return Array.from({ length: pageCount(total) - 1 }, (_, i) => ({ n: String(i + 2) }));
}
