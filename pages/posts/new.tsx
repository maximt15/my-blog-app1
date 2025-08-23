import { useState, useContext } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'
import { AppContext } from '../../context/AppContext'
import Loader from '../../components/Loader'
import styles from '../../styles/Form.module.css'
import Link from 'next/link'

export default function NewPost() {
  const { loading, setLoading, error, setError } = useContext(AppContext)
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !body) {
      setError('Будь ласка, заповніть всі поля')
      return
    }

    setLoading(true)
    setError(null)

    try {
      await axios.post('https://jsonplaceholder.typicode.com/posts', { title, body })
      router.push('/')
    } catch (err) {
      setError('Не вдалося створити пост')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <h1>Створити новий пост</h1>
      <Link href="/" style={{ display: 'block', marginBottom: '20px', color: 'green' }}>
        Повернутися на головну
      </Link>
      {loading && <Loader />}
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Заголовок:
          <input
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className={styles.label}>
          Текст:
          <textarea
            className={styles.textarea}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </label>
        <button type="submit" className={styles.submitButton}>
          Створити
        </button>
      </form>
    </div>
  )
}

