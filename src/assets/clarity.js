// Only the canonical, top-level site sets data-replay. Embeds and 404s omit this module.
const initial = document.documentElement.dataset.replay;
if (initial) initReplay(initial);

function initReplay(initialChoice) {
  const key = "epoxy.replay.v1";
  const buttons = document.querySelectorAll("button[data-replay]");
  let active = false;
  let installed = false;
  let limited = false;
  let choice;

  function clearReplayStorage() {
    // The SDK may retain a first-party marker after ConsentV2 withdrawal.
    // Leave the user's decision, saved projects and advertising storage alone.
    for (const name of ["_clck", "_clsk"]) {
      document.cookie = name + "=; Max-Age=0; Path=/; Secure";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=epoxyplanner.com; Secure";
    }
    try { sessionStorage.removeItem("_cltk"); } catch {}
  }

  function update(next) {
    const previouslyLimited = active && choice === "ask";
    const withdrawn = choice === "granted" && next !== "granted";
    choice = next;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.replay === next));
    }
    // Project handoffs may encode measurements in query strings or fragments.
    const eligible = !location.search && !location.hash.includes("=");
    const useLimited = next === "ask" && limited;
    const enable = (next === "granted" || useLimited) && eligible;
    for (const notice of document.querySelectorAll("[data-limited-notice]")) {
      notice.hidden = !(enable && useLimited);
    }
    if (active === enable) {
      if (active && previouslyLimited && next === "granted") {
        window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
      }
      if (withdrawn) clearReplayStorage();
      return;
    }
    active = enable;
    if (!enable) {
      window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      window.clarity("stop");
      clearReplayStorage();
      return;
    }

    window.clarity ||= function () {
      (window.clarity.q ||= []).push(arguments);
    };
    if (installed) window.clarity("start");
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: useLimited ? "denied" : "granted" });
    if (installed) return;
    installed = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.clarity.ms/tag/1024xb5dipx";
    document.head.append(script);
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const next = button.dataset.replay;
      limited = false;
      try { localStorage.setItem(key, next); }
      catch { update("denied"); return; }
      update(next);
    });
  }
  function sync() {
    limited = false;
    try { update(localStorage.getItem(key) || "ask"); }
    catch { update("denied"); }
  }
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) sync();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) sync(); });
  window.addEventListener("hashchange", () => update(choice));
  update(initialChoice);
  // Never infer consent from location. The Clarity project defaults to cookies off.
  // Only ask the edge for a boolean, without a URL, referrer or cookies.
  if (initialChoice === "ask" && !location.search && !location.hash.includes("=")) {
    fetch("/replay-policy", {
      cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer",
      redirect: "error", signal: AbortSignal.timeout?.(3500)
    }).then(response => response.ok ? response.json() : null).then(policy => {
      if (policy?.limited !== true || choice !== "ask" || localStorage.getItem(key) !== null) return;
      limited = true;
      update(choice);
    }).catch(() => {}); // Offline, unknown or malformed policy stays opt-in.
  }

  // Send only fixed event names. Never pass form fields, estimate details or CSV rows.
  const reported = new Set();
  function report(name) {
    if (!active || reported.has(name)) return;
    reported.add(name);
    window.clarity("event", name);
  }
  document.addEventListener("epoxy:csv", () => report("csv_export"));
  for (const form of document.querySelectorAll("form.calculator-root")) {
    const result = document.querySelector("[data-result-primary]");
    let observer;
    function edited() {
      if (!active) return;
      report("calculator_edited");
    }
    // The calculators also emit an estimate on page load, before any visitor input.
    form.addEventListener("estimate", event => {
      observer?.disconnect();
      if (!active || !event.detail?.result || !reported.has("calculator_edited") ||
          reported.has("result_visible") || !result || !window.IntersectionObserver) return;
      observer ??= new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          report("result_visible");
          observer.disconnect();
        }
      });
      observer.observe(result);
    });
    form.addEventListener("input", edited, true);
    form.addEventListener("change", event => {
      edited();
      if (/unit$/i.test(event.target.name)) report("unit_changed");
    }, true);
  }
}
