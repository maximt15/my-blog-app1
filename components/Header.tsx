// components/Header.tsx
import Link from 'next/link'
import styles from '../styles/Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <nav>
        <Link href="/">Головна</Link> |{" "}
        <Link href="/posts/new">Створити пост</Link>
      </nav>
    </header>
  )
}
