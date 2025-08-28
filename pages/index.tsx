import { useState } from "react"
import { useRouter } from "next/router"
import styles from "../../styles/Form.module.css"
import { Post } from "../../types"

export default function NewPost() {
  const [title, setTitle] = useState<string>("")
  const [body, setBody] = useState<string>("")
  const [error, setError] = useState<string>("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      })

      if (!res.ok) {
        throw new Error("Не вдалося створити пост 😢")
      }

      const newPost: Post = await res.json()
      console.log("✅ Створено:", newPost)

      router.push("/") // повертаємось на головну
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("Сталася невідома помилка")
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h1>Створити пост</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Текст"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        required
      />

      <button type="submit">Додати</button>
    </form>
  )
}


