"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = "الاسم الكامل مطلوب";
    if (!phone) nextErrors.phone = "رقم الهاتف مطلوب";
    if (!email) nextErrors.email = "البريد الإلكتروني مطلوب";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "صيغة البريد الإلكتروني غير صحيحة";
    if (!subject) nextErrors.subject = "موضوع الرسالة مطلوب";
    if (!message) nextErrors.message = "نص الرسالة مطلوب";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Demo project: no backend is wired up. In production, send `data`
    // to an API route (e.g. app/api/contact/route.ts) or a form service.
    setStatus("sent");
    form.reset();
  }

  const inputClass =
    "w-full bg-black border border-gold/15 focus:border-gold px-4 py-3.5 text-sm placeholder:text-muted/70 outline-none transition-colors duration-300";
  const labelClass = "block text-sm text-muted mb-2";
  const errorClass = "text-[12px] text-red-400 mt-1.5";

  if (status === "sent") {
    return (
      <div className="border border-gold/30 bg-black-card p-10 text-center">
        <div className="w-14 h-14 mx-auto mb-5 rounded-full border border-gold flex items-center justify-center">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#c9a961" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-cairo font-bold text-xl mb-3">
          تم إرسال رسالتكم بنجاح
        </h3>
        <p className="text-muted text-sm leading-7 max-w-sm mx-auto">
          شكرًا لتواصلكم مع مكتب العدل للمحاماة والاستشارات القانونية. سيقوم
          فريقنا بمراجعة رسالتكم والرد عليكم في أقرب وقت ممكن.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-7 text-gold text-sm border-b border-gold/40 hover:border-gold pb-0.5 transition-colors duration-300"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="name" className={labelClass}>
          الاسم الكامل <span className="text-gold">*</span>
        </label>
        <input id="name" name="name" type="text" className={inputClass} placeholder="اكتب اسمك الكامل" />
        {errors.name && <p className={errorClass}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          رقم الهاتف <span className="text-gold">*</span>
        </label>
        <input id="phone" name="phone" type="tel" className={inputClass} placeholder="+965 ..." style={{ direction: "ltr" }} />
        {errors.phone && <p className={errorClass}>{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          البريد الإلكتروني <span className="text-gold">*</span>
        </label>
        <input id="email" name="email" type="email" className={inputClass} placeholder="example@email.com" style={{ direction: "ltr" }} />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          موضوع الرسالة <span className="text-gold">*</span>
        </label>
        <input id="subject" name="subject" type="text" className={inputClass} placeholder="موضوع استفساركم" />
        {errors.subject && <p className={errorClass}>{errors.subject}</p>}
      </div>

      <div className="md:col-span-2">
        <label htmlFor="message" className={labelClass}>
          نص الرسالة <span className="text-gold">*</span>
        </label>
        <textarea id="message" name="message" rows={5} className={`${inputClass} resize-none`} placeholder="اكتب تفاصيل استفساركم هنا..." />
        {errors.message && <p className={errorClass}>{errors.message}</p>}
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          className="group relative overflow-hidden inline-flex items-center gap-2 border border-gold text-gold-light font-cairo font-semibold text-sm px-9 py-4 transition-colors duration-500 hover:text-black"
        >
          <span className="relative z-10">إرسال الرسالة</span>
          <span className="absolute inset-0 bg-gradient-to-l from-gold-light via-gold to-gold-dim translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
        </button>
      </div>
    </form>
  );
}
