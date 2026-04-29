import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'

export default function Header() {
  const navClass = ({ isActive }) => (isActive ? 'active' : '')

  return (
    <header className='site-header'>
      <div className='container header-inner'>
        <Link className='brand' to='/' aria-label='NovaPets home'>
          <span className='brand-badge' aria-hidden='true'>
            <img src={logo} alt='' />
          </span>
          <span>NovaPets</span>
        </Link>

        <nav className='nav' aria-label='Primary'>
          <NavLink to='/' end className={navClass}>
            Home
          </NavLink>
          <NavLink to='/about' className={navClass}>
            How it works
          </NavLink>
          <NavLink to='/pets' className={navClass}>
            Pets
          </NavLink>
          <NavLink to='/contact' className={navClass}>
            Contact
          </NavLink>
        </nav>

        <div className='header-cta'>
          <Link className='btn' to='/pets'>
            Browse pets
          </Link>
          <Link className='btn primary' to='/contact'>
            Adoption help
          </Link>
        </div>
      </div>
    </header>
  )
}