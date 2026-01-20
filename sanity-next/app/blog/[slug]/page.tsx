import { client } from '@/lib/sanity'
import type { Post } from '@/types/post'

const POST_QUERY = `*[_type=="post" && slug.current==$slug][0]{
  title,
  description,
  publishedAt
}`

export default async function BlogPost({
  params,
}: {
  params: { slug: string }
}) {
  const post: Post = await client.fetch(POST_QUERY, {
    slug: params.slug,
  })

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.description}</p>
    </article>
  )
}
