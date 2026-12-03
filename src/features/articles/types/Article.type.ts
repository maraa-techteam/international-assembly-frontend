export type Article = {
  id: string
  title: string
  date_updated: string
  date_created: string
  content: string
  image: string | null
  slug: string
  perex: string
  tag: string | null
}

/** One choice from the `tag` dropdown on articles in the CMS. */
export type ArticleTag = {
  value: string
  label: string
}
