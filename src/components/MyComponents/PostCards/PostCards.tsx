import { Link } from "react-router-dom"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import type { Post } from "@/types/blog"
import { formatArabicDate } from "@/lib/posts"

type PostCardsProps = {
  post: Post
}

export default function PostCards({ post }: PostCardsProps) {
  return (
    <Link
      to={`/blogdetails/${post.slug}`}
      className="group block rounded-2xl no-underline focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none"
    >
      <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2d2d2d] bg-[#181818] transition-all duration-300 hover:-translate-y-1 hover:border-[#ea580c] md:flex-row">
        <div className="relative h-60 w-full shrink-0 overflow-hidden bg-[#111] md:h-auto md:min-h-[250px] md:w-5/12">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 right-3 rounded-full bg-[#ea580c] px-3 py-1 text-xs font-semibold text-white shadow-sm md:hidden">
            {post.category}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center p-6 text-right sm:p-8">
          <span className="mb-3 hidden w-fit rounded-full bg-[#ea580c] px-3.5 py-1 text-xs font-semibold text-white md:inline-block">
            {post.category}
          </span>

          <h3 className="mb-3 text-xl leading-snug font-bold text-white transition-colors duration-200 group-hover:text-[#ea580c] sm:text-2xl">
            {post.title}
          </h3>

          <p className="mb-5 line-clamp-2 text-sm leading-7 text-neutral-400 sm:text-base">
            {post.excerpt}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-4 text-xs text-neutral-400 sm:text-sm">
            <div className="flex items-center gap-2.5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 rounded-full object-cover"
              />
              <div>
                <span className="block font-medium text-neutral-200">
                  {post.author.name}
                </span>
                <span className="text-xs text-neutral-400">
                  {post.author.role}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-3.5 w-3.5 text-[#ea580c]"
                  aria-hidden="true"
                />
                {formatArabicDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-3.5 w-3.5 text-[#ea580c]"
                  aria-hidden="true"
                />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#ea580c] transition-transform duration-200 group-hover:-translate-x-1">
                اقرأ المقال
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
