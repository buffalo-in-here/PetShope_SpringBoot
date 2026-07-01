import { NavLink } from 'react-router-dom'
import './Navbar.css'

type NavbarItem = {
  label: string
  to: string
}

type NavbarProps = {
  items?: NavbarItem[]
}

function Navbar({ items = [] }: NavbarProps) {
  return (
    <nav className="app-navbar" aria-label="Main navigation">
      {items.map((item) => (
        <NavLink key={item.to} to={item.to}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default Navbar
