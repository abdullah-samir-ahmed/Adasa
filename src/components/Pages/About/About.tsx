import { Link } from "react-router-dom"
import {
  ArrowLeft,
  BookOpen,
  Camera,
  Mail,
  Sparkles,
  Users,
} from "lucide-react"
import {
  blogData,
  getCategoriesWithCounts,
  getUniqueAuthorsCount,
} from "@/lib/posts"

export default function About() {
  const categories = getCategoriesWithCounts()
  const uniqueAuthorsCount = getUniqueAuthorsCount()
  const featuredAuthors = blogData.posts.slice(0, 6).map((post) => post.author)

  return (
    <main className="bg-[#0b0b0b] px-4 py-16 sm:px-6 lg:px-8" dir="rtl">
      <section className="mx-auto max-w-5xl text-center">
        <p className="mb-6 inline-flex h-10 items-center justify-center rounded-full border border-[#ea580c]/40 bg-[#ea580c]/15 px-6 text-sm font-medium text-[#fb923c]">
          من نحن
        </p>
        <h1 className="text-4xl leading-tight font-extrabold text-white sm:text-5xl md:text-6xl">
          عن مدونة{" "}
          <span className="text-[#fbbf24]">{blogData.siteInfo.name}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-neutral-300 sm:text-lg">
          {blogData.siteInfo.description} نؤمن بأن التصوير الفوتوغرافي لغة بصرية
          تجمع بين الدقة التقنية والإحساس الفني، ونسعى لتقديم محتوى عربي موثوق
          يساعد المبتدئين والمحترفين على حد سواء.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#2a2a2a] bg-[#161616] p-6">
            <BookOpen
              className="mx-auto mb-3 h-6 w-6 text-[#ea580c]"
              aria-hidden="true"
            />
            <p className="text-3xl font-bold text-white">
              {blogData.posts.length}
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              مقالاً ودليلاً عملياً
            </p>
          </div>
          <div className="rounded-2xl border border-[#2a2a2a] bg-[#161616] p-6">
            <Users
              className="mx-auto mb-3 h-6 w-6 text-[#ea580c]"
              aria-hidden="true"
            />
            <p className="text-3xl font-bold text-white">
              {uniqueAuthorsCount}
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              مصورين وكتّاب متخصصين
            </p>
          </div>
          <div className="rounded-2xl border border-[#2a2a2a] bg-[#161616] p-6">
            <Sparkles
              className="mx-auto mb-3 h-6 w-6 text-[#ea580c]"
              aria-hidden="true"
            />
            <p className="text-3xl font-bold text-white">{categories.length}</p>
            <p className="mt-1 text-sm text-neutral-400">تصنيفات رئيسية</p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            نخبة من كتّابنا والمصورين
          </h2>
          <p className="mt-2 text-neutral-400">
            خبرات متنوعة في البورتريه، الإضاءة، المناظر الطبيعية، والمعدات
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredAuthors.map((author) => (
            <div
              key={author.name}
              className="flex items-center gap-4 rounded-2xl border border-[#2a2a2a] bg-[#161616] p-5 text-right transition hover:border-[#ea580c]/60"
            >
              <img
                src={author.avatar}
                alt={author.name}
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-white">
                  {author.name}
                </h3>
                <p className="truncate text-sm text-[#fb923c]">{author.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl rounded-3xl border border-[#2a2a2a] bg-[#161616] p-8 text-center sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ea580c]">
          <Camera className="h-7 w-7 text-white" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          ابدأ رحلتك في عالم التصوير
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-neutral-400">
          تصفح مقالاتنا المصنفة حسب اهتماماتك أو تواصل معنا عبر البريد
          الإلكتروني{" "}
          <a
            href={`mailto:${blogData.siteInfo.email}`}
            className="text-[#fb923c] no-underline hover:underline"
          >
            {blogData.siteInfo.email}
          </a>
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-[#ea580c] px-6 py-3 font-semibold text-white no-underline transition hover:bg-[#f97316]"
          >
            <span>تصفح المقالات</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={`mailto:${blogData.siteInfo.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#333] bg-[#111] px-6 py-3 font-semibold text-neutral-200 no-underline transition hover:border-[#ea580c] hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>تواصل معنا</span>
          </a>
        </div>
      </section>
    </main>
  )
}
