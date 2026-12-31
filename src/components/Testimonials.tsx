const voices = [
  [
    "تخصص و دقت خانم غفاری در پرونده ملکی ما واقعاً ستودنی بود. ایشان با تسلط کامل بر قوانین، بهترین نتیجه را برای ما رقم زدند.",
    "مهندس رضایی"
  ],
  [
    "در دعاوی تجاری شرکت، مشاوره های ایشان بسیار راهگشا بود. تعهد و اخلاق حرفه ای ایشان در تمام مراحل کار مشهود است.",
    "سارا احمدی"
  ],
  [
    "صبر و حوصله خانم وکیل در پرونده خانوادگی من باعث شد با آرامش خاطر مراحل قانونی را طی کنم. از ایشان بسیار سپاسگزارم.",
    "علی مرادی"
  ]
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="spread">
      <h2>از زبان موکلان</h2>
      <div>{voices.map(([quote, name]) => (
        <figure key={name}>
          <blockquote>«{quote}»</blockquote>
          <figcaption>{name}</figcaption>
        </figure>
      ))}</div>
    </section>
  )
}
