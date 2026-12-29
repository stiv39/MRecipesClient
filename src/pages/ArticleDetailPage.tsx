import { Link, useParams } from 'react-router-dom'
import { Alert, Skeleton } from '@mui/material'
import useArticle from '../hooks/useArticle'
import useArticles from '../hooks/useArticles'
import useArticleStore from '../store/store'
import { AddComment, ArticleCard, CommentItem, RecipeImage } from '../components'
import { ArticleDetails } from '../services/articleService/types'
import { getErrorMessage } from '../utils/apiError'
import { FormatDate, SplitIntro } from '../utils/utils'

const RelatedArticles: React.FC<{ article: ArticleDetails }> = ({ article }) => {
  const { data } = useArticles({ tags: [] })

  const sharedTags = (tags: string[]) => tags.filter((t) => article.tags.includes(t)).length
  const related = (data ?? [])
    .filter((x) => x.id !== article.id)
    .sort((a, b) => sharedTags(b.tags) - sharedTags(a.tags))
    .slice(0, 3)

  return related.length === 0 ? null : (
    <section className="wrap flex flex-col gap-8 pt-22">
      <h2 className="title-md">Ďalšie recepty</h2>
      <div className="recipe-grid">
        {related.map((x) => (
          <ArticleCard key={x.id} article={x} />
        ))}
      </div>
    </section>
  )
}

const columns = 'flex flex-wrap gap-x-18 gap-y-9'
const sideColumn = 'min-w-0 flex-[1_1_min(320px,100%)]'
const mainColumn = 'min-w-0 flex-[2_1_min(480px,100%)]'

export const ArticleDetailPage: React.FC = () => {
  const { articleId } = useParams()
  const { data, isLoading, error } = useArticle(articleId!)
  const setSearchTerm = useArticleStore((s) => s.setSearchTerm)
  const setTags = useArticleStore((s) => s.setTags)

  if (isLoading) {
    return (
      <div aria-busy className="wrap flex flex-wrap items-center gap-x-16 gap-y-9 pt-10">
        <div className="flex-[1_1_min(400px,100%)]">
          <Skeleton variant="text" sx={{ fontSize: 64 }} />
          <Skeleton variant="text" sx={{ fontSize: 64 }} width="60%" />
          <Skeleton variant="text" />
          <Skeleton variant="text" />
        </div>
        <div className="flex-[1.15_1_min(420px,100%)]">
          <Skeleton variant="rounded" height="auto" sx={{ aspectRatio: '5 / 4', borderRadius: '18px' }} />
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="wrap flex flex-col items-start gap-6 pt-16">
        {error ? (
          <Alert severity="error">{getErrorMessage(error)}</Alert>
        ) : (
          <h1 className="title-lg">Tento recept sa nenašiel.</h1>
        )}
        <Link to="/search" className="btn btn-primary">
          Zobraziť všetky recepty
        </Link>
      </div>
    )
  }

  const { intro, rest } = SplitIntro(data.description)

  const showCategory = (tag: string) => {
    setSearchTerm('')
    setTags([tag])
  }

  // The key clears ticked ingredients and the comment form when another recipe opens
  return (
    <article key={data.id}>
      <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-9 pt-10">
        <div className="flex min-w-0 flex-[1_1_min(400px,100%)] flex-col gap-5.5">
          <div className="flex flex-wrap gap-2">
            {data.tags.map((tag) => (
              <Link
                key={tag}
                to="/search"
                onClick={() => showCategory(tag)}
                className="inline-flex min-h-11 items-center rounded-full bg-mint px-4.5 text-[15px] font-semibold text-leaf hover:underline"
              >
                {tag}
              </Link>
            ))}
          </div>
          <h1 className="title-xl">{data.title}</h1>
          {intro && <p className="text-xl leading-normal text-pretty">{intro}</p>}
          <p className="text-[15px] text-muted">{FormatDate(data.dateAdded)}</p>
        </div>
        <RecipeImage
          image={data.image}
          alt={data.title}
          className="aspect-[5/4] w-full min-w-0 flex-[1.15_1_min(420px,100%)] rounded-[18px]"
        />
      </div>

      <div className={`wrap items-start pt-18 ${columns}`}>
        <section className={`rounded-[18px] bg-mint p-[clamp(24px,2.6vw,36px)] ${sideColumn}`}>
          <h2 className="title-sm mb-3.5">Ingrediencie</h2>
          <ul className="divide-y divide-[#c9d8cc]">
            {data.ingredients.map((ingredient, index) => (
              <li key={index}>
                <label className="flex min-h-[46px] cursor-pointer items-center gap-3.5 py-1.5">
                  <input type="checkbox" className="peer size-5 flex-none accent-leaf" />
                  <span className="min-w-0 break-words peer-checked:text-muted peer-checked:line-through">
                    {ingredient}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
        <section className={mainColumn}>
          <h2 className="title-md mb-8">Postup</h2>
          <ol className="flex flex-col gap-9">
            {data.steps.map((step, index) => (
              <li key={index} className="flex gap-[clamp(16px,2vw,28px)]">
                <span
                  aria-hidden
                  className="flex size-12 flex-none items-center justify-center rounded-full bg-leaf font-display text-[21px] font-bold text-white"
                >
                  {index + 1}
                </span>
                <p className="max-w-[62ch] min-w-0 pt-2 text-lg leading-[1.65] break-words whitespace-pre-line">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {rest && (
        <section className="wrap pt-18">
          <div className={`border-t border-line pt-12 ${columns}`}>
            <h2 className={`title-md ${sideColumn}`}>O recepte</h2>
            <p className={`max-w-[68ch] break-words whitespace-pre-line ${mainColumn}`}>{rest}</p>
          </div>
        </section>
      )}

      <section className="wrap pt-18">
        <div className={`border-t border-line pt-12 ${columns}`}>
          <div className={sideColumn}>
            <h2 className="title-md mb-6">Komentáre</h2>
            {data.articleComments.length === 0 ? (
              <p className="text-muted">Zatiaľ žiadne komentáre.</p>
            ) : (
              <ul className="flex flex-col gap-7">
                {data.articleComments.map((comment) => (
                  <CommentItem
                    key={comment.id}
                    text={comment.description}
                    name={comment.name}
                    date={comment.dateAdded}
                  />
                ))}
              </ul>
            )}
          </div>
          <div className={mainColumn}>
            <AddComment articleId={data.id} />
          </div>
        </div>
      </section>

      <RelatedArticles article={data} />
    </article>
  )
}
