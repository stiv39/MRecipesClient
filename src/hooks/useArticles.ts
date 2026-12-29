import { useQuery } from '@tanstack/react-query'
import { ArticleService } from '../services/articleService/articleService'
import { ArticleQuery } from '../store/store'

const service = new ArticleService()

const useArticles = ({ searchTerm, tags }: ArticleQuery) => {
  // An empty search is the same request as no search
  const query: ArticleQuery = { searchTerm: searchTerm?.trim() || undefined, tags }

  return useQuery({
    queryKey: ['articles', query],
    queryFn: () => service.loadArticles(query),
    // Keep the old results on screen while a changed filter loads
    keepPreviousData: true,
    // The list carries all images, so do not load it again on every page
    staleTime: 60 * 1000,
  })
}

export default useArticles
