import { Link } from "react-router-dom"
import { blogData } from "@/lib/posts"
import NewsletterForm from "@/components/MyComponents/NewsletterForm/NewsletterForm"

const SOCIAL_LINKS = [
  {
    key: "twitter",
    label: "تويتر",
    shortLabel: "Twitter",
    href: blogData.siteInfo.social.twitter,
  },
  {
    key: "github",
    label: "جيت هب",
    shortLabel: "GitHub",
    href: blogData.siteInfo.social.github,
  },
  {
    key: "linkedin",
    label: "لينكد إن",
    shortLabel: "LinkedIn",
    href: blogData.siteInfo.social.linkedin,
  },
  {
    key: "youtube",
    label: "يوتيوب",
    shortLabel: "YouTube",
    href: blogData.siteInfo.social.youtube,
  },
]

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="border-t border-[#262626] bg-[#0b0b0b] text-neutral-400"
    >
      <div className="border-b border-[#222] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="text-right">
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-3 no-underline"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ea580c] text-xl font-bold text-white">
                ع
              </div>
              <span className="text-2xl font-bold text-white">
                {blogData.siteInfo.name}
              </span>
            </Link>

            <p className="mb-5 text-sm leading-7 text-neutral-400">
              {blogData.siteInfo.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} — عدسة`}
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-[#2b2b2b] bg-[#161616] px-3 text-xs font-medium text-neutral-300 no-underline transition duration-200 hover:border-[#ea580c] hover:text-[#ea580c]"
                >
                  {social.shortLabel}
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div className="text-right">
            <div className="mb-5 flex items-center gap-3">
              <h3 className="text-base font-bold text-white">استكشف</h3>
              <span className="h-0.5 w-8 bg-[#ea580c]" aria-hidden="true" />
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-neutral-400 no-underline transition hover:text-[#ea580c]"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-neutral-400 no-underline transition hover:text-[#ea580c]"
                >
                  المدونة
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-neutral-400 no-underline transition hover:text-[#ea580c]"
                >
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div className="text-right">
            <div className="mb-5 flex items-center gap-3">
              <h3 className="text-base font-bold text-white">التصنيفات</h3>
              <span className="h-0.5 w-8 bg-[#ea580c]" aria-hidden="true" />
            </div>
            <ul className="space-y-3 text-sm">
              {blogData.categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={`/blog?category=${encodeURIComponent(cat.name)}`}
                    className="text-neutral-400 no-underline transition hover:text-[#ea580c]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="text-right">
            <div className="mb-5 flex items-center gap-3">
              <h3 className="text-base font-bold text-white">ابقَ على اطلاع</h3>
              <span className="h-0.5 w-8 bg-[#ea580c]" aria-hidden="true" />
            </div>
            <p className="mb-4 text-sm leading-7 text-neutral-400">
              اشترك للحصول على أحدث المقالات والتحديثات في عالم التصوير.
            </p>
            <NewsletterForm variant="compact" buttonLabel="اشترك" />
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
          <p className="text-center text-neutral-400">
            © 2026 عدسة. صنع بكل <span className="text-[#ea580c]">♥</span> جميع
            الحقوق محفوظة.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-neutral-400 no-underline transition hover:text-white"
            >
              سياسة الخصوصية
            </Link>
            <Link
              to="/terms"
              className="text-neutral-400 no-underline transition hover:text-white"
            >
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
