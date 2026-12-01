import { useMemo, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react"
import PostCards from "@/components/MyComponents/PostCards/PostCards"
import BlogGridCard from "@/components/MyComponents/BlogGridCard/BlogGridCard"
import { blogData, getCategoriesWithCounts } from "@/lib/posts"

const POSTS_PER_PAGE = 6

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const resultsTopRef = useRef<HTMLElement>(null)

  const search = searchParams.get("search") ?? ""
  const category = searchParams.get("category") ?? ""
  const viewParam = searchParams.get("view")
  const view: "grid" | "list" = viewParam === "list" ? "list" : "grid"

  const categories = useMemo(() => getCategoriesWithCounts(), [])

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return blogData.posts.filter((post) => {
      const matchesCategory = category === "" || post.category === category
      if (!matchesCategory) return false

      if (!query) return true

      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.name.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    })
  }, [search, category])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  )
  const rawPage = Number(searchParams.get("page") ?? "1")
  const currentPage =
    Number.isFinite(rawPage) && rawPage >= 1
      ? Math.min(Math.floor(rawPage), totalPages)
      : 1

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  )

  const updateParams = (
    updates: Record<string, string | null>,
    replace = false
  ) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") {
        next.delete(key)
      } else {
        next.set(key, value)
      }
    }
    setSearchParams(next, { replace })
  }

  const handleCategoryChange = (nextCategory: string) => {
    updateParams({ category: nextCategory || null, page: null })
  }

  const handleSearchChange = (nextSearch: string) => {
    updateParams({ search: nextSearch || null, page: null }, true)
  }

  const handleViewChange = (nextView: "grid" | "list") => {
    updateParams({ view: nextView === "grid" ? null : nextView }, true)
  }

  const handlePageChange = (page: number) => {
    updateParams({ page: page <= 1 ? null : String(page) })
    resultsTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const handleResetFilters = () => {
    updateParams({ category: null, search: null, page: null })
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-14" dir="rtl">
      {/* Header */}
      <section className="mx-auto max-w-7xl pt-4">
        <div className="flex justify-center">
          <p className="inline-flex h-10 items-center justify-center rounded-full border border-[#ea580c]/40 bg-[#ea580c]/15 px-6 text-sm font-medium text-[#fb923c]">
            مدونتنا
          </p>
        </div>
        <div className="mt-6 flex flex-col items-center text-center">
          <h1 className="text-4xl leading-tight font-extrabold text-white sm:text-5xl md:text-6xl">
            استكشف <span className="text-[#fbbf24]">مقالاتنا</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-400 sm:text-lg md:text-xl">
            اكتشف الدروس المتخصصة وأسرار التصوير الفوتوغرافي لتطوير مهاراتك
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section
        ref={resultsTopRef}
        aria-label="تصفية وبحث المقالات"
        className="mx-auto mt-12 max-w-7xl scroll-mt-24"
      >
        <div className="flex flex-col gap-5 border-b border-[#292929] pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleCategoryChange("")}
              aria-pressed={category === ""}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none ${
                category === ""
                  ? "border-[#ea580c] bg-[#ea580c] text-white"
                  : "border-[#2f2f2f] bg-[#181818] text-neutral-300 hover:border-[#555] hover:text-white"
              }`}
            >
              جميع المقالات ({blogData.posts.length})
            </button>
            {categories.map((item) => (
              <button
                type="button"
                key={item.name}
                onClick={() => handleCategoryChange(item.name)}
                aria-pressed={category === item.name}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none ${
                  category === item.name
                    ? "border-[#ea580c] bg-[#ea580c] text-white"
                    : "border-[#2f2f2f] bg-[#181818] text-neutral-300 hover:border-[#555] hover:text-white"
                }`}
              >
                {item.name} ({item.count})
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="blog-search" className="sr-only">
              ابحث عن مقال
            </label>
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-neutral-400"
            />
            <input
              id="blog-search"
              type="text"
              placeholder="ابحث عن مقال، موضوع، أو كاتب..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full rounded-xl border border-[#2f2f2f] bg-[#181818] py-3 pr-11 pl-10 text-right text-sm text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#ea580c]"
            />
            {search && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="مسح البحث"
                className="absolute top-1/2 left-3 -translate-y-1/2 rounded-md p-1 text-neutral-400 transition hover:bg-[#2a2a2a] hover:text-white"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results & View Switcher */}
      <section className="mx-auto max-w-7xl">
        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
          <p className="m-0 text-sm text-neutral-400 sm:text-base">
            عرض <strong className="text-white">{filteredPosts.length}</strong>{" "}
            مقال
            {category ? (
              <>
                {" "}
                في تصنيف <strong className="text-[#ea580c]">{category}</strong>
              </>
            ) : null}
          </p>

          <div
            role="group"
            aria-label="طريقة العرض"
            className="flex rounded-full border border-[#2f2f2f] bg-[#181818] p-1"
          >
            <button
              type="button"
              onClick={() => handleViewChange("grid")}
              aria-pressed={view === "grid"}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                view === "grid"
                  ? "bg-[#ea580c] text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              <span>شبكة</span>
            </button>

            <button
              type="button"
              onClick={() => handleViewChange("list")}
              aria-pressed={view === "list"}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                view === "list"
                  ? "bg-[#ea580c] text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <List size={16} aria-hidden="true" />
              <span>قائمة</span>
            </button>
          </div>
        </div>

        {/* Posts List / Grid */}
        {currentPosts.length > 0 ? (
          view === "grid" ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {currentPosts.map((post) => (
                <BlogGridCard post={post} key={post.id} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {currentPosts.map((post) => (
                <PostCards post={post} key={post.id} />
              ))}
            </div>
          )
        ) : (
          <div className="rounded-3xl border border-[#262626] bg-[#141414] px-6 py-20 text-center">
            <p className="text-xl font-semibold text-white">
              لا توجد مقالات مطابقة لبحثك
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              جرّب البحث بكلمات مختلفة أو تصفح جميع التصنيفات.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 rounded-xl bg-[#ea580c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#f97316]"
            >
              عرض جميع المقالات
            </button>
          </div>
        )}

        {/* Pagination */}
        {filteredPosts.length > POSTS_PER_PAGE && (
          <nav
            aria-label="ترقيم الصفحات"
            className="flex flex-wrap items-center justify-center gap-2 py-12"
          >
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="الصفحة السابقة"
              className="inline-flex h-10 items-center gap-1 rounded-full border border-[#2f2f2f] bg-[#181818] px-3.5 text-sm text-neutral-200 transition hover:border-[#ea580c] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} aria-hidden="true" />
              <span className="hidden sm:inline">السابق</span>
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  type="button"
                  key={page}
                  onClick={() => handlePageChange(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                  aria-label={`الصفحة ${page}`}
                  className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                    currentPage === page
                      ? "bg-[#ea580c] text-white shadow-sm"
                      : "border border-[#2f2f2f] bg-[#181818] text-neutral-300 hover:border-[#ea580c] hover:text-white"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              aria-label="الصفحة التالية"
              className="inline-flex h-10 items-center gap-1 rounded-full border border-[#2f2f2f] bg-[#181818] px-3.5 text-sm text-neutral-200 transition hover:border-[#ea580c] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">التالي</span>
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>
    </main>
  )
}
