import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NavigationBarProps } from './types'

export const NavigationBar: React.FC<NavigationBarProps> = ({ onDark = false }) => (
  <header className={onDark ? 'bg-leaf text-white' : 'border-b border-line'}>
    <div className="wrap flex min-h-[76px] items-center justify-between gap-6">
      <Link to="/" className="inline-flex min-h-11 items-center font-display text-[25px] font-bold tracking-[-0.02em]">
        MRecipes
      </Link>
      <nav aria-label="Hlavná navigácia">
        <NavLink
          to="/search"
          className="inline-flex min-h-11 items-center text-base font-semibold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
        >
          Recepty
        </NavLink>
      </nav>
    </div>
  </header>
)
