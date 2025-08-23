import styles from '../styles/Post.module.css'

interface Comment {
  id: number
  name: string
  body: string
}

export default function CommentList({ comments }: { comments: Comment[] }) {
  return (
    <ul className={styles.commentList}>
      {comments.map((comment) => (
        <li key={comment.id} className={styles.commentItem}>
          <p>
            <strong>{comment.name}</strong>: {comment.body}
          </p>
        </li>
      ))}
    </ul>
  )
}
