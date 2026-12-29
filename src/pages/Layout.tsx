import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { AdminNavigationBar, Footer, NavigationBar } from '../components'

const Layout = () => {
  const { pathname } = useLocation()
  const path = pathname.toLowerCase().replace(/\/+$/, '')

  const isLogin = path === '/admin/login'
  const isAdmin = !isLogin && (path === '/admin' || path.startsWith('/admin/'))
  const isPublic = !isLogin && !isAdmin

  return (
    <>
      {isAdmin && <AdminNavigationBar />}
      {isPublic && <NavigationBar onDark={path === ''} />}
      <main>
        <Outlet />
      </main>
      {isPublic && <Footer />}
      <ScrollRestoration />
    </>
  )
}

export default Layout
