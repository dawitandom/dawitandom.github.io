"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Linkedin, Mail, Phone, GraduationCap } from "lucide-react";

type Lang = "no" | "en";

// Fyll inn telefon og LinkedIn her. Tomme felt vises ikke på siden.
const contact = {
  email: "dawitandom1409@gmail.com",
  phone: "+4740987381",
  linkedin: "https://www.linkedin.com/in/dawit-andom-787199243/",
};

const leisure = [
  {
    key: "football",
    label: { no: "Fotball", en: "Football" },
    photos: [
      { src: "/fritid/fotball-1.jpg", alt: { no: "Fotballkamp", en: "Football match" } },
      { src: "/fritid/fotball-2.jpg", alt: { no: "Fotballkamp", en: "Football match" } },
      { src: "/fritid/fotball-3.jpg", alt: { no: "Fotballkamp", en: "Football match" } },
      { src: "/fritid/fotball-4.jpg", alt: { no: "Fotballkamp", en: "Football match" } },
      { src: "/fritid/fotball-5.jpg", alt: { no: "Fotballkamp på kveldstid", en: "Evening football match" } },
    ],
  },
  {
    key: "travel",
    label: { no: "Reise", en: "Travel" },
    photos: [
      { src: "/fritid/reise-1.jpg", alt: { no: "Utsikt over en storby om natten", en: "City view at night" } },
      { src: "/fritid/reise-2.jpg", alt: { no: "Store steinformasjoner", en: "Large rock formations" } },
      { src: "/fritid/reise-3.jpg", alt: { no: "Gylden statue sett fra en båt", en: "Golden statue seen from a boat" } },
      { src: "/fritid/reise-4.jpg", alt: { no: "Trehus omgitt av trær", en: "Wooden house among trees" } },
      { src: "/fritid/reise-5.jpg", alt: { no: "Utsikt over grønne daler", en: "View over green valleys" } },
      { src: "/fritid/reise-6.jpg", alt: { no: "Solnedgang langs en vei", en: "Sunset along a road" } },
    ],
  },
  {
    key: "events",
    label: { no: "Kamper og konserter", en: "Matches and concerts" },
    photos: [
      { src: "/fritid/kamp-1.jpg", alt: { no: "Fotballkamp sett fra tribunen", en: "Football match from the stands" }, pos: "50% 58%" },
      { src: "/fritid/konsert-1.jpg", alt: { no: "Konsert med storskjerm", en: "Concert with a large screen" }, pos: "50% 66%" },
    ],
  },
] as { key: string; label: { no: string; en: string }; photos: { src: string; alt: { no: string; en: string }; pos?: string }[] }[];

const projects = [
  {
    number: "01",
    name: "Kartverket 2025",
    kind: { no: "Fullstack · Gruppeprosjekt", en: "Fullstack · Team project" },
    description: {
      no: "Webapplikasjon utviklet i team, med fokus på backend, databaser, brukerroller og tilgangsstyring.",
      en: "A web application built in a team, focusing on backend development, databases, user roles and access control.",
    },
    stack: ["C#", "ASP.NET Core", "MariaDB", "Docker"],
    url: "https://github.com/dawitandom/Kartverket_2025",
  },
  {
    number: "02",
    name: "GIS & Kartografi",
    kind: { no: "Kart · Gruppeprosjekt", en: "Maps · Team project" },
    description: {
      no: "Interaktive kart og geografiske data. Prosjektet handlet om å gjøre kompleks informasjon lettere å utforske.",
      en: "Interactive maps and geospatial data. The project focused on making complex information easier to explore.",
    },
    stack: ["JavaScript", "MapLibre", "GeoJSON"],
    url: "https://github.com/haakonhalvors1/Oppgave-1-Webutvikling-GIS-Kartografi",
  },
  {
    number: "03",
    name: "IK Start",
    kind: { no: "Praksis · KI og automatisering", en: "Internship · AI and automation" },
    description: {
      no: "Prototype for analyse av treningsvideoer og registrering av ballberøringer. Utviklet i team under praksis hos IK Start.",
      en: "A prototype for analysing training videos and detecting ball touches, developed in a team during an internship at IK Start.",
    },
    stack: ["Python", "FastAPI", "YOLO", "ByteTrack"],
    url: null as string | null,
  },
];

const skills = [
  { label: { no: "Språk", en: "Languages" }, items: ["C#", "Python", "JavaScript", "SQL"] },
  { label: { no: "Rammeverk og biblioteker", en: "Frameworks & libraries" }, items: ["ASP.NET Core", "FastAPI", "MapLibre", "YOLO"] },
  { label: { no: "Verktøy og data", en: "Tools & data" }, items: ["Git", "Docker", "MariaDB", "GIS"] },
];

const content = {
  no: {
    nav: ["Prosjekter", "Om meg", "Kontakt"],
    heading: "Tredjeårsstudent i IT og informasjonssystemer.",
    intro:
      "Jeg studerer IT og informasjonssystemer og går nå siste året av bachelorgraden. Jeg har stor interesse for teknologi og utvikling, spesielt innen cybersikkerhet og systemutvikling. Denne høsten er jeg i praksis hos IK Start, hvor jeg og andre med studenter jobber med et AI-basert prosjekt knyttet til analyse av klubbens treningsøkter og kamper. Jeg er nysgjerrig og lærevillig, og liker å sette meg inn i nye teknologier og utvikle meg faglig gjennom praktisk arbeid.",
    ctaPrimary: "Se prosjekter",
    ctaSecondary: "Ta kontakt",
    facts: [
      ["Utdanning", "Universitetet i Agder"],
      ["Ferdig", "Sommeren 2027"],
      ["Sted", "Kristiansand"],
      ["Erfaring", "Praksis hos IK Start"],
    ],
    projects: "Utvalgte prosjekter",
    projectSub: "Arbeid fra studiet og fra praksis.",
    view: "Se kode",
    private: "Praksisprosjekt, ikke offentlig",
    about: "Om meg",
    aboutText: [
      "Jeg vil beskrive meg selv som en sosial og nysgjerrig person som liker å prøve nye ting og bli kjent med nye mennesker. Jeg liker å tilbringe tid med venner og familie, ha gode samtaler og lære av menneskene rundt meg. Jeg er ganske målbevisst og liker å ha noe å jobbe mot, men synes også det er viktig å nyte hverdagen og ha det gøy underveis. Jeg er jordnær, åpen og kommer godt overens med de fleste.",
      
    ],
    leisure: "Fritid",
    leisureText:
      "Utenfor studiene spiller jeg aktivt fotball, og det er en stor del av hverdagen min. Jeg liker å reise og se nye steder, og jeg går gjerne på konserter og fotballkamper.",
    experience: "Akkurat nå",
    experienceText:
      "Tredjeårsstudent ved UiA, med forventet fullført grad sommeren 2027. Erfaring fra praksis hos IK Start og som mentor og læringsassistent.",
    skills: "Teknologi",
    contact: "Kontakt",
    email: "Send e-post",
    footer: "Kristiansand, Norge",
    note: "Prosjektene er teamarbeid, der jeg har bidratt på tvers av utviklingsoppgavene.",
    top: "Til toppen",
  },
  en: {
    nav: ["Projects", "About", "Contact"],
    heading: "Third-year student in IT and Information Systems.",
    intro:
      "I study IT and Information Systems and am now in the final year of my bachelor's degree. I have a strong interest in technology and development, especially cybersecurity and software development. This autumn I'm doing an internship at IK Start, where I work with Victor and other students on an AI-based project analysing the club's training sessions and matches. I'm curious and eager to learn, and I enjoy getting to know new technologies and growing professionally through hands-on work.",
    ctaPrimary: "View projects",
    ctaSecondary: "Get in touch",
    facts: [
      ["Education", "University of Agder"],
      ["Graduating", "Summer 2027"],
      ["Location", "Kristiansand, Norway"],
      ["Experience", "Internship at IK Start"],
    ],
    projects: "Selected projects",
    projectSub: "Work from university and from my internship.",
    view: "View code",
    private: "Internship project, not public",
    about: "About",
    aboutText: [
      "Before IT, I studied marketing. Over time I became more curious about the technology behind the products we use every day, and wanted to understand how they are actually built. That led me to the IT programme at UiA.",
      "I enjoy working in teams, contributing across different parts of development, and getting up to speed with new tools quickly.",
    ],
    leisure: "Outside of work",
    leisureText:
      "Outside my studies I play football actively, and it's a big part of my everyday life. I enjoy travelling and seeing new places, and I like going to concerts and football matches.",
    experience: "Currently",
    experienceText:
      "Third-year student at UiA, expected to graduate in summer 2027. Experience from an internship at IK Start and as a student mentor and teaching assistant.",
    skills: "Technology",
    contact: "Contact",
    email: "Send email",
    footer: "Kristiansand, Norway",
    note: "These are team projects, where I contributed across development tasks.",
    top: "Back to top",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("no");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dawit-lang");
      if (saved === "no" || saved === "en") setLang(saved);
    } catch {}
  }, []);
  const change = (next: Lang) => {
    setLang(next);
    try {
      localStorage.setItem("dawit-lang", next);
    } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const t = content[lang];

  return (
    <main>
      <header className="header">
        <div className="wrap nav">
          <a className="brand" href="#top">Dawit Andom</a>
          <nav aria-label="Main navigation">
            <a href="#projects">{t.nav[0]}</a>
            <a href="#about">{t.nav[1]}</a>
            <a href="#contact">{t.nav[2]}</a>
          </nav>
          <div className="languages" role="group" aria-label="Language">
            <button aria-pressed={lang === "no"} onClick={() => change("no")}>NO</button>
            <span aria-hidden="true">/</span>
            <button aria-pressed={lang === "en"} onClick={() => change("en")}>EN</button>
          </div>
        </div>
      </header>

      <section id="top" className="hero wrap">
        <div className="hero-main">
          <h1>{t.heading}</h1>
          <p className="intro">{t.intro}</p>
          <div className="cta">
            <a className="btn btn-primary" href="#projects">{t.ctaPrimary}</a>
            <a className="btn btn-ghost" href="#contact">{t.ctaSecondary}</a>
          </div>
        </div>
        <figure className="portrait">
          <img src="/dawit.jpg" alt="Dawit Andom" width={1000} height={1000} />
        </figure>
      </section>

      <div className="wrap">
        <dl className="facts">
          {t.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section id="projects" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{t.projects}</h2>
            <p>{t.projectSub}</p>
          </div>
          <div className="project-list">
            {projects.map((p) => (
              <article className="project" key={p.number}>
                <span className="project-number">{p.number}</span>
                <div className="project-body">
                  <p className="project-kind">{p.kind[lang]}</p>
                  <h3>{p.name}</h3>
                  <p className="project-desc">{p.description[lang]}</p>
                  <ul className="tags">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="project-action">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="project-link">
                      {t.view}<ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="muted-link">{t.private}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="disclaimer">{t.note}</p>
        </div>
      </section>

      <section id="about" className="section about">
        <div className="wrap about-grid">
          <div>
            <h2>{t.about}</h2>
          </div>
          <div>
            {t.aboutText.map((para, i) => <p key={i} className="about-copy">{para}</p>)}
            <div className="about-bottom">
              <div>
                <h3><GraduationCap size={16} aria-hidden="true" /> {t.experience}</h3>
                <p>{t.experienceText}</p>
              </div>
              <div>
                <h3>{t.skills}</h3>
                <dl className="skills">
                  {skills.map((g) => (
                    <div key={g.label.en}>
                      <dt>{g.label[lang]}</dt>
                      <dd>{g.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap leisure">
          <div className="leisure-head">
            <h3>{t.leisure}</h3>
            <p>{t.leisureText}</p>
          </div>
          {leisure.map((g) => (
            <div className="leisure-group" key={g.key}>
              <p className="leisure-label">{g.label[lang]}</p>
              <div className={"photo-grid " + g.key}>
                {g.photos.map((ph) => (
                  <img
                    key={ph.src}
                    src={ph.src}
                    alt={ph.alt[lang]}
                    loading="lazy"
                    style={ph.pos ? { objectPosition: ph.pos } : undefined}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap contact-inner">
          <div>
            <h2>{t.contact}</h2>
          </div>
          <div className="contact-links">
            <a href={"mailto:" + contact.email}><Mail size={17} aria-hidden="true" />{contact.email}</a>
            {contact.phone && (
              <a href={"tel:" + contact.phone.replace(/\s/g, "")}><Phone size={17} aria-hidden="true" />{contact.phone}</a>
            )}
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" />LinkedIn</a>
            )}
          </div>
        </div>
      </section>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Dawit Andom</span>
        <span>{t.footer}</span>
        <a href="#top">{t.top} ↑</a>
      </footer>
    </main>
  );
}
