import { useRouter } from 'next/router'
import { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import Loader from '../../components/Loader'
import CommentList from '../../components/CommentList'
import { AppContext } from '../../context/AppContext'
import styles from '../../styles/Post.module.css'
import { Post, Comment } from '../../types'   // ✅ підключаємо типи

export default function PostPage() {
  const router = useRouter()
  const { id } = router.query
  const { loading, setLoading, error, setError } = useContext(AppContext)

  // ✅ більше немає any
  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])

  useEffect(() => {
    if (!id) return

    const fetchPostData = async () => {
      setLoading(true)
      setError(null)
      try {
        const [postRes, commentsRes] = await Promise.all([
          axios.get<Post>(`https://jsonplaceholder.typicode.com/posts/${id}`),
          axios.get<Comment[]>(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
        ])
        setPost(postRes.data)
        setComments(commentsRes.data)
      } catch (err) {
        setError('Не вдалося завантажити дані поста')
      } finally {
        setLoading(false)
      }
    }

    fetchPostData()
  }, [id, setLoading, setError])

  if (loading) return <Loader />
  if (error) return <p style={{ color: 'red' }}>{error}</p>
  if (!post) return null

  return (
    <div className={styles.container}>
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      <h2>Коментарі</h2>
      <CommentList comments={comments} />
    </div>
  )
}

