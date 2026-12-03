import { CMS_REVALIDATE_SECONDS } from '@/config/isr'
import { readField, withOptions } from '@directus/sdk'

import directus from '../../../common/lib/directus'
import type { ArticleTag } from '../types/Article.type'

/**
 * The tags an editor can pick for an article, in the order the CMS lists them.
 *
 * They are read from the choices on the `tag` dropdown in Directus, not kept
 * in code, so a tag added there shows up on the site without a deploy.
 *
 * This depends on the public policy being allowed to read the `article.tag`
 * field definition, which is a system collection permission separate from
 * reading articles. If that read fails the news page drops the tag filter and
 * lists every article, so the error is logged instead of failing the render.
 */
export async function fetchArticleTags(): Promise<ArticleTag[]> {
  try {
    const field = await directus.request(
      withOptions(readField('article', 'tag'), {
        next: {
          revalidate: CMS_REVALIDATE_SECONDS,
          tags: ['cms', 'cms:article'],
        },
      }),
    )

    const choices: unknown = field.meta?.options?.choices
    if (!Array.isArray(choices)) return []

    return choices.flatMap((choice) =>
      typeof choice?.value === 'string' && typeof choice?.text === 'string'
        ? [{ value: choice.value, label: choice.text }]
        : [],
    )
  } catch (error) {
    console.error(
      `Failed to fetch article tags: ${error instanceof Error ? error.message : String(error)}`,
    )
    return []
  }
}
