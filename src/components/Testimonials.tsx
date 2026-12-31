const fa = [
  [
    'تخصص و دقت خانم غفاری در پرونده ملکی ما واقعاً ستودنی بود. ایشان با تسلط کامل بر قوانین، بهترین نتیجه را برای ما رقم زدند.',
    'مهندس رضایی',
  ],
  [
    'در دعاوی تجاری شرکت، مشاوره های ایشان بسیار راهگشا بود. تعهد و اخلاق حرفه ای ایشان در تمام مراحل کار مشهود است.',
    'سارا احمدی',
  ],
  [
    'صبر و حوصله خانم وکیل در پرونده خانوادگی من باعث شد با آرامش خاطر مراحل قانونی را طی کنم. از ایشان بسیار سپاسگزارم.',
    'علی مرادی',
  ],
]

const english = [
  [
    'Ms. Ghaffari’s expertise and attention to detail stood out in our property dispute. Her knowledge of the law helped us get the best possible outcome.',
    'Eng. Rezaei',
  ],
  [
    'Her advice was very helpful in our company’s commercial disputes. Her dedication and professionalism were clear throughout.',
    'Sara Ahmadi',
  ],
  [
    'Her patience gave me peace of mind throughout my family case. I am very grateful.',
    'Ali Moradi',
  ],
]

export default function Testimonials({ en }: { en: boolean }) {
  const voices = en ? english : fa
  return (
    <section id="testimonials" className="spread">
      <h2>{en ? 'Client reviews' : 'از زبان موکلان'}</h2>
      <div>
        {voices.map(([quote, name]) => (
          <figure key={name}>
            <blockquote>
              {en ? '“' : '«'}
              {quote}
              {en ? '”' : '»'}
            </blockquote>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
