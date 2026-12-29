import { Alert } from '@mui/material'
import axios from 'axios'
import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthService } from '../services/authService/authService'
import { getErrorMessage } from '../utils/apiError'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setErr('')
    setIsLoading(true)

    try {
      const service = new AuthService()
      const res = await service.loginUser({ email: login, password: password })

      localStorage.setItem('mrecipestoken', res.token)
      localStorage.setItem('mrecipesrole', res.role)
      navigate('/admin')
    } catch (ex) {
      const wrongCredentials = axios.isAxiosError(ex) && ex.response?.status === 401
      setErr(wrongCredentials ? 'Nesprávny email alebo heslo.' : getErrorMessage(ex))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      <div className="flex min-w-0 flex-1 flex-col px-[clamp(20px,5vw,72px)] pt-7 pb-14">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center self-start font-display text-[25px] font-bold tracking-[-0.02em]"
        >
          MRecipes
        </Link>
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center gap-8 py-12">
          <h1 className="title-lg">Prihlásenie</h1>
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {err && <Alert severity="error">{err}</Alert>}
            <div>
              <label htmlFor="login-email" className="field-label">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="username"
                className="field"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="login-password" className="field-label">
                Heslo
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                className="field"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary min-h-[52px]"
              disabled={isLoading || login === '' || password === ''}
            >
              Prihlásiť sa
            </button>
          </form>
        </div>
      </div>
      <div className="hidden flex-[1.2] items-center justify-center overflow-hidden bg-leaf p-12 lg:flex">
        <img src="/assets/hero.jpg" alt="" className="aspect-square w-[min(600px,100%)] rounded-full object-cover" />
      </div>
    </div>
  )
}
