import { Alert, Button, Grid, TextField } from '@mui/material'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthService } from '../services/authService/authService'
import { getErrorMessage } from '../utils/apiError'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
 
  const handleLogin = async () => {
    setErr('')

    try {
      const service = new AuthService()
      const res = await service.loginUser({ email: login, password: password })

      localStorage.setItem('mrecipestoken', res.token)
      localStorage.setItem('mrecipesrole', res.role)
      navigate('/admin')
    } catch (ex) {
      const wrongCredentials = axios.isAxiosError(ex) && ex.response?.status === 401
      setErr(wrongCredentials ? 'Nesprávny email alebo heslo.' : getErrorMessage(ex))
    }
  }

  return (
    <Grid container>
      <Grid item xs={12} textAlign={'center'} style={{ marginTop: 20 }}>
        Admin
      </Grid>
      {err && err.length > 0 && (
        <Grid item xs={12} textAlign={'center'} style={{ marginTop: 20 }}>
          <Alert severity="error">{err}</Alert>
        </Grid>
      )}
      <Grid item xs={12} textAlign={'center'} style={{ marginTop: 20 }}>
        <TextField placeholder="login" value={login} onChange={(e) => setLogin(e.target.value)} />
      </Grid>
      <Grid item xs={12} textAlign={'center'} style={{ marginTop: 20 }}>
        <TextField type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Grid>
      <Grid item xs={12} textAlign={'center'} style={{ marginTop: 20 }}>
        <Button onClick={handleLogin} variant="outlined" disabled={login === '' || password === ''}>
          Login
        </Button>
      </Grid>
    </Grid>
  )
}
