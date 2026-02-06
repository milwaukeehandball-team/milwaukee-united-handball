async function loadJSON(path){
  const res = await fetch(path, {cache:"no-store"});
  if(!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json();
}

function setActiveNav(){
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a").forEach(a=>{
    const href = a.getAttribute("href");
    if(href === here) a.classList.add("active");
  });
}

function fmtDate(iso){
  try{
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {weekday:"short", year:"numeric", month:"short", day:"numeric"});
  }catch(e){ return iso; }
}

function el(tag, attrs={}, html=""){
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{
    if(k==="class") n.className = v;
    else n.setAttribute(k, v);
  });
  n.innerHTML = html;
  return n;
}

async function hydrateGlobal(){
  setActiveNav();
  try{
    const cfg = await loadJSON("assets/site.json");
    document.querySelectorAll("[data-club-name]").forEach(n=> n.textContent = cfg.club_name);
    document.querySelectorAll("[data-tagline]").forEach(n=> n.textContent = cfg.tagline);
    document.querySelectorAll("[data-email]").forEach(n=> n.textContent = cfg.email);
    document.querySelectorAll("[data-email-href]").forEach(n=> n.setAttribute("href", "mailto:"+cfg.email));
    document.querySelectorAll("[data-facebook-href]").forEach(n=> n.setAttribute("href", cfg.facebook));
    document.querySelectorAll("[data-donate-paypal]").forEach(n=> n.setAttribute("href", cfg.donate_links.paypal));
    document.querySelectorAll("[data-donate-stripe]").forEach(n=> n.setAttribute("href", cfg.donate_links.stripe));
  }catch(e){
    // no-op
  }
}

async function renderPosts(){
  const mount = document.querySelector("[data-posts]");
  if(!mount) return;
  const data = await loadJSON("content/posts.json");
  const posts = (data.posts||[]).slice().sort((a,b)=> (b.date||"").localeCompare(a.date||""));
  mount.innerHTML = "";
  posts.forEach(p=>{
    const card = el("div", {class:"card"});
    card.appendChild(el("div", {class:"badge"}, `${fmtDate(p.date)} · ${p.category || "Update"}`));
    card.appendChild(el("h3", {}, p.title));
    if(p.summary) card.appendChild(el("p", {class:"muted"}, p.summary));
    if(p.body){
      card.appendChild(el("div", {class:"hr"}));
      card.appendChild(el("div", {}, p.body));
    }
    mount.appendChild(card);
  });
}

async function renderEvents(){
  const mount = document.querySelector("[data-events]");
  if(!mount) return;
  const data = await loadJSON("content/events.json");
  const events = (data.events||[]).slice().sort((a,b)=> (a.start||"").localeCompare(b.start||""));
  mount.innerHTML = "";
  events.forEach(ev=>{
    const card = el("div", {class:"card"});
    card.appendChild(el("div", {class:"badge"}, `${fmtDate(ev.start)}${ev.end?` – ${fmtDate(ev.end)}`:""} · ${ev.city || ""}`.trim()));
    card.appendChild(el("h3", {}, ev.title));
    if(ev.location) card.appendChild(el("p", {class:"muted"}, `<b>Location:</b> ${ev.location}`));
    if(ev.details) card.appendChild(el("p", {}, ev.details));
    if(ev.cta && ev.cta.href){
      card.appendChild(el("div", {class:"pills"}, `<a class="pill secondary" href="${ev.cta.href}" target="_blank" rel="noopener"><strong>${ev.cta.label||"Learn more"}</strong> ↗</a>`));
    }
    mount.appendChild(card);
  });
}

window.addEventListener("DOMContentLoaded", async ()=>{
  await hydrateGlobal();
  await Promise.allSettled([renderPosts(), renderEvents(), renderGallery()]);
});


async function renderGallery(){
  const mount = document.querySelector("[data-gallery]");
  if(!mount) return;
  const data = await loadJSON("content/gallery.json");
  const albums = (data.albums||[]).slice().sort((a,b)=> (b.date||"").localeCompare(a.date||""));
  mount.innerHTML = "";

  albums.forEach(alb=>{
    const wrap = el("div", {class:"card"});
    wrap.appendChild(el("div", {class:"badge"}, `${fmtDate(alb.date)} · ${alb.location || ""}`.trim()));
    wrap.appendChild(el("h3", {}, alb.title));
    if(alb.notes) wrap.appendChild(el("p", {class:"muted"}, alb.notes));

    const grid = el("div", {class:"grid"});
    (alb.photos||[]).forEach(ph=>{
      const cell = el("div", {class:"col-4"});
      const inner = el("div", {class:"card", style:"box-shadow:none; padding:12px"});
      inner.appendChild(el("img", {src:ph.src, alt:ph.alt || "", style:"width:100%; height:auto; border-radius:14px; border:1px solid rgba(255,255,255,.12)"}));
      if(ph.caption) inner.appendChild(el("div", {class:"muted", style:"margin-top:8px; font-size:.95rem"}, ph.caption));
      cell.appendChild(inner);
      grid.appendChild(cell);
    });

    wrap.appendChild(el("div", {class:"hr"}));
    wrap.appendChild(grid);
    mount.appendChild(wrap);
  });
}
