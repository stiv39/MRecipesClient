import { IAuthService, LoginRequest, LoginResponse } from './types'
import axios from 'axios'

const baseurl = 'https://localhost:7200'

export class AuthService implements IAuthService {
  loginUser = async (request: LoginRequest): Promise<LoginResponse> => {
    const response = await axios.post(`${baseurl}/login`, { ...request })
    return response.data
  }
}
