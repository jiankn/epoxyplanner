export const clarityCopy = {
  en: {
    question: "Allow Microsoft Clarity to use cookies and replay clicks and scrolling to help us improve the calculators?",
    allow: "Allow", decline: "Decline",
    policy: "If you allow it, Microsoft Clarity uses cookies and collects page URLs, device information and interactions such as clicks, scrolling and CSV exports. We use heatmaps and session replays to improve the tools. Form entries are masked. Links between tools may contain measurements. We store your choice in localStorage. Change it at any time under Privacy choices in the footer. This choice is separate from advertising."
  },
  "pt-BR": {
    question: "Permitir que o Microsoft Clarity use cookies e reproduza cliques e rolagens para melhorarmos as calculadoras?",
    allow: "Permitir", decline: "Recusar",
    policy: "Com sua permissão, o Microsoft Clarity usa cookies e coleta URLs, dados do dispositivo e interações como cliques, rolagens e exportações CSV. Usamos mapas de calor e reproduções de sessões para melhorar as ferramentas. Os campos preenchidos são mascarados. Links entre ferramentas podem conter medidas. Guardamos sua escolha no localStorage. Você pode alterá-la a qualquer momento nas opções de privacidade do rodapé, independentemente da publicidade."
  },
  es: {
    question: "¿Permites que Microsoft Clarity use cookies y reproduzca clics y desplazamientos para mejorar las calculadoras?",
    allow: "Permitir", decline: "Rechazar",
    policy: "Con tu permiso, Microsoft Clarity usa cookies y recoge URL, datos del dispositivo e interacciones como clics, desplazamientos y exportaciones CSV. Usamos mapas de calor y reproducciones de sesiones para mejorar las herramientas. Los campos cumplimentados se ocultan. Los enlaces entre herramientas pueden incluir medidas. Guardamos tu elección en localStorage. Puedes cambiarla en cualquier momento en las opciones de privacidad del pie de página, independientemente de la publicidad."
  },
  fr: {
    question: "Autoriser Microsoft Clarity à utiliser des cookies et à rejouer les clics et défilements pour améliorer les calculateurs ?",
    allow: "Autoriser", decline: "Refuser",
    policy: "Avec votre accord, Microsoft Clarity utilise des cookies et collecte les URL, des données sur votre appareil et des interactions comme les clics, le défilement et les exports CSV. Les cartes de chaleur et les relectures de sessions nous aident à améliorer nos outils. Les saisies sont masquées. Les liens entre outils peuvent contenir des mesures. Votre choix est enregistré dans localStorage. Vous pouvez le modifier à tout moment dans les options de confidentialité en bas de page, indépendamment de la publicité."
  },
  de: {
    question: "Darf Microsoft Clarity Cookies verwenden und Klicks und Scrollbewegungen wiedergeben, damit wir die Rechner verbessern können?",
    allow: "Zulassen", decline: "Ablehnen",
    policy: "Mit Ihrer Zustimmung verwendet Microsoft Clarity Cookies und erfasst URLs, Geräteinformationen und Aktionen wie Klicks, Scrollen und CSV-Exporte. Wir nutzen Heatmaps und Sitzungswiedergaben, um die Rechner zu verbessern. Eingaben werden maskiert. Links zwischen Rechnern können Maße enthalten. Wir speichern Ihre Wahl in localStorage. Sie können sie jederzeit unabhängig von der Werbung in den Datenschutzeinstellungen am Seitenende ändern."
  },
  it: {
    question: "Consenti a Microsoft Clarity di usare cookie e riprodurre clic e scorrimenti per migliorare i calcolatori?",
    allow: "Consenti", decline: "Rifiuta",
    policy: "Con il tuo consenso, Microsoft Clarity usa cookie e raccoglie URL, dati sul dispositivo e interazioni come clic, scorrimenti ed esportazioni CSV. Usiamo mappe di calore e riproduzioni delle sessioni per migliorare gli strumenti. I dati inseriti nei campi sono mascherati. I link tra strumenti possono contenere misure. Salviamo la scelta in localStorage. Puoi modificarla in qualsiasi momento nelle opzioni di privacy a piè di pagina, separatamente dalla pubblicità."
  }
};

export function addClarityDisclosure(page) {
  if ((page.canonicalKey ?? page.slug) !== "privacy") return page;
  const { policy } = clarityCopy[page.locale || "en"];
  const date = "2027-01-01";
  return {
    ...page, lastmod: date, reviewedOn: date,
    sections: [...page.sections, {
      title: "Microsoft Clarity", body: policy,
      links: [{label: "Microsoft Privacy Statement", url: "https://privacy.microsoft.com/privacystatement"}]
    }]
  };
}
