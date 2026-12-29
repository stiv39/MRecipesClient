import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArticleService } from '../services/articleService/articleService'
import { AddArticle } from '../services/articleService/types'

const service = new ArticleService()

const useAddNewArticle = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ article, token }: { article: AddArticle; token: string }) => service.addNewArticle(article, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['articles'])
    },
  })
}

export default useAddNewArticle
