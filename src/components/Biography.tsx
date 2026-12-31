export default function Biography({ en }: { en: boolean }) {
  return (
    <section id="biography" className="spread">
      <h2>{en ? 'About me' : 'درباره من'}</h2>
      <div>
        <p>
          {en
            ? 'I’m Marzieh Ghaffari, an attorney and member of the Iranian Central Bar Association. I hold a master’s degree in private law.'
            : 'من مرضیه غفاری، وکیل پایه یک دادگستری و عضو کانون وکلای دادگستری مرکز هستم. در دورهٔ کارشناسی ارشد، حقوق خصوصی خواندم.'}
        </p>
        <p>
          {en
            ? 'Much of my work involves reviewing case files, drafting commercial contracts and preparing written arguments for court.'
            : 'بخش مهمی از کار من بررسی اسناد پرونده، تنظیم قراردادهای تجاری و نوشتن لوایح دفاعی است.'}
        </p>
        <a href="#contact">
          {en ? 'Discuss your case ↘' : 'گفت‌وگو درباره پرونده شما ↙'}
        </a>
      </div>
    </section>
  )
}
