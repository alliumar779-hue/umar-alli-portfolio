import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Contact — Umar Alli" };
export default function Contact() {
  return <section className="inner-page section-wrap contact-page">
    <div className="inner-kicker"><span className="eyebrow">CONTACT / 01</span><span>OPEN TO OPPORTUNITIES</span></div>
    <h1 className="inner-title">Have a good<br/><em>question?</em></h1>
    <div className="contact-layout"><div className="contact-details"><p className="lead">For collaborations, opportunities, or a conversation about a product you&apos;re working on, send me a message.</p><div className="contact-detail"><span>EMAIL</span><a href="mailto:alliumar779@gmail.com">alliumar779@gmail.com</a></div><div className="contact-detail"><span>PHONE</span><a href="tel:+2348135370972">+234 813 537 0972</a></div><div className="contact-detail"><span>ELSEWHERE</span><div className="social-list"><a href="https://github.com/alliumar779-hue" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance ↗</a><a href="https://contra.com/" target="_blank" rel="noreferrer">Contra ↗</a></div></div></div><ContactForm/></div>
  </section>;
}
