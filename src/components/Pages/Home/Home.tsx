import { Link } from "react-router-dom"
import {
  Aperture,
  ArrowLeft,
  BookOpen,
  Camera,
  FolderOpen,
  Mail,
  Mountain,
  PenTool,
  Sun,
  User,
  Users,
} from "lucide-react"
import PostCards from "@/components/MyComponents/PostCards/PostCards"
import BlogGridCard from "@/components/MyComponents/BlogGridCard/BlogGridCard"
import NewsletterForm from "@/components/MyComponents/NewsletterForm/NewsletterForm"
import {
  blogData,
  getCategoriesWithCounts,
  getUniqueAuthorsCount,
} from "@/lib/posts"

const CATEGORY_ICONS: Record<string, typeof Sun> = {
  إضاءة: Sun,
  بورتريه: User,
  "مناظر طبيعية": Mountain,
  تقنيات: Aperture,
  معدات: Camera,
}

export default function Home() {
  const featuredPosts = blogData.posts.filter((post) => post.featured)
  const latestPosts = blogData.posts.slice(0, 3)
  const categories = getCategoriesWithCounts()
  const uniqueAuthorsCount = getUniqueAuthorsCount()

  const stats = [
    {
      icon: PenTool,
      value: `${uniqueAuthorsCount}`,
      label: "كاتب ومصور",
    },
    {
      icon: FolderOpen,
      value: `${categories.length}`,
      label: "تصنيفات",
    },
    {
      icon: Users,
      value: "+10 آلاف",
      label: "قارئ",
    },
    {
      icon: BookOpen,
      value: `${blogData.posts.length}`,
      label: "مقالة متخصصة",
    },
  ]

  return (
    <main className="w-full bg-[#0b0b0b]" dir="rtl">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black px-4 pt-20 pb-16 text-center sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(234,88,12,0.16),_transparent_60%)]"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center">
          <p className="mb-7 inline-flex h-10 items-center justify-center rounded-full border border-[#ea580c]/40 bg-[#ea580c]/15 px-5 text-sm font-medium text-[#fb923c]">
            مرحباً بك في عدسة
          </p>
          <h1 className="text-4xl leading-tight font-extrabold text-white sm:text-5xl md:text-7xl">
            اكتشف <span className="text-[#fbbf24]">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg md:text-xl">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
            الفوتوغرافي وصناعة صور لا تُنسى.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-[#ea580c] px-7 py-3.5 text-sm font-bold text-white no-underline transition duration-300 hover:-translate-y-0.5 hover:bg-[#f97316] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:text-base"
            >
              <span>استكشف المقالات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center rounded-full border border-[#333] bg-[#161616] px-7 py-3.5 text-sm font-semibold text-neutral-200 no-underline transition duration-300 hover:border-[#ea580c] hover:text-white focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none sm:text-base"
            >
              تعرف على عدسة
            </Link>
          </div>

          <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-[#2a2a2a] bg-[#161616] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#ea580c]/50"
                >
                  <Icon
                    className="mb-3 h-5 w-5 text-[#ea580c]"
                    aria-hidden="true"
                  />
                  <p className="mb-1 text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="text-sm text-neutral-400">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="bg-[#111111] px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="text-right">
              <p className="mb-3 inline-block rounded-full bg-[#ea580c] px-4 py-1.5 text-xs font-semibold text-white">
                مميز
              </p>
              <h2 className="mb-2 text-3xl font-bold text-white md:text-5xl">
                مقالات مختارة
              </h2>
              <p className="text-base text-neutral-400 sm:text-lg">
                محتوى منتقى لبدء رحلة تعلمك في عالم التصوير
              </p>
            </div>

            <Link
              to="/blog"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#ea580c] px-6 py-3 text-sm font-semibold text-white no-underline transition duration-300 hover:-translate-y-0.5 hover:bg-[#f97316]"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col gap-6">
            {featuredPosts.map((post) => (
              <PostCards post={post} key={post.id} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="relative overflow-hidden border-y border-[#222] bg-[#0b0b0b] px-4 py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(234,88,12,0.12),_transparent_55%)]"
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-3 inline-block rounded-full bg-[#ea580c] px-4 py-1.5 text-xs font-semibold text-white">
              التصنيفات
            </p>
            <h2 className="mb-3 text-3xl font-bold text-white md:text-5xl">
              استكشف حسب الموضوع
            </h2>
            <p className="text-neutral-400">
              اعثر على محتوى مصمم حسب اهتماماتك ومجال تصويرك المفضل
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => {
              const CategoryIcon = CATEGORY_ICONS[category.name] ?? Camera
              return (
                <Link
                  to={`/blog?category=${encodeURIComponent(category.name)}`}
                  key={category.name}
                  className="group flex flex-col rounded-2xl border border-[#2a2a2a] bg-[#161616] p-6 text-right no-underline transition duration-300 hover:-translate-y-1 hover:border-[#ea580c] hover:bg-[#ea580c] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ea580c]/15 text-[#ea580c] transition duration-300 group-hover:bg-white/20 group-hover:text-white">
                    <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 mb-1.5 text-xl font-bold text-white">
                    {category.name}
                  </h3>

                  <p className="mb-0 text-sm text-neutral-400 transition-colors group-hover:text-white/90">
                    {category.count} مقالات
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="bg-[#111111] px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-5xl">
              أحدث المقالات
            </h2>
            <p className="mb-4 text-neutral-400">
              تصفح أحدث الأدلة والتقنيات التي أضافها كتابنا
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ea580c] no-underline transition hover:text-[#fb923c]"
            >
              <span>عرض جميع المقالات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogGridCard post={post} key={post.id} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#0b0b0b] px-4 py-16">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#292929] bg-[#161616] px-6 py-14 text-center sm:px-10 sm:py-16">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ea580c]">
            <Mail className="h-7 w-7 text-white" aria-hidden="true" />
          </div>

          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            اشترك في <span className="text-[#fbbf24]">نشرتنا الإخبارية</span>
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-base leading-8 text-neutral-400 md:text-lg">
            احصل على نصائح للتصوير الفوتوغرافي ودروس جديدة مباشرة في بريدك
            الإلكتروني
          </p>

          <NewsletterForm variant="hero" buttonLabel="اشترك الآن" />

          <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm text-neutral-400 sm:flex-row sm:gap-5">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2 space-x-reverse">
                <img
                  src="https://i.pravatar.cc/40?img=12"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 rounded-full border-2 border-[#161616] object-cover"
                />
                <img
                  src="https://i.pravatar.cc/40?img=13"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 rounded-full border-2 border-[#161616] object-cover"
                />
                <img
                  src="https://i.pravatar.cc/40?img=14"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 rounded-full border-2 border-[#161616] object-cover"
                />
              </div>

              <span>
                انضم لـ <strong className="text-white">10,000+</strong> مصور
              </span>
            </div>

            <span
              className="hidden text-neutral-600 sm:block"
              aria-hidden="true"
            >
              •
            </span>
            <span>بدون إزعاج</span>

            <span
              className="hidden text-neutral-600 sm:block"
              aria-hidden="true"
            >
              •
            </span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </section>
    </main>
  )
}
