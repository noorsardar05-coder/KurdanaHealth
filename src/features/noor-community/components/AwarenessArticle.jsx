import { t, L } from "../i18n/index.js";
import BodyArt from "./BodyArt.jsx";
import { updateDiseaseProgress } from "../utils/storage.js";

function Paragraphs({ items, lang }) {
  return (items || []).map((item, i) => (
    <p key={i} className="noor-body">
      {L(item, lang)}
    </p>
  ));
}

export default function AwarenessArticle({ lang, disease, state, setState, onQuiz, onBack }) {
  const tx = (k, vars) => t(k, lang, vars);

  function openQuiz() {
    setState(
      updateDiseaseProgress(state, disease.id, {
        sectionIndex: 1,
        completed: true,
      })
    );
    onQuiz?.();
  }

  return (
    <article className="noor-feature">
      <div className="noor-lesson__head">
        <p className="noor-hero__eyebrow">
          {tx("brand")}
          <span aria-hidden="true"> · </span>
          {L(disease.category, lang)}
        </p>
        <button type="button" className="noor-btn noor-btn--ghost" onClick={onBack}>
          {tx("back")}
        </button>
      </div>

      <header className="noor-feature__mast">
        <div>
          <p className="noor-label">{L(disease.kicker, lang)}</p>
          <h1 className="noor-feature__title">{L(disease.title, lang)}</h1>
          <p className="noor-feature__sub">{L(disease.subtitle, lang)}</p>
          <p className="noor-feature__statement">{L(disease.statement, lang)}</p>
        </div>
        <div className="noor-feature__art" aria-hidden="true">
          <BodyArt kind={disease.heroIllustration || "meninges"} className="noor-body-svg" />
        </div>
      </header>

      <div className="noor-feature__lead">
        <Paragraphs items={disease.lead} lang={lang} />
      </div>

      <div className="noor-feature__sections">
        {(disease.sections || []).map((section) => (
          <section key={L(section.n, lang)} className="noor-card noor-feature__section">
            <div className="noor-flow__item noor-feature__heading">
              <div className="noor-flow__num">{L(section.n, lang)}</div>
              <h2 className="noor-h2">{L(section.title, lang)}</h2>
            </div>

            {section.kind === "situation" && section.date && (
              <p className="noor-feature__date">
                <span>{tx("situationAsOf")}</span>
                <time dateTime="2026-11-29">{L(section.date, lang)}</time>
              </p>
            )}

            {section.intro && <p className="noor-body">{L(section.intro, lang)}</p>}

            {section.items?.length > 0 && (
              <ul className={`noor-list ${section.kind === "situation" ? "" : "noor-feature__points"}`}>
                {section.items.map((item, i) => (
                  <li key={i}>{L(item, lang)}</li>
                ))}
              </ul>
            )}

            <Paragraphs items={section.paragraphs} lang={lang} />

            {section.callout && (
              <div className="noor-note">
                <strong>{L(section.callout.label, lang)}</strong>
                <p>{L(section.callout.text, lang)}</p>
              </div>
            )}

            {section.important && (
              <div className="noor-safety noor-feature__important">
                <strong>{L(section.important.label, lang)}</strong>
                <p>{L(section.important.text, lang)}</p>
              </div>
            )}
          </section>
        ))}
      </div>

      {disease.closing && (
        <section className="noor-message" aria-label={L(disease.closing.kicker, lang)}>
          <p className="noor-label">{L(disease.closing.kicker, lang)}</p>
          <h2 className="noor-message__headline">{L(disease.closing.headline, lang)}</h2>
          <Paragraphs items={disease.closing.paragraphs} lang={lang} />
          <p className="noor-message__emphasis">{L(disease.closing.emphasis, lang)}</p>
          <p className="noor-message__sign">{L(disease.closing.sign, lang)}</p>
        </section>
      )}

      <section className="noor-card noor-feature__sources">
        <h2 className="noor-h2">{tx("sources")}</h2>
        <ul className="noor-list">
          {(disease.sources || []).map((source, i) => (
            <li key={i}>{L(source, lang)}</li>
          ))}
        </ul>
      </section>

      <div className="noor-cta-row">
        <button type="button" className="noor-btn noor-btn--secondary" onClick={onBack}>
          {tx("back")}
        </button>
        <button type="button" className="noor-btn noor-btn--teal" onClick={openQuiz}>
          {tx("takeQuiz")}
        </button>
      </div>
    </article>
  );
}
