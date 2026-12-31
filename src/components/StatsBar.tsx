export default function StatsBar({ en }: { en: boolean }) {
  return (
    <section className="credentials" aria-label={en ? 'Credentials' : 'سوابق'}>
      <span>{en ? 'Over 10 years in practice' : 'بیش از ۱۰ سال سابقه'}</span>
      <span>
        {en ? 'Central Bar Association member' : 'عضو کانون وکلای مرکز'}
      </span>
      <span>{en ? 'Master’s in private law' : 'کارشناسی ارشد حقوق خصوصی'}</span>
    </section>
  )
}
