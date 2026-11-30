import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { joinDestination, navigationLinks } from '../data/navigation'
import { Wordmark } from './Wordmark'

export function Navbar() {
  const { key } = useLocation()
  return <Navigation key={key} />
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return <header className="el-header" onKeyDown={(event) => {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current?.focus()
    }
  }}>
    <div className="el-wrap el-header-inner">
      <Wordmark />
      <button ref={toggle} className="el-menu-toggle" type="button" aria-expanded={open}
        aria-controls="site-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        <span>{open ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="site-navigation" className={open ? 'el-nav is-open' : 'el-nav'} aria-label="Main navigation">
        {navigationLinks.map(([label, href]) => <NavLink key={href} to={href}>{label}</NavLink>)}
        <Link className="el-button" to={joinDestination}>Join EL</Link>
      </nav>
    </div>
  </header>
}
