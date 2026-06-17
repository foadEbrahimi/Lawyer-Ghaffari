import { Award, Scale, GraduationCap } from 'lucide-react'

export default function StatsBar() {
  return (
    <section
      className="border-b border-outline-variant/20 bg-surface"
      aria-label="آمار و اعتماد"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-8">
        <div className="grid grid-cols-1 gap-8 divide-y text-center md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-x-reverse md:divide-outline-variant/30">
          <div className="py-4 md:py-0">
            <Award
              className="mb-2 block text-4xl text-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            />
            <h3 className="text-[20px] font-semibold leading-[28px] text-on-surface">
              بیش از ۱۰ سال سابقه
            </h3>
          </div>
          <div className="py-4 md:py-0">
            <Scale
              className="mb-2 block text-4xl text-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            />
            <h3 className="text-[20px] font-semibold leading-[28px] text-on-surface">
              عضو کانون وکلای مرکز
            </h3>
          </div>
          <div className="py-4 md:py-0">
            <GraduationCap
              className="mb-2 block text-4xl text-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            />
            <h3 className="text-[20px] font-semibold leading-[28px] text-on-surface">
              کارشناسی ارشد حقوق
            </h3>
          </div>
        </div>
      </div>
    </section>
  )
}
