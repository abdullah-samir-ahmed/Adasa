import { Link } from "react-router-dom"
import { ArrowRight, ShieldCheck, FileText } from "lucide-react"
import { blogData } from "@/lib/posts"

type LegalPageProps = {
  type: "privacy" | "terms"
}

export default function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === "privacy"

  return (
    <main className="bg-[#0b0b0b] px-4 py-16 sm:px-6 lg:px-8" dir="rtl">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#2a2a2a] bg-[#141414] p-8 sm:p-12">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ea580c]/15 text-[#fb923c]">
          {isPrivacy ? (
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          ) : (
            <FileText className="h-6 w-6" aria-hidden="true" />
          )}
        </div>

        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {isPrivacy ? "سياسة الخصوصية" : "شروط الخدمة"}
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          آخر تحديث: يناير 2026 — مدونة {blogData.siteInfo.name}
        </p>

        <div className="mt-8 space-y-6 text-base leading-8 text-neutral-300">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="mb-2 text-xl font-bold text-white">
                  1. احترام خصوصيتك
                </h2>
                <p>
                  نحن في مدونة {blogData.siteInfo.name} نحترم خصوصية زوارنا
                  وقرائنا. يتم استخدام البريد الإلكتروني المدخل في نماذج النشرة
                  البريدية لإرسال تحديثات المقالات والدروس التعليمية فقط.
                </p>
              </section>
              <section>
                <h2 className="mb-2 text-xl font-bold text-white">
                  2. تفضيلات المظهر والتخزين المحلي
                </h2>
                <p>
                  يستخدم الموقع التخزين المحلي للمتصفح لحفظ تفضيلات العرض الخاصة
                  بك ولا يشارك بياناتك مع أي جهات خارجية.
                </p>
              </section>
              <section>
                <h2 className="mb-2 text-xl font-bold text-white">
                  3. التواصل معنا
                </h2>
                <p>
                  لأي استفسارات حول الخصوصية، يمكنك مراسلتنا عبر{" "}
                  <a
                    href={`mailto:${blogData.siteInfo.email}`}
                    className="text-[#fb923c] no-underline hover:underline"
                  >
                    {blogData.siteInfo.email}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="mb-2 text-xl font-bold text-white">
                  1. استخدام المحتوى
                </h2>
                <p>
                  جميع المقالات والشروحات المنشورة في مدونة{" "}
                  {blogData.siteInfo.name} مخصصة للأغراض التعليمية وتطوير مهارات
                  التصوير الفوتوغرافي.
                </p>
              </section>
              <section>
                <h2 className="mb-2 text-xl font-bold text-white">
                  2. حقوق النشر
                </h2>
                <p>
                  يُسمح بمشاركة روابط المقالات مع الإشارة إلى المصدر، ولا يجوز
                  إعادة نشر المحتوى النصي كاملاً دون إذن مسبق.
                </p>
              </section>
              <section>
                <h2 className="mb-2 text-xl font-bold text-white">
                  3. التعديلات على الشروط
                </h2>
                <p>
                  قد نقوم بتحديث هذه الشروط من وقت لآخر لتحسين الخدمة وتوضيح
                  السياسات المعمول بها.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="mt-10 border-t border-[#262626] pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#fb923c] no-underline transition hover:text-white"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </main>
  )
}
