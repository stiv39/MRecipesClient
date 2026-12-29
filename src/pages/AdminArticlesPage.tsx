import { Alert, Skeleton } from '@mui/material'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import useArticles from '../hooks/useArticles'
import { RecipeImage } from '../components'
import useDeleteArticle from '../hooks/useDeleteArticle'
import { useEffect, useState } from 'react'
import { ConfirmModal } from '../components/confirmModal'
import { Article } from '../services/articleService/types'
import { getErrorMessage } from '../utils/apiError'
import { FormatDate } from '../utils/utils'

const cell = 'border-b border-line py-3.5 align-middle'

export const AdminArticlesPage: React.FC = () => {
  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [articleId, setArticleId] = useState<string>('')
  const [articleName, setArticleName] = useState<string>('')

  const token = localStorage.getItem('mrecipestoken')

  useEffect(() => {
    if (!token || token.length === 0) {
      navigate('/admin/login')
    }
  }, [token])

  const setArticle = (article: Article) => {
    setArticleId(article.id)
    setArticleName(article.title)
    setIsOpen(true)
  }

  // Always list every recipe, whatever is filtered on the public pages
  const { data: articles, isLoading, error: loadError } = useArticles({ tags: [] })
  const { mutate, error: deleteError } = useDeleteArticle()
  const error = deleteError ?? loadError
  const handleDeleteArticle = () => mutate({ articleId, token: token ?? '' })

  return (
    <div className="wrap flex flex-col gap-9 pt-12 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="title-lg">Recepty</h1>
        <Link to="/admin/new" className="btn btn-primary">
          <Plus aria-hidden size={20} />
          Pridať recept
        </Link>
      </div>
      {error ? <Alert severity="error">{getErrorMessage(error)}</Alert> : null}
      {isLoading && (
        <div aria-busy className="flex flex-col gap-3">
          {[1, 2, 3, 4, 5].map((x) => (
            <Skeleton key={x} variant="rounded" height={76} />
          ))}
        </div>
      )}
      {articles?.length === 0 && <p>Zatiaľ tu nie sú žiadne recepty.</p>}
      {articles && articles.length > 0 && (
        <table className="w-full border-separate border-spacing-0 text-left text-base leading-snug">
          <thead className="text-[15px] text-muted">
            <tr>
              <th scope="col" className={`${cell} pr-3 font-semibold`}>
                Recept
              </th>
              <th scope="col" className={`${cell} hidden px-3 font-semibold lg:table-cell`}>
                Kategórie
              </th>
              <th scope="col" className={`${cell} hidden px-3 font-semibold md:table-cell`}>
                Pridané
              </th>
              <th scope="col" className={`${cell} w-px pl-3 font-semibold`}>
                Akcie
              </th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id}>
                <th scope="row" className={`${cell} pr-3 font-semibold`}>
                  <span className="flex items-center gap-4">
                    <RecipeImage
                      image={article.image}
                      alt=""
                      className="hidden h-[60px] w-[84px] flex-none rounded-lg sm:block"
                    />
                    <span className="min-w-0 break-words">{article.title}</span>
                  </span>
                </th>
                <td className={`${cell} hidden px-3 text-muted lg:table-cell`}>{article.tags.join(', ')}</td>
                <td className={`${cell} hidden px-3 whitespace-nowrap text-muted md:table-cell`}>
                  {FormatDate(article.dateAdded)}
                </td>
                <td className={`${cell} pl-3`}>
                  <span className="flex gap-2">
                    <Link
                      to={`/admin/articles/${article.id}`}
                      aria-label={`Upraviť recept ${article.title}`}
                      className="btn btn-outline min-h-11 min-w-11 px-3 text-[15px] sm:px-4"
                    >
                      <Pencil aria-hidden size={17} />
                      <span className="hidden sm:inline">Upraviť</span>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Vymazať recept ${article.title}`}
                      onClick={() => setArticle(article)}
                      className="btn btn-outline min-h-11 w-11 flex-none p-0 text-tomato"
                    >
                      <Trash2 aria-hidden size={18} />
                    </button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <ConfirmModal
        isOpen={isOpen}
        articleName={articleName}
        onSubmit={handleDeleteArticle}
        handleOpen={(open) => setIsOpen(open)}
      />
    </div>
  )
}
