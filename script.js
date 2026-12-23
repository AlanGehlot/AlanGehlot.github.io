/* ==========================================================================
   Photo Slots Toggle
   Set to `true` once you drop your real images into `assets/photos/`.
   ========================================================================== */

const SHOW_PHOTO_SLOTS = false;
document.documentElement.dataset.photos = SHOW_PHOTO_SLOTS ? "on" : "off";

/* ==========================================================================
   Easy-to-edit Portfolio Content
   Replace these placeholder entries as you build projects during your degree.
   ========================================================================== */

const PROJECTS = [
  {
    id: "solvency-ii-nested-mc",
    num: "01",
    title: "Solvency II Nested Stochastic Engine",
    category: "quant",
    categoryLabel: "Quant",
    year: "2026",
    summary: "1,000 × 1,000 nested Monte Carlo & LSMC proxy engine for SCR (99.5% 1-year VaR) on participating life liabilities.",
    description:
      "Tackles insurance's hardest runtime problem: valuing optionality inside European participating life portfolios (guarantees, bonus declarations, dynamic lapse) across outer real-world economic scenarios and inner risk-neutral valuations under EIOPA Solvency II.",
    stack: "C++20, OpenMP, Python, R",
    takeaway: "Naive nested simulation hits 10^6+ liability valuations per reporting date; LSMC + Sobol sequences + variance reduction collapse runtime while keeping capital error tight.",
    method: "Outer ESG (real-world) -> Inner Hull-White 2F / Black-Karasinski (risk-neutral) -> Laguerre/Chebyshev LSMC regression -> 99.5% VaR SCR attribution & replicating-portfolio sanity check.",
    liveUrl: "https://github.com/AlanGehlot/",
    repoUrl: "https://github.com/AlanGehlot/",
    artwork: () => {
      const paths = [
        "58,210 112,196 168,208 224,180 280,192 336,162 392,174 448,144 504,158 582,128",
        "58,210 112,226 168,214 224,242 280,224 336,248 392,232 448,266 504,252 582,276",
        "58,210 112,202 168,184 224,194 280,164 336,144 392,154 448,122 504,110 582,92",
        "58,210 112,218 168,198 224,212 280,196 336,184 392,194 448,176 504,186 582,164",
      ];
      const lines = paths
        .map((pts, i) => `<polyline fill="none" stroke="#f5f5f3" stroke-opacity="${i === 2 ? "0.95" : "0.28"}" stroke-width="${i === 2 ? "2" : "1.1"}" points="${pts}"/>`)
        .join("");
      return `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#0b0b0b"/>
          <g stroke="#f5f5f3" stroke-opacity="0.12" stroke-width="1">
            <line x1="58" y1="84" x2="582" y2="84"/>
            <line x1="58" y1="146" x2="582" y2="146"/>
            <line x1="58" y1="210" x2="582" y2="210"/>
            <line x1="58" y1="274" x2="582" y2="274"/>
          </g>
          <rect x="448" y="64" width="134" height="226" fill="#f5f5f3" fill-opacity="0.06"/>
          <line x1="528" y1="64" x2="528" y2="290" stroke="#f5f5f3" stroke-opacity="0.55" stroke-dasharray="4 4"/>
          ${lines}
          <circle cx="528" cy="105" r="4" fill="#f5f5f3"/>
          <text x="58" y="324" fill="#f5f5f3" fill-opacity="0.58" font-family="monospace" font-size="11" letter-spacing="1.6">SOLVENCY II · LSMC · VaR(99.5%)</text>
          <text x="528" y="54" text-anchor="middle" fill="#f5f5f3" fill-opacity="0.7" font-family="monospace" font-size="10">SCR TAIL</text>
        </svg>
      `;
    },
  },
  {
    id: "cat-xl-pricing-engine",
    num: "02",
    title: "Catastrophe XL Reinsurance Pricer",
    category: "systems",
    categoryLabel: "Pricing",
    year: "2026",
    summary: "Concurrent EVT pricing engine for Excess-of-Loss treaties with reinstatements, OEP/AEP curves, and TVaR loadings.",
    description:
      "Models heavy-tailed non-life catastrophe exposure by splicing a bulk Lognormal/Gamma body into a Generalized Pareto (GPD) tail via Peaks-Over-Threshold, then applying layered treaty terms (attachment, limit, AAL, paid/free reinstatements).",
    stack: "Go (Golang), C#, SQL",
    takeaway: "Extreme tail quantiles diverge wildly under thin-tailed assumptions; cross-checking Monte Carlo against FFT/Panjer recursion exposes truncation and discretization bias.",
    method: "Frequency: Negative Binomial(r,p) | Severity: Lognormal body + GPD(xi, beta) tail -> Layered XL + reinstatements -> OEP/AEP, TVaR(99.6%), Wang transform risk margin & Panjer check.",
    liveUrl: "https://github.com/AlanGehlot/",
    repoUrl: "https://github.com/AlanGehlot/",
    artwork: () => `
      <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="360" fill="#0d0d0d"/>
        <line x1="60" y1="278" x2="580" y2="278" stroke="#f5f5f3" stroke-opacity="0.28"/>
        <line x1="60" y1="74" x2="60" y2="278" stroke="#f5f5f3" stroke-opacity="0.28"/>
        <rect x="278" y="88" width="144" height="190" fill="#f5f5f3" fill-opacity="0.09" stroke="#f5f5f3" stroke-opacity="0.32" stroke-dasharray="3 3"/>
        <path d="M60 90 C 138 96, 200 132, 278 184 C 344 226, 424 252, 580 264" fill="none" stroke="#f5f5f3" stroke-width="2.2"/>
        <path d="M60 118 C 144 134, 218 176, 304 220 C 378 250, 462 264, 580 270" fill="none" stroke="#f5f5f3" stroke-opacity="0.45" stroke-width="1.3"/>
        <text x="350" y="76" text-anchor="middle" fill="#f5f5f3" fill-opacity="0.68" font-family="monospace" font-size="10">XL LAYER [A, A+L]</text>
        <text x="60" y="324" fill="#f5f5f3" fill-opacity="0.58" font-family="monospace" font-size="11" letter-spacing="1.6">OEP / AEP · GPD TAIL · TVaR(99.6%)</text>
      </svg>
    `,
  },
  {
    id: "mortality-surface-modeler",
    num: "03",
    title: "Stochastic Mortality & Longevity Surface",
    category: "quant",
    categoryLabel: "Quant",
    year: "2026",
    summary: "Lee-Carter & CBD (M7) cohort mortality models with P-spline smoothing and bootstrapped longevity swap pricing.",
    description:
      "Calibrates age-period-cohort mortality improvements on European Human Mortality Database (HMD) life tables, quantifying parameter and process risk for annuity reserves and longevity risk transfer.",
    stack: "R, Python, C++",
    takeaway: "Small drifts in the cohort improvement slope compound violently over 40-year pension durations, making residual diagnostics and out-of-sample backtests non-negotiable.",
    method: "Poisson log-likelihood MLE (Newton-Raphson) -> Lee-Carter + CBD M7 cohort fit -> ARIMA/RWD projection -> Residual bootstrap (B=2,000) -> Annuity PV & q-forward hedge sensitivities.",
    liveUrl: "https://github.com/AlanGehlot/",
    repoUrl: "https://github.com/AlanGehlot/",
    artwork: () => {
      const grid = [];
      for (let row = 0; row < 6; row++) {
        let d = "";
        for (let col = 0; col < 10; col++) {
          const x = 86 + col * 52;
          const y = 248 - row * 24 - Math.sin(col * 0.55 + row * 0.4) * 14 - col * 3.8;
          d += col === 0 ? `M${x} ${y.toFixed(1)}` : ` L${x} ${y.toFixed(1)}`;
        }
        grid.push(`<path d="${d}" fill="none" stroke="#f5f5f3" stroke-opacity="${(0.24 + row * 0.13).toFixed(2)}" stroke-width="${row === 5 ? "2" : "1.1"}"/>`);
      }
      return `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#0b0b0b"/>
          ${grid.join("")}
          <text x="64" y="324" fill="#f5f5f3" fill-opacity="0.58" font-family="monospace" font-size="11" letter-spacing="1.6">LEE-CARTER / CBD M7 · HMD COHORTS</text>
        </svg>
      `;
    },
  },
  {
    id: "ifrs17-csm-engine",
    num: "04",
    title: "IFRS 17 CSM & ALM Cashflow Engine",
    category: "alm",
    categoryLabel: "IFRS 17",
    year: "2026",
    summary: "Immutable double-entry engine for BBA/VFA Contractual Service Margin roll-forwards, locked-in curves, and KR01 hedging.",
    description:
      "Auditable insurance accounting and asset-liability engine computing Fulfilment Cash Flows (FCF), Cost-of-Capital Risk Adjustment, CSM release via coverage units, and P&L variance attribution across economic, experience, and assumption changes.",
    stack: "C# (.NET 8), SQL, Python",
    takeaway: "IFRS 17 turns actuarial modeling into a strict state-machine problem: every basis-point curve move must reconcile deterministically to the cent without overwriting prior cohorts.",
    method: "Event-sourced cohort ledger -> BBA / VFA measurement -> Locked-in vs current discount curve -> Coverage-unit CSM amortization -> Duration, convexity & KR01 bucket attribution.",
    liveUrl: "https://github.com/AlanGehlot/",
    repoUrl: "https://github.com/AlanGehlot/",
    artwork: () => {
      const bars = [
        { x: 96, y: 120, h: 146, op: 0.9 },
        { x: 184, y: 102, h: 24, op: 0.45 },
        { x: 272, y: 118, h: 32, op: 0.65 },
        { x: 360, y: 144, h: 28, op: 0.38 },
        { x: 448, y: 162, h: 104, op: 0.95 },
      ];
      const rects = bars
        .map((b) => `<rect x="${b.x}" y="${b.y}" width="54" height="${b.h}" fill="#f5f5f3" fill-opacity="${b.op}"/>`)
        .join("");
      return `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#0c0c0c"/>
          <line x1="72" y1="266" x2="560" y2="266" stroke="#f5f5f3" stroke-opacity="0.32"/>
          <line x1="150" y1="120" x2="184" y2="120" stroke="#f5f5f3" stroke-opacity="0.35" stroke-dasharray="3 3"/>
          <line x1="238" y1="126" x2="272" y2="126" stroke="#f5f5f3" stroke-opacity="0.35" stroke-dasharray="3 3"/>
          <line x1="326" y1="150" x2="360" y2="150" stroke="#f5f5f3" stroke-opacity="0.35" stroke-dasharray="3 3"/>
          <line x1="414" y1="172" x2="448" y2="172" stroke="#f5f5f3" stroke-opacity="0.35" stroke-dasharray="3 3"/>
          ${rects}
          <text x="72" y="324" fill="#f5f5f3" fill-opacity="0.58" font-family="monospace" font-size="11" letter-spacing="1.6">IFRS 17 · CSM ROLL-FORWARD · KR01</text>
        </svg>
      `;
    },
  },
];

/* ==========================================================================
   Full EN / NL Translations (English & Belgian/Academic Dutch)
   ========================================================================== */

const I18N = {
  en: {
    "page.title": "Alan Gehlot — Portfolio",
    "nav.about": "About",
    "nav.work": "Work",
    "nav.journey": "Journey",
    "nav.contact": "Contact",
    "nav.prompt": "Found me interesting?",
    "nav.cta": "Contact me",
    "mobile.sub": "B.Sc. Business Economics · VUB Brussels",
    "hero.label": "Alan Gehlot — Portfolio & About",
    "hero.title": "Hello! I’m <span class=\"hero-name\">Alan</span>.<br /><em>An undergrad student in BBE at VUB, and soon an actuary after my master’s.</em>",
    "hero.subtitle":
      "Undergraduate in Business Economics specializing in Business Technology at VUB Brussels — aiming toward Actuarial and Financial Engineering.",
    "hero.ctaWork": "Selected work ↓",
    "hero.ctaAbout": "Read about me",
    "photo.slot1": "Photo Slot 01",
    "photo.ratio1": "Portrait · 4:5",
    "photo.cap1": "Fig. 01 — Portrait",
    "photo.loc1": "Brussels, BE",
    "photo.slot2": "Photo Slot 02",
    "photo.ratio2": "Workspace / Campus · 16:10",
    "photo.cap2": "Fig. 02 — Desk / Working",
    "photo.sub2": "Placeholder frame",
    "photo.slot3": "Photo Slot 03",
    "photo.cap3": "03 — Campus / Lectures",
    "photo.slot4": "Photo Slot 04",
    "photo.cap4": "04 — Building / Code",
    "photo.sub4": "Late night",
    "photo.slot5": "Photo Slot 05",
    "photo.cap5": "05 — Life / Outside",
    "photo.sub5": "Brussels",
    "about.heading": "Economics gives the question.<br />Code builds the answer.",
    "about.copy":
      "I’m Alan Gehlot, starting my Bachelor’s in Business Economics with a specialization in Business Technology at VUB Brussels. Most of my time sits between markets, math, and writing software across C++, C#, Python, R, and Go — building toward a Master’s in Actuarial and Financial Engineering.",
    "about.dtUniv": "University",
    "about.ddUniv": "VUB Brussels",
    "about.dtMajor": "Major",
    "about.ddMajor": "Business Economics — Business Technology",
    "about.dtNext": "Next Step",
    "about.ddNext": "M.Sc. Actuarial & Financial Engineering",
    "about.dtStack": "Stack",
    "work.kicker": "Archive / 2026",
    "work.title": "Selected Work.",
    "filter.all": "All",
    "filter.quant": "Quant",
    "filter.pricing": "Pricing",
    "work.open": "Open ↗",
    "work.footnote":
      "Target actuarial & financial engineering specs — edit progress and links in <code>script.js</code> as builds ship.",
    "journey.kicker": "In Frame & Ahead",
    "journey.title": "Moments & Direction.",
    "journey.intro":
      "My gallery of the journey, since the journey is more beautiful than the destination itself.",
    "h1.step": "2026 · Now",
    "h1.title": "B.Sc. Business Economics",
    "h1.copy":
      "Business Technology specialization at VUB Brussels. Strong core in economics, math, statistics, and programming.",
    "h2.step": "2027 · Year 02",
    "h2.title": "Quant & Systems",
    "h2.copy":
      "Pushing econometrics, probability, and performance-focused builds in C++, Go, Python, and R.",
    "h3.step": "2028 · Year 03",
    "h3.title": "Thesis & Internships",
    "h3.copy":
      "Bridging empirical finance with engineering ahead of graduation across fintech, analytics, or risk teams.",
    "h4.step": "Next · Master’s",
    "h4.title": "Actuarial & Financial Eng.",
    "h4.copy":
      "Graduate specialization focused on stochastic modeling, pricing, derivatives, and quantitative risk management.",
    "lang.working": "Working with",
    "contact.headline": "Got a problem<br /><em>worth building?</em>",
    "contact.note":
      "Always open to interesting conversations about economics, quant modeling, systems code, or collaborations.",
    "contact.emailLabel": "Email",
    "contact.copy": "Copy",
    "contact.copied": "Copied",
    "contact.linksLabel": "Links",
    "footer.mid": "VUB Brussels · Business Economics",
    "footer.top": "Back to top ↑",
    "cmodal.meta": "Direct Contact",
    "cmodal.title": "Let’s connect.",
    "cmodal.desc":
      "Copy my email below and drop me a note anytime — happy to chat about economics, quantitative projects, or software engineering.",
    "cmodal.copy": "Copy email",
    "cmodal.copied": "Copied ✓",
    "modal.close": "Close ✕",
    "modal.stack": "Stack",
    "modal.hard": "Why it’s hard",
    "modal.method": "Core Method & Spec",
    "modal.live": "Live preview ↗",
    "modal.repo": "Source code ↗",
  },
  nl: {
    "page.title": "Alan Gehlot — Portfolio",
    "nav.about": "Over mij",
    "nav.work": "Projecten",
    "nav.journey": "Traject",
    "nav.contact": "Contact",
    "nav.prompt": "Interessant gevonden?",
    "nav.cta": "Contacteer mij",
    "mobile.sub": "Ba. Bedrijfseconomie · VUB Brussel",
    "hero.label": "Alan Gehlot — Portfolio & Over mij",
    "hero.title": "Hallo! Ik ben <span class=\"hero-name\">Alan</span>.<br /><em>Bachelorstudent BBE aan de VUB, en binnenkort actuaris na mijn master.</em>",
    "hero.subtitle":
      "Bachelorstudent Bedrijfseconomie (specialisatie Bedrijfstechnologie) aan de VUB Brussel — met het oog op Actuariële en Financiële Ingenieurswetenschappen.",
    "hero.ctaWork": "Geselecteerd werk ↓",
    "hero.ctaAbout": "Lees over mij",
    "photo.slot1": "Fotoslot 01",
    "photo.ratio1": "Portret · 4:5",
    "photo.cap1": "Fig. 01 — Portret",
    "photo.loc1": "Brussel, BE",
    "photo.slot2": "Fotoslot 02",
    "photo.ratio2": "Werkplek / Campus · 16:10",
    "photo.cap2": "Fig. 02 — Bureau / Aan het werk",
    "photo.sub2": "Tijdelijk kader",
    "photo.slot3": "Fotoslot 03",
    "photo.cap3": "03 — Campus / Colleges",
    "photo.slot4": "Fotoslot 04",
    "photo.cap4": "04 — Bouwen / Code",
    "photo.sub4": "Laat op de avond",
    "photo.slot5": "Fotoslot 05",
    "photo.cap5": "05 — Leven / Buiten",
    "photo.sub5": "Brussel",
    "about.heading": "Economie stelt de vraag.<br />Code bouwt het antwoord.",
    "about.copy":
      "Ik ben Alan Gehlot en start mijn bachelor Bedrijfseconomie met specialisatie Bedrijfstechnologie aan de VUB Brussel. De meeste tijd beweeg ik tussen markten, wiskunde en software in C++, C#, Python, R en Go — op weg naar een master in Actuariële en Financiële Ingenieurswetenschappen.",
    "about.dtUniv": "Universiteit",
    "about.ddUniv": "VUB Brussel",
    "about.dtMajor": "Richting",
    "about.ddMajor": "Bedrijfseconomie — Bedrijfstechnologie",
    "about.dtNext": "Volgende stap",
    "about.ddNext": "Ma. Actuariële & Financiële Ingenieurswetenschappen",
    "about.dtStack": "Talen",
    "work.kicker": "Archief / 2026",
    "work.title": "Geselecteerd Werk.",
    "filter.all": "Alles",
    "filter.quant": "Quant",
    "filter.pricing": "Pricing",
    "work.open": "Open ↗",
    "work.footnote":
      "Beoogde actuariële en kwantitatieve specificaties — pas voortgang en links aan in <code>script.js</code> zodra builds live staan.",
    "journey.kicker": "In Beeld & Vooruit",
    "journey.title": "Momenten & Richting.",
    "journey.intro":
      "Mijn galerij van de reis, want de reis zelf is mooier dan de bestemming.",
    "h1.step": "2026 · Nu",
    "h1.title": "Ba. Bedrijfseconomie",
    "h1.copy":
      "Specialisatie Bedrijfstechnologie aan de VUB Brussel. Sterke basis in economie, wiskunde, statistiek en programmeren.",
    "h2.step": "2027 · Jaar 02",
    "h2.title": "Quant & Systemen",
    "h2.copy":
      "Verdieping in econometrie, kansrekening en performante tools in C++, Go, Python en R.",
    "h3.step": "2028 · Jaar 03",
    "h3.title": "Bachelorproef & Stages",
    "h3.copy":
      "Empirische finance verbinden met engineering via stages in fintech, analytics of risicobeheer.",
    "h4.step": "Hierna · Master",
    "h4.title": "Actuariële & Fin. Eng.",
    "h4.copy":
      "Mastergericht op stochastische modellering, pricing, derivaten en kwantitatief risicomanagement.",
    "lang.working": "Talen & tools",
    "contact.headline": "Een probleem dat<br /><em>gebouwd moet worden?</em>",
    "contact.note":
      "Altijd open voor boeiende gesprekken over economie, kwantitatieve modellen, systeemcode of samenwerkingen.",
    "contact.emailLabel": "E-mail",
    "contact.copy": "Kopieer",
    "contact.copied": "Gekopieerd",
    "contact.linksLabel": "Links",
    "footer.mid": "VUB Brussel · Bedrijfseconomie",
    "footer.top": "Naar boven ↑",
    "cmodal.meta": "Direct contact",
    "cmodal.title": "Laten we connecten.",
    "cmodal.desc":
      "Kopieer mijn e-mailadres en stuur gerust een bericht — altijd leuk om te praten over economie, kwantitatieve projecten of software engineering.",
    "cmodal.copy": "Kopieer e-mail",
    "cmodal.copied": "Gekopieerd ✓",
    "modal.close": "Sluit ✕",
    "modal.stack": "Stack",
    "modal.hard": "Waarom dit moeilijk is",
    "modal.method": "Kernmethode & Spec",
    "modal.live": "Live voorbeeld ↗",
    "modal.repo": "Broncode ↗",
  },
};

const PROJECTS_NL = {
  "solvency-ii-nested-mc": {
    title: "Solvency II Geneste Stochastische Engine",
    categoryLabel: "Quant",
    summary: "1.000 × 1.000 geneste Monte Carlo & LSMC proxy-engine voor SCR (99,5% 1-jaars VaR) op winstdelende levensverzekeringen.",
    description:
      "Pakt het zwaarste rekenprobleem binnen verzekeren aan: optiewaarde berekenen in Europese winstdelende levensportefeuilles (garanties, winstdeling, dynamische afkoop) over reële buitenscenario’s en risiconeutrale binnenscenario’s onder EIOPA Solvency II.",
    takeaway:
      "Naïeve geneste simulatie vraagt 10^6+ waarderingen per rapportagedatum; LSMC, Sobol-reeksen en variantiereductie drukken de rekentijd drastisch met behoud van kapitaalnauwkeurigheid.",
    method:
      "Outer ESG (real-world) -> Inner Hull-White 2F / Black-Karasinski (risk-neutral) -> Laguerre/Chebyshev LSMC-regressie -> 99,5% VaR SCR-attributie & replicating-portfolio controle.",
  },
  "cat-xl-pricing-engine": {
    title: "Catastrofe XL Herverzekeringspricer",
    categoryLabel: "Pricing",
    summary: "Concurrente EVT pricing-engine voor Excess-of-Loss contracten met reinstatements, OEP/AEP-curves en TVaR-opslagen.",
    description:
      "Modelleert zwaarstaartige niet-levenscatastrofes door een Lognormale/Gamma bulk te koppelen aan een Generalized Pareto (GPD) staart via Peaks-Over-Threshold, inclusief gelaagde contractvoorwaarden (retentie, limiet, AAL en reinstatements).",
    takeaway:
      "Extreme staartkwantielen ontsporen snel bij dunstaartige aannames; toetsing van Monte Carlo tegen FFT/Panjer-recursie legt truncatie- en discretisatiefouten bloot.",
    method:
      "Frequentie: Negatief Binomiaal(r,p) | Schade: Lognormaal lichaam + GPD(xi, beta) staart -> Gelaagd XL + reinstatements -> OEP/AEP, TVaR(99,6%), Wang-transformatie & Panjer-check.",
  },
  "mortality-surface-modeler": {
    title: "Stochastisch Sterfte- & Langlevenoppervlak",
    categoryLabel: "Quant",
    summary: "Lee-Carter & CBD (M7) cohortmodellen met P-spline smoothing en gebootstrapte pricing voor longevity swaps.",
    description:
      "Kalibreert leeftijds-, periode- en cohortverbeteringen op Europese Human Mortality Database (HMD) sterftetafels, en kwantificeert parameter- en procesrisico voor lijfrentereserves en longevity risk transfer.",
    takeaway:
      "Kleine verschuivingen in de cohorttrend versterken enorm over pensioenlooptijden van 40 jaar, waardoor residudiagnostiek en out-of-sample backtests onmisbaar zijn.",
    method:
      "Poisson log-likelihood MLE (Newton-Raphson) -> Lee-Carter + CBD M7 cohortfit -> ARIMA/RWD-projectie -> Residu-bootstrap (B=2.000) -> Lijfrente CW & q-forward gevoeligheden.",
  },
  "ifrs17-csm-engine": {
    title: "IFRS 17 CSM & ALM Kasstroom-Engine",
    categoryLabel: "IFRS 17",
    summary: "Onveranderlijk dubbelboekhoudsysteem voor BBA/VFA CSM roll-forwards, locked-in curves en KR01-hedging.",
    description:
      "Auditeerbare verzekeringsboekhouding en ALM-engine die Fulfilment Cash Flows (FCF), Cost-of-Capital Risk Adjustment, CSM-vrijval via coverage units en P&L-variantieattributie berekent over economische, ervarings- en aannamewijzigingen.",
    takeaway:
      "IFRS 17 maakt van actuarieel modelleren een strikt state-machine vraagstuk: elke basispunt curvebeweging moet deterministisch tot op de cent aansluiten zonder eerdere cohorten te overschrijven.",
    method:
      "Event-sourced cohortgrootboek -> BBA / VFA meting -> Locked-in vs actuele rentecurve -> Coverage-unit CSM-amortisatie -> Duration, convexiteit & KR01 bucket-attributie.",
  },
};

function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem("portfolio_lang");
    if (saved === "nl" || saved === "en") return saved;
  } catch {
    // Ignore storage errors
  }

  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || "en"];

  for (const raw of langs) {
    const code = String(raw || "").toLowerCase();
    if (code.startsWith("nl")) return "nl";
    if (code.startsWith("en")) return "en";
  }
  return "en";
}

let currentLang = detectInitialLanguage();

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function getLocalizedProject(project) {
  if (currentLang === "nl" && PROJECTS_NL[project.id]) {
    return { ...project, ...PROJECTS_NL[project.id] };
  }
  return project;
}

/* ==========================================================================
   DOM References
   ========================================================================== */

const header = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
const jokeScrollbar = document.getElementById("jokeScrollbar");
const jokeTrack = document.getElementById("jokeTrack");
const jokeFill = document.getElementById("jokeFill");
const jokeThumb = document.getElementById("jokeThumb");
const langToggle = document.getElementById("langToggle");
const heroMedia = document.getElementById("heroMedia");
const heroContent = document.getElementById("heroContent");
const heroDepth = document.getElementById("heroDepth");
const depthLayers = document.querySelectorAll(".depth-layer");
const heroFlash = document.getElementById("heroFlash");

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");

const projectList = document.getElementById("projectList");
const filterBtns = document.querySelectorAll(".filter-btn");

const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyBadge = document.getElementById("copyBadge");

const openContactModalBtn = document.getElementById("openContactModal");
const contactModal = document.getElementById("contactModal");
const contactModalClose = document.getElementById("contactModalClose");
const modalCopyEmailBtn = document.getElementById("modalCopyEmailBtn");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   Render Projects & Filtering
   ========================================================================== */

/* ==========================================================================
   In-Place Transformer Project Cards (NO popup!)
   - Off-white bottom flap slides UP behind the black casing
   - Black casing squeezes & expands downward to transform into full spec
   ========================================================================== */

let expandedProjectId = null;

function renderProjects() {
  if (!projectList) return;
  const activeFilterBtn = document.querySelector(".filter-btn.is-active");
  const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : "all";

  // Collapse if the active filter hides the currently expanded card
  if (expandedProjectId) {
    const stillVisible = PROJECTS.find(
      (p) => p.id === expandedProjectId && (activeFilter === "all" || p.category === activeFilter)
    );
    if (!stillVisible) expandedProjectId = null;
  }

  projectList.innerHTML = PROJECTS.map((raw) => {
    const project = getLocalizedProject(raw);
    const hidden = activeFilter !== "all" && project.category !== activeFilter;
    const expanded = expandedProjectId === project.id;
    return `
      <article
        class="work-card reveal is-visible${hidden ? " is-hidden" : ""}${expanded ? " is-expanded" : ""}"
        data-id="${project.id}"
        data-category="${project.category}"
      >
        <!-- Top BLACK casing: diagram squeezes & expands into full actuarial dossier -->
        <div class="work-card-black">
          <div class="work-dossier-head">
            <span class="mono">${project.num} / ${project.categoryLabel} · ${project.year}</span>
            <button
              type="button"
              class="work-dossier-close mono"
              data-close="${project.id}"
              aria-label="${t("modal.close")}"
            >
              ${t("modal.close")}
            </button>
          </div>

          <div
            class="work-card-media"
            data-toggle="${project.id}"
            role="button"
            tabindex="0"
            aria-expanded="${String(expanded)}"
            aria-label="${project.title}"
          >
            ${project.artwork()}
          </div>

          <div class="work-card-dossier" aria-hidden="${String(!expanded)}">
            <div class="work-card-dossier-inner">
              <div class="work-dossier-content">
                <h3 class="dossier-title">${project.title}</h3>
                <p class="dossier-desc">${project.description}</p>

                <div class="dossier-grid">
                  <div>
                    <span class="dossier-label">${t("modal.stack")}</span>
                    <p class="dossier-detail">${project.stack}</p>
                  </div>
                  <div>
                    <span class="dossier-label">${t("modal.hard")}</span>
                    <p class="dossier-detail">${project.takeaway}</p>
                  </div>
                </div>

                <div class="dossier-method-box">
                  <span class="dossier-label">${t("modal.method")}</span>
                  <p class="dossier-method">${(project.method || "").replace(/->/g, "→")}</p>
                </div>

                <div class="dossier-links">
                  <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-light">${t("modal.live")}</a>
                  <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t("modal.repo")}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom OFF-WHITE flap: slides UP behind the black casing on open -->
        <div class="work-card-paper-wrap" aria-hidden="${String(expanded)}">
          <div class="work-card-paper-clip">
            <button
              type="button"
              class="work-card-body"
              style="width: 100%; text-align: left;"
              data-toggle="${project.id}"
            >
              <div class="work-card-meta mono">
                <span>${project.num} / ${project.categoryLabel}</span>
                <span>${project.year}</span>
              </div>
              <h3 class="work-card-title">${project.title}</h3>
              <p class="work-card-summary">${project.summary}</p>
              <div class="work-card-foot mono">
                <span>${project.stack}</span>
                <span class="work-card-arrow" aria-hidden="true">${t("work.open")}</span>
              </div>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  projectList.classList.toggle("is-filtered", activeFilter !== "all");
  projectList.classList.toggle("has-expanded", Boolean(expandedProjectId));

  // Wire toggle & close actions
  projectList.querySelectorAll("[data-toggle]").forEach((el) => {
    el.addEventListener("click", () => toggleProjectCard(el.dataset.toggle));
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleProjectCard(el.dataset.toggle);
      }
    });
  });

  projectList.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleProjectCard(btn.dataset.close, false);
    });
  });
}

function toggleProjectCard(id, forceOpen) {
  const nextId = typeof forceOpen === "boolean"
    ? (forceOpen ? id : null)
    : (expandedProjectId === id ? null : id);

  expandedProjectId = nextId;
  projectList.classList.toggle("has-expanded", Boolean(expandedProjectId));

  projectList.querySelectorAll(".work-card").forEach((card) => {
    const isTarget = card.dataset.id === expandedProjectId;
    const wasExpanded = card.classList.contains("is-expanded");

    card.classList.toggle("is-expanded", isTarget);

    const media = card.querySelector(".work-card-media");
    const dossier = card.querySelector(".work-card-dossier");
    const paper = card.querySelector(".work-card-paper-wrap");
    if (media) media.setAttribute("aria-expanded", String(isTarget));
    if (dossier) dossier.setAttribute("aria-hidden", String(!isTarget));
    if (paper) paper.setAttribute("aria-hidden", String(isTarget));

    if (isTarget || wasExpanded) {
      card.classList.remove("is-transforming");
      void card.offsetWidth;
      card.classList.add("is-transforming");
      setTimeout(() => card.classList.remove("is-transforming"), 650);
    }

    if (isTarget) {
      setTimeout(() => {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 140);
    }
  });
}

function applyLanguage(lang) {
  currentLang = lang === "nl" ? "nl" : "en";
  document.documentElement.lang = currentLang;
  document.title = t("page.title");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  if (langToggle) {
    langToggle.setAttribute(
      "aria-label",
      currentLang === "en" ? "Switch language to Dutch" : "Schakel taal naar Engels"
    );
    langToggle.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.classList.toggle("is-active", opt.dataset.lang === currentLang);
    });
  }

  renderProjects();

  try {
    localStorage.setItem("portfolio_lang", currentLang);
  } catch {
    // Ignore storage errors
  }
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "nl" : "en");
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    expandedProjectId = null;
    projectList.classList.remove("has-expanded");
    projectList.classList.toggle("is-filtered", filter !== "all");
    projectList.querySelectorAll(".work-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);
      card.classList.remove("is-expanded");
    });
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && expandedProjectId) {
    toggleProjectCard(expandedProjectId, false);
  }
  if (event.key === "Escape" && contactModal && contactModal.classList.contains("is-open")) {
    closeContactModal();
  }
  if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
    setMenuOpen(false);
  }
});

/* ==========================================================================
   Contact Popup Modal (Copy Email)
   ========================================================================== */

let lastContactFocus = null;

function openContactModal() {
  if (!contactModal) return;
  lastContactFocus = document.activeElement;
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  if (modalCopyEmailBtn) modalCopyEmailBtn.focus();
}

function closeContactModal() {
  if (!contactModal) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastContactFocus) lastContactFocus.focus();
}

if (openContactModalBtn) {
  openContactModalBtn.addEventListener("click", openContactModal);
}
if (contactModalClose) {
  contactModalClose.addEventListener("click", closeContactModal);
}
if (contactModal) {
  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) closeContactModal();
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
}

if (modalCopyEmailBtn) {
  let resetModalCopy = null;
  modalCopyEmailBtn.addEventListener("click", async () => {
    await copyText(modalCopyEmailBtn.dataset.email);
    modalCopyEmailBtn.textContent = t("cmodal.copied");
    clearTimeout(resetModalCopy);
    resetModalCopy = setTimeout(() => {
      modalCopyEmailBtn.textContent = t("cmodal.copy");
    }, 2200);
  });
}

/* ==========================================================================
   Sequential Hero Video Reel w/ Warm Off-White Flash Transitions
   - Clip 1 plays to its natural end, then flashes to Clip 2.
   - Clip 2 plays for 7.0 seconds, then flashes to Clip 3.
   - Clip 3 plays to its natural end, then flashes back to Clip 1.
   To adjust any clip's cut time later, edit `cutAt` (seconds, or null = full).
   ========================================================================== */

const REEL_CONFIG = [
  { el: document.getElementById("heroVideo1"), cutAt: null },
  { el: document.getElementById("heroVideo2"), cutAt: 7.0 },
  { el: document.getElementById("heroVideo3"), cutAt: null },
].filter((item) => Boolean(item.el));

const FLASH_SWAP_MS = 360;   // Swap videos right at the soft peak of the warm flash
const FLASH_TOTAL_MS = 1050; // Total warm flash duration (matches CSS keyframe)
const END_LEAD_SEC = 0.36;   // Start flash slightly before natural video end

let activeReelIndex = 0;
let isTransitioning = false;
let swapTimer = null;
let flashEndTimer = null;

function transitionToClip(nextIndex) {
  if (REEL_CONFIG.length < 2 || isTransitioning) return;
  const targetIndex = (nextIndex + REEL_CONFIG.length) % REEL_CONFIG.length;
  if (targetIndex === activeReelIndex) return;

  isTransitioning = true;
  const prevItem = REEL_CONFIG[activeReelIndex];
  const nextItem = REEL_CONFIG[targetIndex];

  try {
    nextItem.el.currentTime = 0;
  } catch {
    // Ignore if metadata isn't ready yet
  }

  // Trigger warm off-white / yellowish film flash
  if (heroFlash && !prefersReducedMotion) {
    heroFlash.classList.remove("is-flashing");
    void heroFlash.offsetWidth;
    heroFlash.classList.add("is-flashing");
  }

  const swapDelay = prefersReducedMotion ? 0 : FLASH_SWAP_MS;

  clearTimeout(swapTimer);
  clearTimeout(flashEndTimer);

  swapTimer = setTimeout(() => {
    prevItem.el.classList.remove("is-active");
    prevItem.el.pause();

    nextItem.el.classList.add("is-active");
    activeReelIndex = targetIndex;

    nextItem.el.play().catch(() => {});
  }, swapDelay);

  flashEndTimer = setTimeout(() => {
    if (heroFlash) heroFlash.classList.remove("is-flashing");
    isTransitioning = false;
  }, prefersReducedMotion ? 60 : FLASH_TOTAL_MS);
}

function initHeroReel() {
  if (!REEL_CONFIG.length) return;

  REEL_CONFIG.forEach((item, idx) => {
    item.el.classList.toggle("is-active", idx === 0);
    item.el.muted = true;
    item.el.playsInline = true;

    item.el.addEventListener("timeupdate", () => {
      if (idx !== activeReelIndex || isTransitioning) return;

      // Fixed cut timestamp (Clip 2 cuts cleanly at 7.0s)
      if (typeof item.cutAt === "number" && item.el.currentTime >= item.cutAt) {
        transitionToClip(idx + 1);
        return;
      }

      // Natural end cut: swell the flash right as the video finishes
      if (
        item.cutAt === null &&
        Number.isFinite(item.el.duration) &&
        item.el.duration > 1 &&
        item.el.duration - item.el.currentTime <= END_LEAD_SEC
      ) {
        transitionToClip(idx + 1);
      }
    });

    item.el.addEventListener("ended", () => {
      if (idx !== activeReelIndex || isTransitioning) return;
      transitionToClip(idx + 1);
    });
  });

  if (prefersReducedMotion) {
    REEL_CONFIG[0].el.pause();
  } else {
    REEL_CONFIG[0].el.play().catch(() => {});
  }
}

initHeroReel();

/* ==========================================================================
   Mobile Navigation Menu
   ========================================================================== */

function setMenuOpen(open) {
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!mobileMenu.classList.contains("is-open"));
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

/* ==========================================================================
   Scroll-Linked Header, Progress Bar & 3D Foreground-Over-Fixed-BG Depth
   ========================================================================== */

let ticking = false;
let pointerTargetX = 0;
let pointerTargetY = 0;
let pointerX = 0;
let pointerY = 0;
let rafActive = false;
const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

function applyDepthTransforms() {
  const scrollY = window.scrollY;
  const heroHeight = window.innerHeight || 1;
  const heroRatio = Math.min(1.4, scrollY / heroHeight);

  // Far plane: fixed background video gently counter-shifts with pointer for 3D depth
  if (!prefersReducedMotion && heroMedia) {
    const bgX = (-pointerX * 14).toFixed(1);
    const bgY = (-pointerY * 10).toFixed(1);
    heroMedia.style.transform = `translate3d(${bgX}px, ${bgY}px, 0) scale(1.06)`;
  }

  // Hero foreground stays razor-sharp (transform: none) at top; recedes only when scrolling
  if (!prefersReducedMotion && heroContent) {
    if (scrollY > 4) {
      const scrollLiftY = Math.round(scrollY * -0.18);
      const scrollScale = Math.max(0.92, 1 - heroRatio * 0.08).toFixed(3);
      const scrollFade = Math.max(0, 1 - heroRatio * 1.15).toFixed(3);
      heroContent.style.transform = `translate3d(0, ${scrollLiftY}px, 0) scale(${scrollScale})`;
      heroContent.style.opacity = String(scrollFade);
    } else {
      heroContent.style.transform = "";
      heroContent.style.opacity = "";
    }
  }

  // Crisp integer pixel parallax on hero layers (no blurry rotateX/Y on text!)
  if (!prefersReducedMotion && !isCoarsePointer) {
    const nearZero = Math.abs(pointerX) < 0.01 && Math.abs(pointerY) < 0.01;
    depthLayers.forEach((layer) => {
      if (!layer.classList.contains("is-visible")) return;
      if (nearZero) {
        layer.style.transform = "";
        return;
      }
      const strength = Number(layer.dataset.depth || 12);
      const lx = Math.round(pointerX * strength);
      const ly = Math.round(pointerY * (strength * 0.55));
      layer.style.transform = `translate(${lx}px, ${ly}px)`;
    });
  }
}

let isDraggingJoke = false;
let scrollShowTimer = null;

function updateJokeScrollbar(progress) {
  if (!jokeThumb || !jokeFill) return;
  const pct = (progress * 100).toFixed(2);
  jokeFill.style.height = `${pct}%`;
  jokeThumb.style.top = `${pct}%`;
  jokeThumb.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
}

function scrollToClientY(clientY) {
  if (!jokeTrack) return;
  const rect = jokeTrack.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
}

if (jokeTrack && jokeThumb && jokeScrollbar) {
  jokeTrack.addEventListener("pointerdown", (event) => {
    isDraggingJoke = true;
    jokeScrollbar.classList.add("is-dragging");
    jokeTrack.setPointerCapture(event.pointerId);
    scrollToClientY(event.clientY);
  });

  jokeTrack.addEventListener("pointermove", (event) => {
    if (!isDraggingJoke) return;
    scrollToClientY(event.clientY);
  });

  const endDrag = () => {
    if (!isDraggingJoke) return;
    isDraggingJoke = false;
    jokeScrollbar.classList.remove("is-dragging");
  };
  jokeTrack.addEventListener("pointerup", endDrag);
  jokeTrack.addEventListener("pointercancel", endDrag);

  jokeThumb.addEventListener("keydown", (event) => {
    const step = 180;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      window.scrollBy({ top: step, behavior: "smooth" });
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      window.scrollBy({ top: -step, behavior: "smooth" });
    }
  });
}

function handleScroll() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

  header.classList.toggle("is-scrolled", scrollY > 48);
  scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
  updateJokeScrollbar(progress);

  if (jokeScrollbar) {
    jokeScrollbar.classList.add("is-scrolling");
    clearTimeout(scrollShowTimer);
    scrollShowTimer = setTimeout(() => {
      jokeScrollbar.classList.remove("is-scrolling");
    }, 1050);
  }

  applyDepthTransforms();
  ticking = false;
}

function animatePointerDepth() {
  pointerX += (pointerTargetX - pointerX) * 0.08;
  pointerY += (pointerTargetY - pointerY) * 0.08;

  applyDepthTransforms();

  if (
    Math.abs(pointerTargetX - pointerX) > 0.002 ||
    Math.abs(pointerTargetY - pointerY) > 0.002
  ) {
    window.requestAnimationFrame(animatePointerDepth);
  } else {
    rafActive = false;
  }
}

if (!prefersReducedMotion && !isCoarsePointer) {
  window.addEventListener(
    "pointermove",
    (event) => {
      pointerTargetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!rafActive) {
        rafActive = true;
        window.requestAnimationFrame(animatePointerDepth);
      }
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    pointerTargetX = 0;
    pointerTargetY = 0;
    if (!rafActive) {
      rafActive = true;
      window.requestAnimationFrame(animatePointerDepth);
    }
  });
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  },
  { passive: true }
);

/* ==========================================================================
   Active Section Nav Indicator & Staggered Reveal Observer
   ========================================================================== */

const revealEls = document.querySelectorAll(".reveal");

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add("is-visible"), delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

const navLinks = document.querySelectorAll(".nav-links a");
const trackedSections = ["about", "work", "journey", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  trackedSections.forEach((section) => navObserver.observe(section));
}

/* ==========================================================================
   Copy Email Interaction
   ========================================================================== */

if (copyEmailBtn && copyBadge) {
  let resetTimer = null;
  copyEmailBtn.addEventListener("click", async () => {
    await copyText(copyEmailBtn.dataset.email);

    copyEmailBtn.classList.add("is-copied");
    copyBadge.textContent = t("contact.copied");
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyEmailBtn.classList.remove("is-copied");
      copyBadge.textContent = t("contact.copy");
    }, 2200);
  });
}

/* Subtle 3D tilt on photo plates (macOS smooth return) */
if (!prefersReducedMotion && !isCoarsePointer) {
  document.querySelectorAll("[data-tilt]").forEach((plate) => {
    plate.addEventListener("pointermove", (event) => {
      const rect = plate.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      plate.style.transform = `perspective(900px) rotateY(${(x * 4.5).toFixed(2)}deg) rotateX(${(-y * 4.5).toFixed(2)}deg) translate3d(0, -4px, 12px)`;
    });
    plate.addEventListener("pointerleave", () => {
      plate.style.transform = "";
    });
  });
}

/* Init */
applyLanguage(currentLang);
handleScroll();
