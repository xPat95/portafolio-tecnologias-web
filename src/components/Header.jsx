function Header() {
  const navItems = [
    { href: '#sobre-mi', label: 'Sobre mi' },
    { href: '#stack', label: 'Stack' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#proceso', label: 'Proceso' },
    { href: '#contacto', label: 'Contacto' },
  ]

  return (
    <header className="site-header">
      <a className="site-logo" href="#inicio">
        Pablo Toledo
      </a>
      <nav className="site-nav" aria-label="Navegacion principal">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header
