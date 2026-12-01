import { Link } from "react-router-dom"
import { ArrowLeft, Camera, Home } from "lucide-react"

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-[#0b0b0b] px-6 py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#ea580c]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-[#ea580c]/10 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#ea580c]/40 bg-[#181818] text-[#fb923c] shadow-lg shadow-orange-950/20">
          <Camera className="h-10 w-10" aria-hidden="true" />
        </div>
        <h1 className="text-[110px] leading-none font-black tracking-tight text-white sm:text-[150px] md:text-[180px]">
          4<span className="text-[#ea580c]">0</span>4
        </h1>
        <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
          الصفحة غير موجودة
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base text-neutral-400">
          عذراً، يبدو أن الصفحة التي تبحث عنها غير متوفرة أو تم نقلها إلى رابط
          آخر.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ea580c] px-7 py-3.5 font-bold text-white no-underline transition hover:bg-[#f97316] sm:w-auto"
          >
            <Home className="h-5 w-5" aria-hidden="true" />
            <span>الرئيسية</span>
          </Link>
          <Link
            to="/blog"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#2f2f2f] bg-[#181818] px-7 py-3.5 font-bold text-white no-underline transition hover:border-[#ea580c] hover:text-[#fb923c] sm:w-auto"
          >
            <span>استكشف المدونة</span>
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  )
}
