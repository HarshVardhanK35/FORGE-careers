// Bounds and slicing shared by fixed-size and height-aware paginated lists.
export function paginate<T>(items: readonly T[], pageSize: number, requestedPage: number) {
  const size = Math.max(1, Math.floor(pageSize));
  const pages = Math.max(1, Math.ceil(items.length / size));
  const page = Math.min(Math.max(0, Math.floor(requestedPage)), pages - 1);
  const start = page * size;
  return { page, pages, start, end: Math.min(start + size, items.length), entries: items.slice(start, start + size) };
}
