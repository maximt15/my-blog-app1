import Link from 'next/link'
import styles from '../styles/Home.module.css'

interface Post {
  id: number
  title: string
}

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className={styles.postList}>
      {posts.map((post) => (
        <li key={post.id} className={styles.postItem}>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>

        </li>
      ))}
    </ul>
  )
}
