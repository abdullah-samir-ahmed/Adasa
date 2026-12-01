import { useEffect, useRef, useState, type FormEvent } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { Menu, Search, X } from "lucide-react"

const NAV_ITEMS = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/blog", label: "المدونة", end: false },
  { to: "/about", label: "من نحن", end: true },
]

export default function Navbar() {
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [logoError, setLogoError] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    setSearchOpen(false)
    setMobileMenuOpen(false)
    if (trimmed) {
      navigate(`/blog?search=${encodeURIComponent(trimmed)}`)
    } else {
      navigate("/blog")
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#292929] bg-[#161616]/95 backdrop-blur-md">
      <nav aria-label="التنقل الرئيسي" className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Brand (Start / Right in RTL) */}
          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3 rounded-xl no-underline focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none"
          >
            {logoError ? (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ea580c] text-lg font-bold text-white transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
                ع
              </div>
            ) : (
              <img
                src="https://adasa-psi.vercel.app/assets/logo-GdqARQRt.png"
                alt="شعار عدسة"
                width={48}
                height={48}
                onError={() => setLogoError(true)}
                className="h-11 w-11 shrink-0 rounded-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
              />
            )}
            <div className="text-right">
              <p className="mb-0 text-xl font-bold text-[#f3f3f3] sm:text-2xl">
                عدسة
              </p>
              <p className="mb-0 text-[11px] text-[#ea580c] sm:text-xs">
                عالم التصوير الفوتوغرافي
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation Pills (Center) */}
          <div className="hidden items-center rounded-full border border-[#333] bg-[#111] p-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-full px-5 py-2 text-sm font-medium no-underline transition duration-200 focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none ${
                    isActive
                      ? "bg-[#ea580c] text-white shadow-sm"
                      : "text-neutral-300 hover:bg-[#222] hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Actions (End / Left in RTL) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev)
                setMobileMenuOpen(false)
              }}
              aria-label={searchOpen ? "إغلاق البحث" : "فتح البحث"}
              aria-expanded={searchOpen}
              className={`group flex h-10 w-10 items-center justify-center rounded-xl border transition duration-200 focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none ${
                searchOpen
                  ? "border-[#ea580c] bg-[#ea580c]/15 text-[#ea580c]"
                  : "border-[#2b2b2b] bg-[#1f1f1f] text-neutral-300 hover:border-[#444] hover:text-[#ea580c]"
              }`}
            >
              {searchOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Search size={18} aria-hidden="true" />
              )}
            </button>

            <Link
              to="/blog"
              className="hidden h-10.5 items-center justify-center rounded-full bg-[#ea580c] px-5 text-sm font-semibold text-white no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#f97316] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:inline-flex"
            >
              ابدأ القراءة
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev)
                setSearchOpen(false)
              }}
              aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2b2b2b] bg-[#1f1f1f] text-neutral-200 transition hover:border-[#444] hover:text-white focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:outline-none md:hidden"
            >
              {mobileMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="mt-3 flex items-center gap-2 border-t border-[#292929] pt-3"
          >
            <label htmlFor="navbar-search" className="sr-only">
              ابحث في مقالات عدسة
            </label>
            <div className="relative flex-1">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-neutral-400"
              />
              <input
                ref={searchInputRef}
                id="navbar-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن مقال، موضوع، أو مصور..."
                className="w-full rounded-xl border border-[#333] bg-[#0f0f0f] py-2.5 pr-10 pl-4 text-right text-sm text-white outline-none placeholder:text-neutral-500 focus:border-[#ea580c]"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-[#ea580c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#f97316]"
            >
              بحث
            </button>
          </form>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mt-3 flex flex-col gap-2 border-t border-[#292929] pt-3 md:hidden">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-right text-sm font-medium no-underline transition ${
                    isActive
                      ? "bg-[#ea580c] text-white"
                      : "bg-[#1e1e1e] text-neutral-200 hover:bg-[#262626] hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex items-center justify-center rounded-xl bg-[#ea580c] px-4 py-2.5 text-sm font-bold text-white no-underline transition hover:bg-[#f97316]"
            >
              ابدأ القراءة
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
