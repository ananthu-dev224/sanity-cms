import Link from 'next/link'
import { client } from '@/lib/sanity'
import type { Post } from '@/types/post'

const POSTS_QUERY = `*[_type=="post"]{
  _id,
  title,
  slug,
  description
}`

export default async function Home() {
  const posts: Post[] = await client.fetch(POSTS_QUERY)

  return (
    <main>
      <h1>Posts</h1>

      {posts.map((post) => (
        <article key={post._id}>
          <Link href={`/blog/${post.slug.current}`}>
            <h2>{post.title}</h2>
          </Link>

          <p>{post.description}</p>
        </article>
      ))}
    </main>
  )
}
