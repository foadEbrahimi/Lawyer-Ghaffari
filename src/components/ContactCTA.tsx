export default function ContactCTA({ en }: { en: boolean }) {
  return (
    <section className="invite">
      <h2>{en ? 'Need legal advice?' : 'نیاز به مشاوره حقوقی دارید؟'}</h2>
      <a className="pill" href="#contact">
        {en ? 'Request a consultation' : 'درخواست مشاوره'}
      </a>
      <a href="tel:+982177935324">
        {en ? 'Call the office ↘' : 'تماس با دفتر ↙'}
      </a>
    </section>
  )
}
