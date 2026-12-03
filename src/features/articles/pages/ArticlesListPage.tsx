import { fetchNewsAndEventsPage } from '@/common/api/fetchNewsAndEventsPage'
import { Grid } from '@/common/components/Grid/Grid'
import { RichTextPreview } from '@/common/components/RichTextPreview/RichTextPreview'
import { Section } from '@/common/components/Section/Section'
import Typography from '@/common/components/Typography/Typography'
import type { SearchParams } from '@/common/types/SearchParams'
import { fetchArticleTags } from '@/features/articles/api/fetchArticleTags'
import { fetchArticles } from '@/features/articles/api/fetchArticles'
import { ArticleCard } from '@/features/articles/components/ArticleCard/ArticleCard'
import { ArticleTagFilter } from '@/features/articles/components/ArticleTagFilter/ArticleTagFilter'
import { parseTagParam } from '@/features/articles/utils/articleTags'

export async function ArticlesListPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const [page, tags] = await Promise.all([
    fetchNewsAndEventsPage(),
    fetchArticleTags(),
  ])
  const activeTag = parseTagParam(params.tag, tags)
  const articles = await fetchArticles({ tag: activeTag })

  // Picking a highlighted post is optional in the CMS, so the field is often
  // null. When it is unset the page just lists every article in the grid.
  // It is also hidden while a tag is selected, since it may not carry that
  // tag. The grid then lists every match, the highlighted article included.
  const highlightedPost = activeTag ? null : (page?.highlighted_post ?? null)

  return (
    <>
      <Section color='white'>
        <Typography variant='h1'>{page?.title}</Typography>
        {page?.text && <RichTextPreview htmlContent={page.text} />}
        <ArticleTagFilter tags={tags} activeTag={activeTag} />
        {highlightedPost && (
          <ArticleCard
            isHighlighted
            className='max-w-full'
            {...highlightedPost}
          />
        )}
      </Section>
      <Section color='white'>
        {activeTag && articles.length === 0 ? (
          <Typography variant='body' className='text-gray-500'>
            Нет новостей с этим тегом.
          </Typography>
        ) : (
          <Grid isScrollable={false} columns={2} gap={6}>
            {articles.map((article) =>
              article.title === highlightedPost?.title ? null : (
                <ArticleCard
                  key={article.id}
                  slug={article.slug}
                  title={article.title}
                  perex={article.perex}
                  image={article.image}
                  date_created={article.date_created}
                  id={article.id}
                />
              ),
            )}
          </Grid>
        )}
      </Section>
    </>
  )
}
