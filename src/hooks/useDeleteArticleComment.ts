import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArticleService } from '../services/articleService/articleService'

const service = new ArticleService()

const useDeleteArticleComment = (articleId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ commentId, token }: { commentId: string; token: string }) =>
      service.deleteArticleComment(commentId, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['article', articleId])
    },
  })
}

export default useDeleteArticleComment
