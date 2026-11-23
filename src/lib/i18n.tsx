import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translateText } from "./localize";

export type Lang = "en" | "it" | "fr";

const dict = {
  en: {
    nav_services: "Services", nav_work: "Work", nav_about: "Studio", nav_founder: "Founder", nav_contact: "Contact",
    cta_call: "Book a free 30-min call", cta_brief: "Send a project brief",
    hero_eyebrow: "Senior software & AI engineering · Ancona · Milano · Roma · Bologna",
    hero_title: "We build the software your business runs on.",
    hero_sub: "Adriforge is an Italian team of senior engineers delivering mobile apps, SaaS platforms, AI systems and cloud infrastructure for companies across Europe — under clear B2B contracts.",
    trust_1: "Senior engineers only", trust_2: "Italian VAT · EU B2B invoicing", trust_3: "GDPR-native delivery", trust_4: "NDA from day one",
    services_title: "What we deliver", work_title: "Selected work", process_title: "How we work",
    testimonials_title: "What clients say", final_title: "Have a project in mind?",
    final_sub: "Tell us what you need. You get a written response from a senior engineer within one business day.",
    form_name: "Full name", form_email: "Work email", form_company: "Company", form_service: "Service", form_budget: "Budget", form_timeline: "Timeline", form_message: "Tell us about the project",
    form_consent: "I agree to the processing of my data to receive a reply, as described in the Privacy Policy.",
    form_send: "Send brief", form_sent: "Thank you — we will reply within one business day.",
  },
  it: {
    nav_services: "Servizi", nav_work: "Progetti", nav_about: "Studio", nav_founder: "Fondatore", nav_contact: "Contatti",
    cta_call: "Prenota un colloquio gratuito di 30 min", cta_brief: "Presenta il tuo progetto",
    hero_eyebrow: "Ingegneria software e IA senior · Ancona · Milano · Roma · Bologna",
    hero_title: "Realizziamo il software che sostiene la tua azienda.",
    hero_sub: "Adriforge è un team italiano di ingegneri senior: app mobile, piattaforme SaaS, sistemi di intelligenza artificiale e infrastruttura cloud per aziende in tutta Europa — con contratti B2B chiari.",
    trust_1: "Solo ingegneri senior", trust_2: "Partita IVA italiana · fatturazione B2B UE", trust_3: "Conformità GDPR", trust_4: "NDA dal primo giorno",
    services_title: "Cosa realizziamo", work_title: "Progetti selezionati", process_title: "Come lavoriamo",
    testimonials_title: "Cosa dicono i clienti", final_title: "Hai un progetto in mente?",
    final_sub: "Raccontaci di cosa hai bisogno. Ricevi una risposta scritta da un ingegnere senior entro un giorno lavorativo.",
    form_name: "Nome e cognome", form_email: "Email aziendale", form_company: "Azienda", form_service: "Servizio", form_budget: "Budget", form_timeline: "Tempistiche", form_message: "Descrivi il progetto",
    form_consent: "Acconsento al trattamento dei miei dati per ricevere una risposta, come descritto nell’informativa sulla privacy.",
    form_send: "Invia la richiesta", form_sent: "Grazie — ti risponderemo entro un giorno lavorativo.",
  },
  fr: {
    nav_services: "Services", nav_work: "Réalisations", nav_about: "Studio", nav_founder: "Fondateur", nav_contact: "Contact",
    cta_call: "Réserver un appel gratuit de 30 min", cta_brief: "Présenter votre projet",
    hero_eyebrow: "Ingénierie logicielle & IA senior · Ancône · Milan · Rome · Bologne",
    hero_title: "Nous construisons le logiciel qui fait tourner votre entreprise.",
    hero_sub: "Adriforge est une équipe italienne d'ingénieurs seniors : applications mobiles, plateformes SaaS, systèmes d'IA et infrastructure cloud pour les entreprises de toute l'Europe — sous contrats B2B clairs.",
    trust_1: "Des ingénieurs seniors exclusivement", trust_2: "TVA italienne · facturation B2B UE", trust_3: "Conforme au RGPD", trust_4: "Accord de confidentialité dès le premier jour",
    services_title: "Nos expertises", work_title: "Sélection de projets", process_title: "Notre méthode",
    testimonials_title: "Ils en parlent", final_title: "Un projet en tête ?",
    final_sub: "Décrivez votre besoin. Un ingénieur senior vous répond par écrit sous un jour ouvré.",
    form_name: "Nom et prénom", form_email: "Adresse e-mail professionnelle", form_company: "Entreprise", form_service: "Service", form_budget: "Budget", form_timeline: "Calendrier", form_message: "Présentez-nous votre projet",
    form_consent: "J'accepte le traitement de mes données pour recevoir une réponse, comme décrit dans la politique de confidentialité.",
    form_send: "Envoyer", form_sent: "Merci — nous vous répondons sous un jour ouvré.",
  },
} as const;

export type DictKey = keyof (typeof dict)["en"];

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string }>({
  lang: "en", setLang: () => {}, t: (k) => dict.en[k],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    const nav = navigator.language.slice(0, 2);
    const candidate = saved ?? nav;
    const l: Lang = candidate === "it" || candidate === "fr" ? candidate : "en";
    setLangState(l);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { localStorage.setItem("lang", l); setLangState(l); };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}

export const useT = () => useContext(Ctx);

export function useCopy() {
  const { lang } = useT();
  // Only render-facing strings are translated; React elements, callbacks and
  // submitted form values remain untouched.
  return <T,>(value: T): T => typeof value === "string" ? translateText(value, lang) as T : value;
}
