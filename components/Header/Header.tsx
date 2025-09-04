import css from './Header.module.css'
import Link from 'next/link'

const Header = () => {
    return (
        <header className={css.header}>
  <Link href="/" aria-label="Home">
    NoteHub
  </Link>
  <nav aria-label="Main Navigation">
    <ul className={css.navigation}>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <div className={css.menuContainer}>
  <button className={css.menuButton}>
    Notes ▾
  </button>
    <ul className={css.menuList}>
    {/* список тегів */}
      <li className={css.menuItem}>
        <a href={`url до сторінки за відповідним тегом`} className={css.menuLink}>
          Назва тегу
        </a>
      </li>
    </ul>
</div>

      </li>
    </ul>
  </nav>
</header>

    )
}

export default Header;