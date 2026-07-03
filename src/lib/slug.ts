// Pure, client-safe slugifier (no fs) so both server pages and the client
// TopNav can derive the same category URL.
export function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, '-');
}
