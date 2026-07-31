import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/10 pt-16 pb-7">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr] gap-10 pb-10 border-b border-gold/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpg"
                alt="شعار مكتب العدل للمحاماة والاستشارات القانونية"
                width={36}
                height={36}
                className="rounded-full object-contain h-9 w-9"
              />
              <span className="font-cairo font-bold text-base">{SITE.name}</span>
            </div>
            <p className="text-muted text-sm leading-7 max-w-sm">
              نقدم خدمات قانونية متكاملة مبنية على الخبرة والنزاهة، لحماية حقوق
              عملائنا وتحقيق مصالحهم في مختلف المجالات القانونية.
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-gold text-xs hover:bg-gold hover:text-black transition-colors duration-300"
                >
                  {s.label.slice(0, 1)}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-cairo text-gold text-sm mb-5 tracking-wide">
              روابط الصفحات
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-muted text-sm hover:text-gold-light transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cairo text-gold text-sm mb-5 tracking-wide">
              التواصل
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={SITE.phoneHref} className="text-muted hover:text-gold-light transition-colors duration-300" style={{ direction: "ltr", display: "inline-block" }}>
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className="text-muted hover:text-gold-light transition-colors duration-300">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-gold-light transition-colors duration-300">
                  واتساب
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center">
          <p className="text-muted text-xs">
            جميع الحقوق محفوظة © {new Date().getFullYear()} {SITE.name}
          </p>
          <p className="text-muted/60 text-[11px] mt-2 max-w-xl mx-auto leading-6">
            هذا الموقع نموذج تجريبي تم تصميمه لأغراض العرض ضمن أعمال Janvyx
            Technologies، وجميع الأسماء والبيانات الواردة فيه غير حقيقية.
          </p>
        </div>
      </div>
    </footer>
  );
}
