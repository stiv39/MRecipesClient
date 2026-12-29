import { IAuthService, LoginRequest, LoginResponse } from './types'
import apiClient from '../apiClient'

export class AuthService implements IAuthService {
  loginUser = async (request: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post('/login', { ...request })
    return response.data
  }
}
