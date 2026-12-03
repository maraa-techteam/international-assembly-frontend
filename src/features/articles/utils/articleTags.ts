import type { ArticleTag } from '../types/Article.type'

const NEWS_PATH = '/news-and-events'

/**
 * Reads the `tag` query param, which a visitor can edit by hand.
 *
 * Only one of the CMS tags counts. Anything else means no filter, so a stale
 * or mistyped link lists every article rather than an empty page. When the
 * param is repeated the first value is used, as with `page`.
 */
export function parseTagParam(
  value: string | string[] | undefined,
  tags: ArticleTag[],
): string | null {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return null

  return tags.some((tag) => tag.value === raw) ? raw : null
}

/** Link to the news list filtered by `tag`, or unfiltered for `null`. */
export function getTagHref(tag: string | null) {
  return tag ? `${NEWS_PATH}?tag=${encodeURIComponent(tag)}` : NEWS_PATH
}
