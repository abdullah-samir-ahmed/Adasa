import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Navbar from "./../Navbar/Navbar"
import Footer from "../Footer/Footer"

export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col bg-[#0b0b0b] text-white"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:rounded-xl focus:bg-[#ea580c] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        تخطي إلى المحتوى
      </a>
      <Navbar />
      <div id="main-content" className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
