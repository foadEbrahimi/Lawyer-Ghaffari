const fa = [
  {
    title: 'دعاوی ملکی',
    intro:
      'مشاوره تخصصی در کلیه مراحل خرید و فروش ملک و حل و فصل اختلافات ملکی.',
    topics: [
      'الزام به تنظیم سند رسمی',
      'خلع ید و رفع تصرف عدوانی',
      'دعاوی شهرداری و کمیسیون ماده ۱۰۰',
      'قراردادهای مشارکت در ساخت',
    ],
  },
  {
    title: 'دعاوی تجاری و قراردادها',
    intro:
      'همراهی حقوقی شرکت‌ها در مسیر رشد و توسعه و مدیریت ریسک‌های قراردادی.',
    topics: [
      'تنظیم قراردادهای تجاری و بین‌المللی',
      'دعاوی ورشکستگی و تصفیه',
      'داوری در اختلافات بازرگانی',
      'وصول مطالبات اسناد تجاری',
    ],
  },
  {
    title: 'دعاوی خانواده',
    intro:
      'با رویکردی محترمانه و مصلحت‌آمیز برای حفظ حقوق طرفین در بحران‌های خانوادگی.',
    topics: [
      'طلاق توافقی و یک‌جانبه',
      'مطالبه مهریه و نفقه',
      'حضانت و ملاقات فرزندان',
      'انحصار وراثت و تقسیم ترکه',
    ],
  },
  {
    title: 'حقوق کیفری',
    intro:
      'تحلیل دقیق پرونده بر اساس مستندات و رویه قضایی برای دفاع قاطع در محاکم.',
    topics: [
      'دعاوی کلاهبرداری و جعل',
      'خیانت در امانت و سرقت',
      'جرایم رایانه‌ای و سایبری',
      'جرایم اقتصادی و قاچاق',
    ],
  },
]

const english = [
  {
    title: 'Real estate',
    intro:
      'Advice on buying and selling property and resolving ownership disputes.',
    topics: [
      'Enforcing title transfers',
      'Eviction and recovery of possession',
      'Municipal disputes and Article 100 Commission cases',
      'Joint development agreements',
    ],
  },
  {
    title: 'Business and contracts',
    intro:
      'Legal support for businesses managing growth and contractual risks.',
    topics: [
      'Commercial and international contracts',
      'Bankruptcy and liquidation',
      'Commercial arbitration',
      'Recovery of debts under negotiable instruments',
    ],
  },
  {
    title: 'Family law',
    intro:
      'Respectful representation focused on protecting the rights of everyone involved.',
    topics: [
      'Divorce by mutual consent or at the request of one spouse',
      'Mahr and maintenance claims',
      'Child custody and visitation',
      'Inheritance certificates and estate division',
    ],
  },
  {
    title: 'Criminal law',
    intro: 'Review of evidence and case law to prepare a defence in court.',
    topics: [
      'Fraud and forgery',
      'Breach of trust and theft',
      'Cybercrime',
      'Financial crime and smuggling',
    ],
  },
]

export default function Services({ en }: { en: boolean }) {
  const areas = en ? english : fa
  return (
    <section id="services" className="spread">
      <h2>
        {en ? 'Practice' : 'حوزه‌های'} <br />
        {en ? 'areas' : 'تخصص'}
      </h2>
      <div>
        {areas.map(({ title, intro, topics }, i) => (
          <details key={title} open={i === 0}>
            <summary>
              <small>
                {(i + 1).toLocaleString(en ? 'en' : 'fa-IR', {
                  minimumIntegerDigits: 2,
                })}
              </small>
              {title}
            </summary>
            <p>{intro}</p>
            <ul>
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}
