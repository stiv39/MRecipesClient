import React, { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Skeleton } from '@mui/material'
import { ArrowRight, Search } from 'lucide-react'
import useArticleStore from '../store/store'
import useArticle from '../hooks/useArticle'
import useArticles from '../hooks/useArticles'
import useCategories from '../hooks/useCategories'
import { ArticleCard, ArticleCardSkeleton, RecipeImage } from '../components'
import { Article } from '../services/articleService/types'
import { getErrorMessage } from '../utils/apiError'
import { SplitIntro } from '../utils/utils'

const FeaturedArticle: React.FC<{ article: Article }> = ({ article }) => {
  // The list has no descriptions, so the newest recipe is loaded on its own
  const { data: details } = useArticle(article.id)
  const intro = details ? SplitIntro(details.description).intro : ''

  return (
    <Link to={`/articles/${article.id}`} className="group flex flex-wrap overflow-hidden rounded-[18px] bg-mint">
      <RecipeImage image={article.image} alt="" className="aspect-[3/2] w-full min-w-0 flex-[1.35_1_min(400px,100%)]" />
      <span className="flex min-w-0 flex-[1_1_min(300px,100%)] flex-col justify-center gap-4 p-[clamp(24px,3.4vw,48px)]">
        <span className="text-[15px] text-muted">{article.tags.join(', ')}</span>
        <span className="title-md">{article.title}</span>
        {intro && <span>{intro}</span>}
        <span className="inline-flex items-center gap-2 font-semibold group-hover:underline">
          Pozrieť recept
          <ArrowRight aria-hidden size={18} />
        </span>
      </span>
    </Link>
  )
}

export const MainPage: React.FC = () => {
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')
  const { data: categories } = useCategories()

  // The category picked on the search page must not limit the newest recipes here
  const { data: articles, isLoading, error } = useArticles({ tags: [] })

  const setSearchTerm = useArticleStore((s) => s.setSearchTerm)
  const setTags = useArticleStore((s) => s.setTags)

  // Without a category, the search page shows all recipes
  const setFilter = (searchTerm: string, category?: string) => {
    setSearchTerm(searchTerm)
    setTags(category ? [category] : [])
  }

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    setFilter(searchText.trim())
    navigate('/search')
  }

  const pictured = categories?.filter((x) => x.hasImage) ?? []
  const others = categories?.filter((x) => !x.hasImage) ?? []

  return (
    <>
      <div className="bg-leaf text-white">
        <div className="wrap flex flex-wrap items-center gap-x-14 gap-y-6 pt-8">
          <div className="flex min-w-0 flex-[1_1_min(440px,100%)] flex-col gap-8 pt-8 lg:pb-18">
            <h1 className="title-xl">Ahoj, ja som Nika a toto sú moje recepty.</h1>
            <form role="search" onSubmit={handleSearch} className="flex max-w-[540px] flex-wrap gap-2.5">
              <input
                type="search"
                aria-label="Hľadať recept"
                placeholder="Hľadaj recept, napríklad rizoto"
                className="field min-h-14 w-auto flex-[1_1_240px] border-transparent"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <button type="submit" className="btn btn-accent min-h-14">
                <Search aria-hidden size={20} />
                Hľadať
              </button>
            </form>
          </div>
          <div className="-mb-16 flex min-w-0 flex-[1_1_min(420px,100%)] justify-center">
            <img
              src="/assets/hero.jpg"
              alt="Paradajková polievka s krutónmi, pohľad zhora"
              className="aspect-square w-[min(560px,100%)] rounded-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="wrap flex flex-col gap-22 pt-30">
        {categories && categories.length > 0 && (
          <section className="flex flex-col gap-8">
            <h2 className="title-md">Kategórie</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-x-6 gap-y-7">
              {pictured.map(({ tagId, name }) => (
                <Link
                  key={tagId}
                  to="/search"
                  onClick={() => setFilter('', name)}
                  className="flex flex-col items-center gap-3.5 font-semibold hover:underline"
                >
                  <img
                    src={`/assets/categories/${tagId}.jpg`}
                    alt=""
                    className="aspect-square w-full max-w-[190px] rounded-full object-cover"
                  />
                  {name}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {others.map(({ tagId, name }) => (
                <Link key={tagId} to="/search" onClick={() => setFilter('', name)} className="chip">
                  {name}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="title-md">Najnovšie</h2>
            <Link
              to="/search"
              onClick={() => setFilter('')}
              className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
            >
              Všetky recepty
              <ArrowRight aria-hidden size={18} />
            </Link>
          </div>
          {error ? <Alert severity="error">{getErrorMessage(error)}</Alert> : null}
          {isLoading && (
            <>
              <Skeleton variant="rounded" height={420} sx={{ borderRadius: '18px' }} />
              <div className="recipe-grid">
                {[1, 2, 3].map((x) => (
                  <ArticleCardSkeleton key={x} />
                ))}
              </div>
            </>
          )}
          {articles && articles.length > 0 && <FeaturedArticle article={articles[0]} />}
          {articles && articles.length > 1 && (
            <div className="recipe-grid">
              {articles.slice(1, 4).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
          {articles?.length === 0 && <p>Zatiaľ tu nie sú žiadne recepty.</p>}
        </section>
      </div>
    </>
  )
}
