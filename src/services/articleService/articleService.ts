import { ArticleQuery } from '../../store/store'
import { Article, ArticleDetails, IArticleService, AddArticleComment, AddArticle } from './types'
import apiClient from '../apiClient'

export class ArticleService implements IArticleService {
  loadArticles = async ({ searchTerm, tags }: ArticleQuery): Promise<Article[]> => {
    try {
      const response = await apiClient.get('/articles', {
        params: { searchTerm: searchTerm, tags: tags.join(',') },
      })
      console.log(response.data)
      return response.data.items
    } catch (ex) {
      console.error(ex)
      return []
    }
  }

  loadArticleDetails = async (id: string): Promise<ArticleDetails | null> => {
    try {
      if (!id || id === '') return null
      const response = await apiClient.get(`/articles/${id}`)
      return response.data
    } catch (ex) {
      console.error(ex)
      return null
    }
  }

  // The methods below let errors through, so the pages can show why a request failed
  addNewArticle = async (article: AddArticle, token: string): Promise<string> => {
    const response = await apiClient.post('/articles', article.image, {
      headers: { Authorization: 'Bearer ' + token },
    })
    return response.data
  }

  updateArticle = async (article: AddArticle, token: string): Promise<void> => {
    await apiClient.put('/articles', article.image, { headers: { Authorization: 'Bearer ' + token } })
  }

  deleteArticle = async (articleId: string, token: string): Promise<void> => {
    await apiClient.delete(`/articles/${articleId}`, { headers: { Authorization: 'Bearer ' + token } })
  }

  addArticleComment = async ({ articleId, name, description }: AddArticleComment): Promise<void> => {
    await apiClient.post('/articles/comment', { articleId, name, description })
  }

  deleteArticleComment = async (commentId: string, token: string): Promise<boolean> => {
    try {
      const response = await apiClient.delete(`/articles/comment/${commentId}`, {
        headers: { Authorization: 'Bearer ' + token },
      })
      return response.status === 204
    } catch (ex) {
      console.error('error while deleting comment', ex)
      return false
    }
  }
}
