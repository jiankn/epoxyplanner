import { pvuvScript } from "../src/templates/analytics.mjs";
import { HTML_ROUTES, REDIRECTS, REDIRECT_PRESETS } from "./_generated-routes.js";

const CANONICAL_HOST = "epoxyplanner.com";

// Conservative rollout. Unknown locations and every unlisted region stay opt-in.
const LIMITED_ANALYTICS = new Set(["AZ", "GA", "IN", "MO", "NC", "OH", "SC", "TN", "TX", "UT", "VA", "WI"]);

function replayPolicy(request) {
  const { country, regionCode } = request.cf || {};
  const limited = country === "US" && LIMITED_ANALYTICS.has(regionCode) &&
    request.headers.get("Sec-GPC") !== "1" && request.headers.get("DNT") !== "1";
  return Response.json({ limited }, { headers: {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
    "Cross-Origin-Resource-Policy": "same-origin"
  } });
}

const STATIC_ROOT_FILES = new Set([
  "/404.html",
  "/pt-br/404.html",
  "/es/404.html",
  "/fr/404.html",
  "/de/404.html",
  "/it/404.html",
  "/robots.txt",
  "/sitemap.xml",
  "/sitemap-index.xml",
  "/sitemap-calculators.xml",
  "/sitemap-guides.xml",
  "/sitemap-site.xml",
  "/_redirects"
]);

const NOT_FOUND_COPY = {
  en: {
    lang: "en",
    canonical: "https://epoxyplanner.com/404.html",
    title: "Page Not Found | Epoxy Planner",
    desc: "This Epoxy Planner page does not exist.",
    h1: "Page Not Found",
    intro: "Use the epoxy calculators and guides to find the planning page you need.",
    links: [
      ["/epoxy-calculator/", "Epoxy Calculator"],
      ["/epoxy-coverage-calculator/", "Coverage Calculator"],
      ["/epoxy-cost-calculator/", "Cost Calculator"]
    ]
  },
  "pt-BR": {
    lang: "pt-BR",
    canonical: "https://epoxyplanner.com/pt-br/404.html",
    title: "Página não encontrada | Epoxy Planner",
    desc: "Esta página do Epoxy Planner não existe.",
    h1: "Página não encontrada",
    intro: "Use nossas calculadoras e guias em português para estimar resina epóxi.",
    links: [
      ["/pt-br/", "Calculadora de Resina Epóxi"],
      ["/pt-br/consumo-resina-epoxi-por-m2/", "Consumo por m²"],
      ["/pt-br/preco-piso-epoxi-m2/", "Preço por m²"]
    ]
  },
  es: {
    lang: "es",
    canonical: "https://epoxyplanner.com/es/404.html",
    title: "Página no encontrada | Epoxy Planner",
    desc: "Esta página de Epoxy Planner no existe.",
    h1: "Página no encontrada",
    intro: "Utiliza nuestras calculadoras y guías en español para calcular resina epoxi.",
    links: [
      ["/es/", "Calculadora de Resina Epoxi"],
      ["/es/consumo-resina-epoxi-por-m2/", "Consumo por m²"],
      ["/es/precio-suelo-epoxi-m2/", "Precio por m²"]
    ]
  },
  fr: {
    lang: "fr",
    canonical: "https://epoxyplanner.com/fr/404.html",
    title: "Page introuvable | Epoxy Planner",
    desc: "Cette page Epoxy Planner n’existe pas.",
    h1: "Page introuvable",
    intro: "Utilisez nos calculateurs et guides en français pour estimer votre résine époxy.",
    links: [
      ["/fr/", "Calculateur Résine Époxy"],
      ["/fr/quantite-resine-epoxy-par-m2/", "Quantité par m²"],
      ["/fr/prix-resine-epoxy-m2/", "Prix au m²"]
    ]
  },
  de: {
    lang: "de",
    canonical: "https://epoxyplanner.com/de/404.html",
    title: "Seite nicht gefunden | Epoxy Planner",
    desc: "Diese Seite existiert auf Epoxy Planner nicht.",
    h1: "Seite nicht gefunden",
    intro: "Nutze unsere Epoxidharz-Rechner und Ratgeber auf Deutsch.",
    links: [
      ["/de/", "Epoxidharz-Rechner"],
      ["/de/epoxidharz-verbrauch-pro-m2/", "Verbrauch pro m²"],
      ["/de/epoxidharz-kosten-pro-m2/", "Kosten pro m²"]
    ]
  },
  it: {
    lang: "it",
    canonical: "https://epoxyplanner.com/it/404.html",
    title: "Pagina non trovata | Epoxy Planner",
    desc: "Questa pagina di Epoxy Planner non esiste.",
    h1: "Pagina non trovata",
    intro: "Usa i nostri calcolatori e guide in italiano per stimare la resina epossidica.",
    links: [
      ["/it/", "Calcolatore Resina Epossidica"],
      ["/it/consumo-resina-epossidica-m2/", "Consumo al m²"],
      ["/it/prezzo-pavimento-resina-epossidica-m2/", "Prezzo al m²"]
    ]
  }
};

function detectLocale(pathname) {
  const clean = pathname.replace(/^\/+/, "").toLowerCase();
  if (clean === "pt-br" || clean.startsWith("pt-br/")) return "pt-BR";
  if (clean === "es" || clean.startsWith("es/")) return "es";
  if (clean === "fr" || clean.startsWith("fr/")) return "fr";
  if (clean === "de" || clean.startsWith("de/")) return "de";
  if (clean === "it" || clean.startsWith("it/")) return "it";
  return "en";
}

function isAssetPath(pathname) {
  return pathname.startsWith("/assets/") || /\.[a-z0-9]+$/i.test(pathname);
}

function notFoundHtml(pathname = "/") {
  const c = NOT_FOUND_COPY[detectLocale(pathname)] || NOT_FOUND_COPY.en;
  return `<!DOCTYPE html>
<html lang="${c.lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, follow" />
    <title>${c.title}</title>
    <meta name="description" content="${c.desc}" />
    <link rel="canonical" href="${c.canonical}" />
    <link rel="stylesheet" href="/assets/site.css" />
    ${pvuvScript}
  </head>
  <body>
    <main class="page-shell">
      <section class="hero">
        <div class="hero__copy">
          <p class="eyebrow">404</p>
          <h1>${c.h1}</h1>
          <p class="hero__intro">${c.intro}</p>
          <div class="hero-actions">
            ${c.links.map(([href, label]) => `<a class="hero-action" href="${href}"><span class="hero-action__text">${label}</span></a>`).join("\n            ")}
          </div>
        </div>
      </section>
    </main>
  </body>
</html>`;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  let canonicalRedirect = false;

  if (url.hostname === `www.${CANONICAL_HOST}`) {
    url.hostname = CANONICAL_HOST;
    url.protocol = "https:";
    canonicalRedirect = true;
  }

  if (url.protocol !== "https:" && url.hostname === CANONICAL_HOST) {
    url.protocol = "https:";
    canonicalRedirect = true;
  }

  // 已合并页面的旧地址：301 到保留页
  const redirectPath = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  const redirectTarget = REDIRECTS.get(redirectPath);
  if (redirectTarget) {
    url.pathname = redirectTarget;
    for (const [name, value] of Object.entries(REDIRECT_PRESETS.get(redirectPath) || {})) url.searchParams.set(name, value);
    return Response.redirect(url.toString(), 301);
  }
  if (HTML_ROUTES.has(redirectPath) && url.pathname !== redirectPath) {
    url.pathname = redirectPath;
    canonicalRedirect = true;
  }
  if (canonicalRedirect) return Response.redirect(url.toString(), 301);
  if (url.pathname === "/replay-policy") return replayPolicy(context.request);
  if (url.pathname.endsWith("/404.html")) {
    return new Response(notFoundHtml(url.pathname), {status:404, headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, follow"}});
  }

  if (STATIC_ROOT_FILES.has(url.pathname) || (isAssetPath(url.pathname) && !url.pathname.endsWith(".html"))) {
    return context.next();
  }

  if (HTML_ROUTES.has(url.pathname)) {
    return context.next();
  }

  return new Response(notFoundHtml(url.pathname), {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, follow"
    }
  });
}
