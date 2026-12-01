import { useId, useState, type FormEvent } from "react"
import { CheckCircle2 } from "lucide-react"

type NewsletterFormProps = {
  variant?: "hero" | "compact" | "sidebar"
  buttonLabel?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NewsletterForm({
  variant = "hero",
  buttonLabel = "اشترك الآن",
}: NewsletterFormProps) {
  const inputId = useId()
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error")
      return
    }

    setStatus("success")
    setEmail("")
  }

  const isHero = variant === "hero"
  const isSidebar = variant === "sidebar"

  return (
    <div className={isHero ? "mx-auto w-full max-w-2xl" : "w-full"}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className={
          isHero ? "flex flex-col gap-3 sm:flex-row" : "flex flex-col gap-3"
        }
      >
        <label htmlFor={inputId} className="sr-only">
          البريد الإلكتروني
        </label>
        <input
          id={inputId}
          type="email"
          inputMode="email"
          dir="rtl"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== "idle") setStatus("idle")
          }}
          placeholder="أدخل بريدك الإلكتروني"
          aria-invalid={status === "error"}
          className={
            isHero
              ? "min-w-0 flex-1 rounded-xl border border-[#333] bg-[#0d0d0d] px-5 py-4 text-right text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#ea580c] focus-visible:ring-2 focus-visible:ring-[#ea580c]/40"
              : isSidebar
                ? "w-full rounded-xl border border-orange-800/50 bg-[#140a04] px-4 py-3 text-right text-sm text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#ea580c] focus-visible:ring-2 focus-visible:ring-[#ea580c]/40"
                : "w-full rounded-xl border border-[#292929] bg-[#171717] px-4 py-3 text-right text-sm text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#ea580c] focus-visible:ring-2 focus-visible:ring-[#ea580c]/40"
          }
        />

        <button
          type="submit"
          className={
            isHero
              ? "shrink-0 rounded-xl bg-[#ea580c] px-8 py-4 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#f97316] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              : isSidebar
                ? "w-full rounded-xl bg-[#ea580c] py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#f97316] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                : "w-full rounded-full bg-[#ea580c] py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#f97316] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          }
        >
          {buttonLabel}
        </button>
      </form>

      {status === "error" && (
        <p role="alert" className="mt-2.5 text-right text-sm text-red-400">
          يرجى إدخال بريد إلكتروني صحيح.
        </p>
      )}

      {status === "success" && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-2.5 flex items-center gap-2 text-sm text-emerald-400 ${
            isHero ? "justify-center" : "justify-start"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>تم الاشتراك بنجاح! ستصلك أحدث مقالات التصوير قريباً.</span>
        </p>
      )}
    </div>
  )
}
