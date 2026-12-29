import { ArticleQuery } from '../../store/store'

export type IArticleService = {
  loadArticles(query: ArticleQuery): Promise<Article[]>
  addNewArticle(article: AddArticle, token: string): Promise<string>
  updateArticle(article: AddArticle, token: string): Promise<void>
  deleteArticle(articleId: string, token: string): Promise<void>
  addArticleComment(newComment: AddArticleComment): Promise<void>
  deleteArticleComment(commentId: string, token: string): Promise<boolean>
}

export type ArticleResponse = {
  items: Article[]
}

export type Article = {
  author: string
  id: string
  tags: string[]
  title: string
  image: string
  dateAdded: string
}

export type AddArticle = {
  title: string
  description: string
  steps: string[]
  tags: string[]
  ingredients: string[]
  id?: string
  image?: FormData
}

export type ArticleDetails = {
  author: string
  description: string
  id: string
  tags: string[]
  title: string
  dateAdded: string
  ingredients: string[]
  steps: string[]
  image: string
  articleComments: ArticleComment[]
}

export type ArticleComment = {
  id: string
  name: string
  description: string
  dateAdded: string
}

export type AddArticleComment = {
  articleId: string
  name: string
  description: string
}

export type Ingredient = {
  id: string
  value: string
}
