// components/PostList.tsx
import Link from "next/link"
import { Post } from "../types"

interface Props {
  posts: Post[]
}

export default function PostList({ posts }: Props) {
  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}

