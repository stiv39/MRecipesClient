import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const linkClass =
  'inline-flex min-h-11 items-center text-base font-semibold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline'

export const AdminNavigationBar: React.FC = () => {
  const handleLogout = () => {
    localStorage.removeItem('mrecipestoken')
    localStorage.removeItem('mrecipesrole')
  }

  return (
    <header className="bg-leaf text-white">
      <div className="wrap flex min-h-[72px] flex-wrap items-center justify-between gap-x-7 gap-y-1 py-2">
        <Link
          to="/admin"
          className="inline-flex min-h-11 items-center font-display text-[25px] font-bold tracking-[-0.02em]"
        >
          MRecipes
        </Link>
        <nav aria-label="Administrácia" className="flex flex-wrap gap-x-6">
          <NavLink to="/admin" end className={linkClass}>
            Prehľad
          </NavLink>
          <NavLink to="/admin/articles" className={linkClass}>
            Recepty
          </NavLink>
          <Link to="/" className={linkClass}>
            Zobraziť web
          </Link>
          <Link to="/admin/login" onClick={handleLogout} className={linkClass}>
            Odhlásiť sa
          </Link>
        </nav>
      </div>
    </header>
  )
}
