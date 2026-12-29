import { Alert } from '@mui/material'
import useArticleStore from '../store/store'
import useArticles from '../hooks/useArticles'
import useCategories from '../hooks/useCategories'
import { ArticleCard, ArticleCardSkeleton } from '../components'
import { DebounceInput } from '../components/debounceInput'
import { getErrorMessage } from '../utils/apiError'
import { FormatRecipeCount } from '../utils/utils'

export const SearchPage: React.FC = () => {
  const query = useArticleStore((s) => s.articleQuery)
  const setSearchTerm = useArticleStore((s) => s.setSearchTerm)
  const setTags = useArticleStore((s) => s.setTags)

  const { data: articles, isLoading, isPreviousData, error } = useArticles(query)
  const { data: categories } = useCategories()

  const selectedCategory = query.tags[0] ?? ''
  const options = [{ label: 'Všetky', value: '' }, ...(categories ?? []).map((x) => ({ label: x.name, value: x.name }))]

  const showAll = () => {
    setSearchTerm('')
    setTags([])
  }

  return (
    <div className="wrap flex flex-col gap-8 pt-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="title-xl">Recepty</h1>
        <div className="min-w-[min(280px,100%)] flex-[0_1_400px]">
          <DebounceInput label="Hľadať recept" value={query.searchTerm ?? ''} handleChange={setSearchTerm} />
        </div>
      </div>
      <div role="group" aria-label="Kategórie" className="flex flex-wrap gap-2.5">
        {options.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            className="chip"
            aria-pressed={value === selectedCategory}
            onClick={() => setTags(value ? [value] : [])}
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="min-h-[1.6em] text-base text-muted">
        {articles && !error ? FormatRecipeCount(articles.length) : ''}
      </p>
      {error ? <Alert severity="error">{getErrorMessage(error)}</Alert> : null}
      {articles?.length === 0 && (
        <div className="flex flex-col items-center gap-4.5 rounded-[18px] bg-mint px-6 py-14 text-center">
          <p className="title-sm">Ups! Žiadne recepty sa nenašli.</p>
          <button type="button" onClick={showAll} className="btn btn-primary">
            Zobraziť všetky recepty
          </button>
        </div>
      )}
      <div className={`recipe-grid transition-opacity ${isPreviousData ? 'opacity-50' : ''}`}>
        {isLoading && [1, 2, 3, 4, 5, 6].map((x) => <ArticleCardSkeleton key={x} />)}
        {articles?.map((article) => <ArticleCard key={article.id} article={article} />)}
      </div>
    </div>
  )
}
