import { useMemo } from "react"
import { Link, useParams } from "react-router-dom"
import {
  ArrowRight,
  Calendar,
  Camera,
  ChevronLeft,
  Clock,
  Home as HomeIcon,
  List,
  Mail,
  Tag,
} from "lucide-react"
import RelatedPosts from "@/components/MyComponents/RelatedPosts/RelatedPosts"
import NewsletterForm from "@/components/MyComponents/NewsletterForm/NewsletterForm"
import { blogData, formatArabicDate, parseArticleContent } from "@/lib/posts"

export default function BlogDetails() {
  const { slug } = useParams<{ slug: string }>()

  const post = useMemo(
    () => blogData.posts.find((item) => item.slug === slug),
    [slug]
  )

  const parsedContent = useMemo(
    () => (post ? parseArticleContent(post.content) : null),
    [post]
  )

  if (!post || !parsedContent) {
    return (
      <main
        className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0b0b0b] px-4 py-16 text-center"
        dir="rtl"
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ea580c]/40 bg-[#181818] text-[#ea580c]">
          <Camera className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          المقال غير موجود
        </h1>
        <p className="mt-3 max-w-md text-neutral-400">
          عذراً، لم نتمكن من العثور على المقال المطلوب. ربما تم نقله أو تغيير
          رابطه.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-[#ea580c] px-6 py-3 font-semibold text-white no-underline transition hover:bg-[#f97316]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            العودة إلى المدونة
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#333] bg-[#181818] px-6 py-3 font-semibold text-neutral-200 no-underline transition hover:border-[#ea580c] hover:text-white"
          >
            <HomeIcon className="h-4 w-4" aria-hidden="true" />
            الرئيسية
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-[#0b0b0b]" dir="rtl">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] flex-col justify-between overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src={post.image}
          alt={post.title}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-black/75 to-black/45"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {/* Breadcrumb */}
          <nav
            aria-label="مسار التنقل"
            className="flex w-fit flex-wrap items-center gap-2 rounded-full border border-white/10 bg-black/55 px-4 py-2 text-xs text-neutral-200 backdrop-blur-md sm:text-sm"
          >
            <Link
              to="/"
              aria-label="الرئيسية"
              className="inline-flex items-center text-neutral-200 no-underline transition hover:text-[#ea580c]"
            >
              <HomeIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <ChevronLeft
              className="h-3.5 w-3.5 text-neutral-500"
              aria-hidden="true"
            />
            <Link
              to="/blog"
              className="text-neutral-200 no-underline transition hover:text-[#ea580c]"
            >
              المدونة
            </Link>
            <ChevronLeft
              className="h-3.5 w-3.5 text-neutral-500"
              aria-hidden="true"
            />
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="font-medium text-[#fb923c] no-underline transition hover:underline"
            >
              {post.category}
            </Link>
          </nav>

          {/* Title & Meta */}
          <div className="max-w-4xl text-right">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-neutral-200 sm:text-sm">
              <Link
                to={`/blog?category=${encodeURIComponent(post.category)}`}
                className="rounded-full bg-[#ea580c] px-4 py-1.5 font-semibold text-white no-underline transition hover:bg-[#f97316]"
              >
                {post.category}
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-4 w-4 text-[#fb923c]"
                  aria-hidden="true"
                />
                {formatArabicDate(post.date)}
              </span>
              <span className="text-neutral-500" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#fb923c]" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl leading-tight font-extrabold text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <div className="mt-6 flex items-center gap-3.5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                width={52}
                height={52}
                decoding="async"
                className="h-12 w-12 rounded-full border-2 border-[#ea580c]/60 object-cover sm:h-14 sm:w-14"
              />
              <div className="text-right">
                <p className="m-0 text-base font-bold text-white sm:text-lg">
                  {post.author.name}
                </p>
                <p className="m-0 text-xs text-neutral-300 sm:text-sm">
                  {post.author.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content & Sidebar */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <aside className="order-2 space-y-6 lg:order-1 lg:col-span-1">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Table of Contents */}
              {parsedContent.sections.length > 0 && (
                <nav
                  aria-label="محتويات المقال"
                  className="rounded-2xl border border-[#292929] bg-[#141414] p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-base font-bold text-white">
                      محتويات المقال
                    </h2>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ea580c]/50 bg-[#24150b] text-[#fb923c]">
                      <List className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <ol className="space-y-3.5">
                    {parsedContent.sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-center justify-between gap-3 text-sm text-neutral-300 no-underline transition hover:text-[#fb923c]"
                        >
                          <span className="line-clamp-1">
                            {section.heading}
                          </span>
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#222] text-xs text-neutral-300 transition group-hover:bg-[#ea580c] group-hover:text-white">
                            {index + 1}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Meta Cards */}
              <div className="rounded-2xl border border-[#292929] bg-[#141414] p-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#0b0b0b] p-4 text-center">
                    <Clock
                      className="mx-auto mb-2.5 h-5 w-5 text-[#ea580c]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-bold text-white">
                      {post.readTime}
                    </p>
                    <span className="text-xs text-neutral-400">
                      وقت القراءة
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#0b0b0b] p-4 text-center">
                    <Calendar
                      className="mx-auto mb-2.5 h-5 w-5 text-[#ea580c]"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-bold text-white sm:text-sm">
                      {formatArabicDate(post.date)}
                    </p>
                    <span className="text-xs text-neutral-400">
                      تاريخ النشر
                    </span>
                  </div>
                </div>
              </div>

              {/* Sidebar Newsletter */}
              <div className="rounded-2xl border border-[#ea580c]/30 bg-[#1d1108] p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ea580c]/20 text-[#fb923c]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mb-1.5 text-lg font-bold text-white">
                  لا تفوت جديدنا
                </h3>

                <p className="mb-5 text-sm text-neutral-300">
                  اشترك للحصول على أحدث المقالات والنصائح في التصوير
                </p>

                <NewsletterForm variant="sidebar" buttonLabel="اشترك الآن" />
              </div>
            </div>
          </aside>

          {/* Article Body */}
          <article className="order-1 min-w-0 lg:order-2 lg:col-span-3">
            {/* Excerpt Callout */}
            <blockquote className="mb-10 rounded-2xl border border-[#ea580c]/30 bg-[#1d1108] px-6 py-6 sm:px-8 sm:py-7">
              <p className="text-center text-base leading-8 text-neutral-100 italic sm:text-lg">
                &ldquo;{post.excerpt}&rdquo;
              </p>
            </blockquote>

            {/* Intro Paragraphs */}
            <div className="space-y-6">
              {parsedContent.intro.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-9 text-neutral-300 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Article Sections */}
            <div className="mt-10 space-y-12">
              {parsedContent.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24"
                >
                  <h2 className="mb-5 flex items-center gap-3.5 text-2xl font-bold text-white sm:text-3xl">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ea580c]/60 bg-[#241307] text-[#fb923c]">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>{section.heading}</span>
                  </h2>

                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base leading-9 text-neutral-300 sm:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap items-center gap-2.5 border-t border-[#262626] pt-8">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-300">
                  <Tag className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />
                  الوسوم:
                </span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/blog?search=${encodeURIComponent(tag)}`}
                    className="rounded-full border border-[#2f2f2f] bg-[#181818] px-3.5 py-1.5 text-xs font-medium text-neutral-300 no-underline transition hover:border-[#ea580c] hover:text-white"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Related Posts */}
            <RelatedPosts posts={blogData.posts} currentPost={post} />
          </article>
        </div>
      </section>
    </main>
  )
}
