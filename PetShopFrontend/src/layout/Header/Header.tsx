import './Header.css'

type HeaderProps = {
  title?: string
}

function Header({ title = 'PetShop' }: HeaderProps) {
  return (
    <header className="app-header">
      <strong>{title}</strong>
    </header>
  )
}

export default Header
