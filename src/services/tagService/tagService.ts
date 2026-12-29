import { Tag, ITagService } from './types'
import apiClient from '../apiClient'

export class TagService implements ITagService {
  loadCategories = async (): Promise<Tag[]> => {
    try {
      const response = await apiClient.get('/tags')
      return response.data
    } catch (ex) {
      console.error(ex)
      return []
    }
  }
}
