/* ============================================================
   S.G.A.S. & Associates – shared header & footer
   Edit firm details HERE once and every page updates.
   ============================================================ */
const FIRM = {
  name: "S.G.A.S. & Associates",
  tagline: "Chartered Accountants",
  firmNo: "1589",               // ICAN Firm Registration No.
  vatNo: "625295425",
  address: "Shanti Binayak Marg, Baneshwor, Kathmandu, Nepal",
  branch: "Kadam Chowk, Janakpurdham-2, Dhanusha, Madhesh Province, Nepal",
  phone: "+977 9861299001",     // also WhatsApp
  phoneLink: "+9779861299001",
  phone2: "+977 9800890163",
  phone2Link: "+9779800890163",
  email: "sgasandassociates@gmail.com",
  hours: "Sun – Fri, 10:00 AM – 5:00 PM",
  whatsapp: "https://wa.me/9779861299001"
};

const PAGES = [
  { href: "/", label: "Home" },
  { href: "about", label: "About" },
  { href: "services", label: "Services" },
  { href: "tools", label: "Tools", children: [
    { href: "https://ird.gov.np/pan-search/", label: "PAN Search", ext: true },
    { href: "https://ird.gov.np/tax-clearance/", label: "Tax Clearance Search", ext: true },
    { href: "https://ird.gov.np/category/taxrateincentives/", label: "Tax Rates & Exemptions", ext: true },
    { href: "tax-calculator", label: "Income Tax Calculator" }
  ] },
  { href: "projects", label: "Projects" },
  { href: "articles", label: "Articles" },
  { href: "faq", label: "FAQs" },
  { href: "contact", label: "Contact Us" }
];

(function () {
  const current = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const isActive = (href) => ((href.split("/").pop() || "index").replace(/\.html$/, "")) === current;

  const nameHtml = FIRM.name.replace("&", "<em>&amp;</em>");
  const header = `
  <div class="topbar">
    <div class="container topbar-inner">
      <div>
        <a href="tel:${FIRM.phoneLink}">📞 ${FIRM.phone}</a>
        <a href="tel:${FIRM.phone2Link}">${FIRM.phone2}</a>
        <a href="mailto:${FIRM.email}">✉️ ${FIRM.email}</a>
      </div>
      <span class="topbar-hours">🕘 ${FIRM.hours}</span>
    </div>
  </div>
  <header class="nav">
    <div class="container nav-inner">
      <a href="/" class="brand" aria-label="${FIRM.name} home">
        <img src="logo.png" alt="S.G.A.S. logo" width="684" height="250">
        <span class="brand-text"><strong>${nameHtml}</strong><small>${FIRM.tagline}</small><span>Firm No. <b>${FIRM.firmNo}</b></span></span>
      </a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <span></span><span></span><span></span>
      </button>
      <nav id="nav-links" class="nav-links" aria-label="Main menu">
        ${PAGES.map(p => {
          const active = isActive(p.href) || (p.children || []).some(c => isActive(c.href));
          const link = `<a href="${p.href}"${active ? ' class="active" aria-current="page"' : ""}>${p.label}</a>`;
          if (!p.children) return link;
          const items = p.children.map(c => `<a href="${c.href}"${c.ext ? ' target="_blank" rel="noopener"' : ""}>${c.label.replace("&", "&amp;")}${c.ext ? " ↗" : ""}</a>`).join("");
          return `<div class="nav-drop">${link}<div class="drop">${items}</div></div>`;
        }).join("")}
      </nav>
    </div>
    <div class="hrule" aria-hidden="true"><i></i><i></i><i></i></div>
  </header>`;

  const footer = `
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <a href="/" class="footer-logo"><img src="logo.png" alt="S.G.A.S. logo" width="684" height="250"></a>
        <h4>${FIRM.name}</h4>
        <p>${FIRM.tagline} · ICAN Firm No. ${FIRM.firmNo} · VAT No. ${FIRM.vatNo}</p>
        <p style="margin-top:10px">Audit, assurance, tax and advisory services to businesses, NGOs and INGOs across Nepal, with a focus on accuracy, integrity and practical advice.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>${PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Get in Touch</h4>
        <ul class="footer-contact">
          <li>📍 Head Office: ${FIRM.address}</li>
          <li>📍 Branch: ${FIRM.branch}</li>
          <li>📞 <a href="tel:${FIRM.phoneLink}">${FIRM.phone}</a> · <a href="tel:${FIRM.phone2Link}">${FIRM.phone2}</a></li>
          <li>✉️ <a href="mailto:${FIRM.email}">${FIRM.email}</a></li>
          <li>💬 <a href="${FIRM.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">© ${new Date().getFullYear()} ${FIRM.name}, ${FIRM.tagline}. All rights reserved.</div>
    </div>
  </footer>`;

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;

  // Fill any element that asks for firm details: <span data-firm="phone"></span>
  document.querySelectorAll("[data-firm]").forEach(el => {
    const key = el.getAttribute("data-firm");
    if (FIRM[key]) el.textContent = FIRM[key];
    if (key === "phone" && el.tagName === "A") el.href = "tel:" + FIRM.phoneLink;
    if (key === "phone2" && el.tagName === "A") el.href = "tel:" + FIRM.phone2Link;
    if (key === "email" && el.tagName === "A") el.href = "mailto:" + FIRM.email;
    if (key === "whatsapp" && el.tagName === "A") { el.href = FIRM.whatsapp; el.textContent = "Chat on WhatsApp (" + FIRM.phone + ")"; }
  });

  const btn = document.querySelector(".menu-btn");
  const links = document.getElementById("nav-links");
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(q => {
    q.addEventListener("click", () => {
      const item = q.parentElement;
      const open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open);
    });
  });
})();
