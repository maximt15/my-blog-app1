import { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import PostList from '../components/PostList'
import Loader from '../components/Loader'
import { AppContext } from '../context/AppContext'
import Link from 'next/link'

export default function Home() {
  const { loading, setLoading, error, setError } = useContext(AppContext)
  const [posts, setPosts] = useState<any[]>([])

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts')
        setPosts(res.data)
      } catch (err) {
        setError('Не вдалося завантажити пости')
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  return (
    <div>
      <h1>Список постів</h1>
      <Link 
  href="/posts/new" 
  style={{ display: 'block', marginBottom: '20px', color: 'green' }}
>
  Створити новий пост
</Link>

      {loading && <Loader />}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && <PostList posts={posts} />}
    </div>
  )
}
