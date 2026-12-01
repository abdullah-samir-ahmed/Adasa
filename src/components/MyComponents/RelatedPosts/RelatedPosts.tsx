import { Link } from "react-router-dom"
import type { Post } from "@/types/blog"
import { formatArabicDate, getRelatedPosts } from "@/lib/posts"

type RelatedPostsProps = {
  posts: Post[]
  currentPost: Post
}

export default function RelatedPosts({
  posts,
  currentPost,
}: RelatedPostsProps) {
  const relatedPosts = getRelatedPosts(posts, currentPost, 3)

  if (relatedPosts.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby="related-posts-heading"
      className="mt-16 border-t border-[#292929] pt-10"
    >
      <div className="mb-8 text-right">
        <p className="mb-1.5 text-sm font-semibold text-[#ea580c]">
          قد يعجبك أيضًا
        </p>
        <h2
          id="related-posts-heading"
          className="text-2xl font-bold text-white sm:text-3xl"
        >
          مقالات ذات صلة
        </h2>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {relatedPosts.map((post) => (
          <Link
            key={post.id}
            to={`/blogdetails/${post.slug}`}
            className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#2d2d2d] bg-[#181818] no-underline transition duration-300 hover:-translate-y-1 hover:border-[#ea580c] focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#111]">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-5 text-right">
              <span className="text-xs font-semibold text-[#ea580c]">
                {post.category}
              </span>
              <h3 className="mt-2 line-clamp-2 text-lg leading-snug font-bold text-white transition-colors group-hover:text-[#ea580c]">
                {post.title}
              </h3>
              <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-neutral-400">
                {post.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-[#262626] pt-4 text-xs text-neutral-400">
                <span>{formatArabicDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
