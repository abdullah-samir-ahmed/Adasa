import { Link } from "react-router-dom"
import { Calendar, Clock } from "lucide-react"
import type { Post } from "@/types/blog"
import { formatArabicDate } from "@/lib/posts"

type BlogGridCardProps = {
  post: Post
}

export default function BlogGridCard({ post }: BlogGridCardProps) {
  return (
    <Link
      to={`/blogdetails/${post.slug}`}
      className="group block h-full rounded-2xl no-underline focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#2d2d2d] bg-[#181818] transition-all duration-300 hover:-translate-y-1 hover:border-[#ea580c]">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111]">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 right-3 rounded-full bg-[#ea580c] px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {post.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 text-right">
          <h3 className="mb-3 line-clamp-2 text-xl leading-snug font-bold text-white transition-colors duration-200 group-hover:text-[#ea580c]">
            {post.title}
          </h3>

          <p className="mb-5 line-clamp-2 text-sm leading-7 text-neutral-400">
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#262626] pt-4 text-xs text-neutral-400">
            <div className="flex min-w-0 items-center gap-2">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="h-7 w-7 shrink-0 rounded-full object-cover"
              />
              <span className="truncate font-medium text-neutral-300">
                {post.author.name}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Calendar
                  className="h-3.5 w-3.5 text-[#ea580c]"
                  aria-hidden="true"
                />
                {formatArabicDate(post.date)}
              </span>
              <span className="hidden items-center gap-1 sm:inline-flex">
                <Clock
                  className="h-3.5 w-3.5 text-[#ea580c]"
                  aria-hidden="true"
                />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
