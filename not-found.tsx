import Link from "next/link";

export const metadata = {
  title: "الصفحة غير موجودة",
};

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center grid-glow px-5 text-center pt-20">
      <div>
        <span className="font-cairo font-black text-7xl md:text-8xl bg-gradient-to-l from-gold-light to-gold bg-clip-text text-transparent" style={{ direction: "ltr" }}>
          404
        </span>
        <h1 className="font-cairo font-bold text-2xl md:text-3xl mt-6 mb-4">
          الصفحة التي تبحث عنها غير موجودة
        </h1>
        <p className="text-muted max-w-md mx-auto leading-7 mb-9">
          يبدو أن الرابط الذي اتبعته غير صحيح أو أن الصفحة تم نقلها. يمكنك
          العودة إلى الصفحة الرئيسية لمتابعة تصفح الموقع.
        </p>
        <Link
          href="/"
          className="inline-flex border border-gold text-gold-light font-cairo font-semibold text-sm px-8 py-3.5 hover:bg-gold hover:text-black transition-colors duration-300"
        >
          العودة إلى الرئيسية
        </Link>
      </div>
    </section>
  );
}
