import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { VALUES } from "@/lib/site";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "تعرف على مكتب العدل للمحاماة والاستشارات القانونية، رؤيتنا، رسالتنا، والقيم التي نلتزم بها في تقديم خدماتنا القانونية.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="من نحن" title="من نحن" />

      <section className="pb-24 md:pb-28">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <Reveal>
            <p className="text-muted leading-8 text-base md:text-[17px] mb-6">
              تأسس مكتب العدل للمحاماة والاستشارات القانونية بهدف تقديم خدمات
              قانونية احترافية تلبي احتياجات الأفراد والشركات في مختلف
              المجالات القانونية. نؤمن بأن العمل القانوني الفعال يبدأ بالفهم
              الدقيق للوقائع والأنظمة، ولذلك نحرص على دراسة كل قضية بعناية
              وتقديم حلول عملية مبنية على المعرفة والخبرة.
            </p>
            <p className="text-muted leading-8 text-base md:text-[17px]">
              يعمل فريقنا وفق أعلى معايير المهنية والنزاهة والسرية، مع الحرص
              على بناء علاقات طويلة الأمد مع عملائنا تقوم على الثقة والوضوح.
              كما نسعى إلى حماية حقوق عملائنا وتمثيل مصالحهم بكفاءة، سواء أمام
              الجهات القضائية أو من خلال تقديم الاستشارات وصياغة العقود
              والتسويات القانونية.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-black-soft border-y border-gold/10 py-24">
        <div className="max-w-5xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <Reveal className="border border-gold/15 p-9 md:p-10">
            <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center mb-6">
              <Icon name="scale" className="w-5 h-5 text-gold" />
            </div>
            <h2 className="font-cairo font-bold text-xl mb-4">رؤيتنا</h2>
            <p className="text-muted leading-7 text-sm">
              أن نكون من المكاتب القانونية الموثوقة في دولة الكويت، من خلال
              تقديم خدمات قانونية متطورة تجمع بين الخبرة، والدقة، والالتزام
              المهني.
            </p>
          </Reveal>
          <Reveal delay={100} className="border border-gold/15 p-9 md:p-10">
            <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center mb-6">
              <Icon name="briefcase" className="w-5 h-5 text-gold" />
            </div>
            <h2 className="font-cairo font-bold text-xl mb-4">رسالتنا</h2>
            <p className="text-muted leading-7 text-sm">
              تقديم خدمات واستشارات قانونية متكاملة تساعد الأفراد والشركات على
              حماية حقوقهم واتخاذ قرارات قانونية سليمة.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <Reveal className="max-w-xl mx-auto text-center mb-16">
            <div className="flex items-center justify-center gap-2.5 text-gold font-cairo text-xs tracking-[3px] mb-5">
              <span className="w-1.5 h-1.5 bg-gold rotate-45" />
              قيمنا
            </div>
            <h2 className="font-cairo font-bold text-2xl md:text-3xl">
              المبادئ التي توجه عملنا
            </h2>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {VALUES.map((v) => (
                <div
                  key={v}
                  className="border border-gold/10 hover:border-gold-dim py-9 text-center transition-colors duration-300"
                >
                  <Icon name="check" className="w-5 h-5 text-gold mx-auto mb-4" />
                  <span className="font-cairo font-semibold">{v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
