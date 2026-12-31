const cases = [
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

export default function SuccessCases() {
  return (
    <section id="success-cases" className="spread">
      <h2>منتخبی از پرونده‌ها</h2>
      <div>{cases.map(item => (
        <article key={item.title}>
          <small>{item.category} · {item.duration}</small>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <strong>{item.result}</strong>
        </article>
      ))}</div>
    </section>
  )
}
