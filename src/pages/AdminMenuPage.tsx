import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Alert, Skeleton } from '@mui/material'
import { ArrowRight, Pencil, Plus } from 'lucide-react'
import useArticles from '../hooks/useArticles'
import { RecipeImage } from '../components'
import { getErrorMessage } from '../utils/apiError'
import { FormatDate } from '../utils/utils'

const actions = [
  {
    to: '/admin/new',
    title: 'Pridať recept',
    text: 'Nový recept s fotkou a postupom',
    Icon: Plus,
    color: 'bg-saffron',
  },
  {
    to: '/admin/articles',
    title: 'Upraviť recepty',
    text: 'Všetky recepty na jednom mieste',
    Icon: Pencil,
    color: 'bg-mint',
  },
]

export const AdminMenuPage: React.FC = () => {
  const navigate = useNavigate()

  const token = localStorage.getItem('mrecipestoken')

  useEffect(() => {
    if (!token || token.length === 0) {
      navigate('/admin/login')
    }
  }, [token])

  const { data: articles, isLoading, error } = useArticles({ tags: [] })

  return (
    <div className="wrap flex flex-col gap-9 pt-12 pb-20">
      <h1 className="title-lg">Ahoj, Nika</h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
        {actions.map(({ to, title, text, Icon, color }) => (
          <Link key={to} to={to} className={`group flex items-center gap-5.5 rounded-[18px] p-7 ${color}`}>
            <span className="flex size-14 flex-none items-center justify-center rounded-full bg-leaf text-white">
              <Icon aria-hidden size={24} />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="font-display text-2xl leading-tight font-semibold group-hover:underline">{title}</span>
              <span className="text-base">{text}</span>
            </span>
          </Link>
        ))}
      </div>
      <section>
        <h2 className="title-sm mb-3">Naposledy pridané</h2>
        {error ? <Alert severity="error">{getErrorMessage(error)}</Alert> : null}
        {isLoading && <Skeleton variant="rounded" height={300} />}
        <ul>
          {articles?.slice(0, 5).map((article) => (
            <li key={article.id}>
              <Link
                to={`/admin/articles/${article.id}`}
                className="group flex items-center gap-4.5 border-b border-line py-3.5"
              >
                <RecipeImage image={article.image} alt="" className="h-[60px] w-[84px] flex-none rounded-lg" />
                <span className="flex min-w-0 flex-1 flex-col leading-snug">
                  <span className="font-semibold break-words group-hover:underline">{article.title}</span>
                  <span className="text-[15px] text-muted">{FormatDate(article.dateAdded)}</span>
                </span>
                <ArrowRight aria-hidden size={20} className="flex-none" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
