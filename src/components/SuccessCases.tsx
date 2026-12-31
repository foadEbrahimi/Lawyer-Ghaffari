const fa = [
  {
    title: 'الزام به تنظیم سند رسمی',
    category: 'دعاوی ملکی',
    duration: '۳ ماه',
    description:
      'موکل مالک یک واحد آپارتمان در منطقه ولنجک بود که فروشنده از تنظیم سند رسمی امتناع می‌کرد. با ارائه قولنامه رسمی و مستندات پرداخت، حکم الزام به تنظیم سند اخذ شد.',
    result: 'حکم قطعی به نفع موکل',
  },
  {
    title: 'حضانت فرزند',
    category: 'دعاوی خانواده',
    duration: '۲ ماه',
    description:
      'پس از صدور حکم اولیه حضانت به نفع پدر، با تهیه گزارش مددکاری اجتماعی و اثبات شرایط مساعد مادر، رأی تجدیدنظر نقض و حضانت به مادر واگذار شد.',
    result: 'نقض حکم اولیه',
  },
  {
    title: 'اقرار به جعل سند',
    category: 'حقوق کیفری',
    duration: '۴ ماه',
    description:
      'موکل متهم به جعل اسناد بانکی بود. با بررسی کارشناسی و تطبیق امضاها و همچنین ارائه آلیبی محرز، اتهام مردود اعلام و قرار منع تعقیب صادر شد.',
    result: 'قرار منع تعقیب',
  },
]

const english = [
  {
    title: 'Enforcing a property transfer',
    category: 'Real estate',
    duration: '3 months',
    description:
      'The seller of an apartment in Velenjak refused to transfer the title. The purchase agreement and payment records helped the client obtain a court order requiring the transfer.',
    result: 'Final judgment for the client',
  },
  {
    title: 'Child custody',
    category: 'Family law',
    duration: '2 months',
    description:
      'The court initially granted custody to the father. A social worker’s report and evidence of the mother’s living conditions helped secure custody for her on appeal.',
    result: 'Initial ruling overturned',
  },
  {
    title: 'Document forgery allegation',
    category: 'Criminal law',
    duration: '4 months',
    description:
      'The client was accused of forging bank documents. Expert analysis, signature comparisons and evidence of an alibi led to the dismissal of the allegation.',
    result: 'Decision not to prosecute',
  },
]

export default function SuccessCases({ en }: { en: boolean }) {
  const cases = en ? english : fa
  return (
    <section id="success-cases" className="spread">
      <h2>{en ? 'Selected cases' : 'منتخبی از پرونده‌ها'}</h2>
      <div>
        {cases.map((item) => (
          <article key={item.title}>
            <small>
              {item.category} · {item.duration}
            </small>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <strong>{item.result}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}
