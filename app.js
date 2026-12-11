const SITE = { name: "SecureEdge", email: "secureedge67@gmail.com" };
const PAGES = [
  ["index.html", "Home"],
  ["services.html", "Services"],
  ["process.html", "Process"],
  ["about.html", "About"],
  ["contact.html", "Contact"]
];

const current = location.pathname.split("/").pop() || "index.html";
const navLinks = PAGES.map(([href, label]) =>
  `<li><a href="${href}" class="${href === current ? "active" : ""}">${label}</a></li>`).join("");

document.body.insertAdjacentHTML("afterbegin", `
<header><div class="wrap"><nav>
  <a href="index.html" class="logo">Secure<span>Edge</span></a>
  <ul class="links" id="links">${navLinks}</ul>
  <a href="contact.html" class="btn">Request a Quote</a>
  <button class="menu-btn" id="menu" aria-label="Menu">&#9776;</button>
</nav></div></header>`);

document.body.insertAdjacentHTML("beforeend", `
<footer><div class="wrap">
  <div class="fgrid">
    <div><a href="index.html" class="logo">Secure<span>Edge</span></a>
      <p style="color:var(--muted);margin-top:10px;max-width:340px">Independent penetration testing and security consulting that helps organizations find and fix weaknesses before attackers do.</p></div>
    <div><h4>Company</h4><ul>
      <li><a href="about.html">About Us</a></li>
      <li><a href="process.html">Our Process</a></li>
      <li><a href="contact.html">Contact</a></li></ul></div>
    <div><h4>Services</h4><ul>
      <li><a href="services.html">Web Application Testing</a></li>
      <li><a href="services.html">Mobile Application Testing</a></li>
      <li><a href="services.html">Network &amp; Cloud Security</a></li></ul></div>
  </div>
  <div class="copy">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved. &nbsp;|&nbsp; ${SITE.email}</div>
</div></footer>

<button id="chat-btn" aria-label="Open chat">&#128172;</button>
<div id="chat">
  <div class="ch">${SITE.name} Assistant</div>
  <div id="msgs"></div>
  <div class="chips" id="chips"></div>
  <div class="ci"><input id="in" placeholder="Type your question..."><button id="send">&#10148;</button></div>
</div>`);

document.getElementById("menu").onclick = () => document.getElementById("links").classList.toggle("open");

/* ---------- Chatbot knowledge base (edit as needed) ---------- */
const KB = [
  { k: ["service", "offer", "what do you do", "provide"], a: "We offer:\n- Web Application Penetration Testing\n- Mobile Application Testing\n- Network Penetration Testing\n- Cloud Security Review\n- Social Engineering Assessments\n- Security Consulting\n\nVisit the Services page for details." },
  { k: ["price", "pricing", "cost", "quote", "fee", "rate", "charge"], a: "Pricing depends on the scope, number of targets and depth of testing. Please submit a request on our Contact page and we will send a tailored quote." },
  { k: ["web", "website", "owasp", "api"], a: "Our web application testing covers the OWASP Top 10, authentication and authorization flaws, business logic issues and API security." },
  { k: ["mobile", "android", "ios"], a: "Mobile assessments include static analysis, runtime testing, insecure data storage checks and network traffic review for Android and iOS apps." },
  { k: ["network", "infrastructure", "firewall", "server"], a: "Network testing covers internal and external infrastructure, exposed services, misconfigurations and weak credentials." },
  { k: ["cloud", "aws", "azure", "gcp"], a: "Our cloud security review examines identity and access management, storage exposure, network rules and configuration weaknesses on AWS, Azure and GCP." },
  { k: ["phishing", "social", "awareness"], a: "We run controlled phishing simulations and awareness assessments to measure and improve your human security posture." },
  { k: ["process", "method", "approach", "steps", "how does"], a: "Our process has four stages: Scoping, Testing, Reporting and Retesting. See the Process page for details." },
  { k: ["time", "duration", "how long", "timeline", "days", "weeks"], a: "Most engagements take one to three weeks, depending on scope and complexity." },
  { k: ["report", "deliverable"], a: "Each report includes an executive summary, findings ranked by severity, proof of concept evidence and clear remediation guidance." },
  { k: ["confidential", "nda", "privacy", "safe", "trust"], a: "All engagements are covered by a signed NDA. Testing begins only after written authorization, and your data is handled with strict confidentiality." },
  { k: ["contact", "email", "reach", "call", "speak", "demo", "consultation"], a: `You can reach us through the Contact page or at ${SITE.email}. We typically respond within one business day.` },
  { k: ["hello", "hi", "hey", "good morning", "good evening", "salam", "assalam"], a: "Hello! How can I help you today?" },
  { k: ["thank"], a: "You're welcome. Is there anything else I can help you with?" }
];
const FALLBACK = "I'm not sure I have an answer for that. Please contact our team through the Contact page and we will get back to you promptly.";

const box = document.getElementById("chat"), msgs = document.getElementById("msgs"),
      inp = document.getElementById("in"), chips = document.getElementById("chips");

function add(text, who) {
  const d = document.createElement("div");
  d.className = "m " + who; d.textContent = text;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
}
function reply(q) {
  const s = q.toLowerCase();
  let best = null, top = 0;
  KB.forEach(item => {
    const sc = item.k.filter(w => s.includes(w)).length;
    if (sc > top) { top = sc; best = item; }
  });
  return best ? best.a : FALLBACK;
}
function ask(q) {
  if (!q.trim()) return;
  add(q, "user"); inp.value = "";
  setTimeout(() => add(reply(q), "bot"), 400);
}
["Services", "Pricing", "Process", "Contact"].forEach(c => {
  const b = document.createElement("button"); b.textContent = c;
  b.onclick = () => ask(c); chips.appendChild(b);
});
document.getElementById("chat-btn").onclick = () => {
  box.classList.toggle("open");
  if (box.classList.contains("open") && !msgs.children.length)
    add(`Welcome to ${SITE.name}. I can answer questions about our services, process, pricing and how to get in touch.`, "bot");
};
document.getElementById("send").onclick = () => ask(inp.value);
inp.addEventListener("keydown", e => { if (e.key === "Enter") ask(inp.value); });

/* ---------- Contact form (opens the visitor's email client) ---------- */
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value;
    const body = encodeURIComponent(`Name: ${v("n")}\nCompany: ${v("c")}\nEmail: ${v("e")}\nService: ${v("s")}\n\n${v("t")}`);
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Penetration Testing Inquiry")}&body=${body}`;
  });
}