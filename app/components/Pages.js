import { site } from "../site";

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
const appleLink = (text) => <a href="https://www.apple.com/legal/privacy/">{text}</a>;

export function SupportPage({ t }) {
  const s = t.support;
  return (
    <>
      <section className="hero">
        <img src="/icon.png" alt={s.iconAlt} width="112" height="112" />
        <h1>{t.app}</h1>
        <p>{s.tagline}</p>
      </section>

      <section>
        <h2>{s.setupTitle}</h2>
        <ol className="steps">
          {s.setup.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>{s.faqTitle}</h2>
        {s.faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="contact">
        <h2>{s.helpTitle}</h2>
        <p>{s.help(mail)}</p>
      </section>
    </>
  );
}

export function PrivacyPage({ t }) {
  const p = t.privacy;
  return (
    <article className="policy">
      <h1>{p.title}</h1>
      <p className="muted">{p.updated}</p>
      <p className="lead">{p.lead}</p>
      {p.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{typeof body === "function" ? body(appleLink, mail) : body}</p>
        </section>
      ))}
    </article>
  );
}
