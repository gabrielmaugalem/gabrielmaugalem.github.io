const I = d => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const CATS = [
  {id:"bdd", nom:"Bases de données", c:"#5b8cff", icone:I('<ellipse cx="24" cy="11" rx="16" ry="6"/><path d="M8 11v26c0 3.300 7 6 16 6s16-2.700 16-6V11M8 24c0 3.300 7 6 16 6s16-2.700 16-6"/>')},
  {id:"web", nom:"Sites web", c:"#ff8a70", icone:I('<rect x="4" y="8" width="40" height="32" rx="4"/><path d="M4 17h40M10 12.500h.1M16 12.500h.1M12 25h12M12 32h20"/>')},
  {id:"prog", nom:"Programmation", c:"#3fd6b0", icone:I('<path d="M15 13L4 24l11 11M33 13l11 11-11 11M28 8l-8 32"/>')},
  {id:"reseau", nom:"Réseau et cybersécurité", court:"Réseau", c:"#c3a1ff", icone:I('<path d="M24 4l17 6v12c0 11-7 18-17 22C14 40 7 33 7 22V10zM16 23l6 6 11-12"/>')}
];
const MOI = {id:"moi", nom:"À propos de moi", c:"#ffd866", icone:I('<circle cx="24" cy="16" r="9"/><path d="M6 43c2-10 9-14 18-14s16 4 18 14"/>')};
const photo = `<img class="photo" src="photo.jpg" width="144" height="144" alt="Photo de Gabriel Maugalem">`;
const esc = s => String(s).replace(/[&<>"']/g, x => `&#${x.charCodeAt(0)};`);
const du = id => PROJETS.filter(p => p.categorie === id);
const nb = n => n ? `${n} projet${n > 1 ? "s" : ""}` : "Bientôt";

const recherche = `<section><h2 class="anime">Ce que je recherche</h2><div class="deux">
<div class="anime"><h3>Un stage</h3><p>De deux à trois mois, à partir du 7 juin 2027.</p></div>
<div class="anime" style="--d:1"><h3>Une alternance</h3><p>Pour l'année prochaine, après mon Bachelor 1.</p></div></div></section>`;

function contact(){
  const liens = Object.entries(CONTACTS).filter(x => x[1]).map(([n,u],i) => {
    if(/^[^/:]+@/.test(u)) u = "mailto:" + u;
    return `<a class="btn ${i ? "second" : ""}" href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`;
  }).join("");
  return `<section id="contact"><h2 class="anime">Me contacter</h2><div class="actions anime">${liens}</div></section>`;
}
function accueil(){
  return `<section class="hero"><div>${photo}<h1>Gabriel Maugalem</h1>
<p>Étudiant en première année à SUPINFO Paris. Je cherche un stage de deux à trois mois dès le 7 juin 2027, puis une alternance pour l'année prochaine.</p>
<div class="actions"><a class="btn" href="#categories" data-vers="categories">Voir mes projets</a><a class="btn second" href="#moi">En savoir plus sur moi</a></div></div>
<div class="cine" aria-hidden="true"><div class="faisceau"></div><div class="ecran">${CATS.map((c,i) => `<div class="plan" style="--c:${c.c};--i:${i}">${c.icone}${c.court||c.nom}</div>`).join("")}</div></div></section>
<section id="categories"><h2 class="anime">Explorer</h2><div class="grille">${[...CATS,MOI].map((c,i) => `<a class="tuile" href="#${c.id}" style="--c:${c.c}">${c.icone}<h3>${c.nom}</h3><span>${c === MOI ? "Mon parcours" : nb(du(c.id).length)}</span></a>`).join("")}</div></section>
<section><h2 class="anime">Mes compétences</h2><div class="lignes">${COMPETENCES.map((s,i) => `<div class="anime" style="--d:${i}"><h3>${esc(s.nom)}</h3><p>${esc(s.detail)}</p></div>`).join("")}</div></section>
${recherche}${contact()}`;
}
function moi(){
  return `<section class="titre" style="--c:${MOI.c}">${photo}<h1>${MOI.nom}</h1></section>
<section class="texte"><p>Je m'appelle Gabriel Maugalem. Je suis en Bachelor 1 (2026/2027) à SUPINFO, école d'experts en informatique, sur le campus de Paris.</p>
<p>Je fais aussi partie de la team ambassadeurs de SUPINFO : j'accueille les visiteurs lors des journées portes ouvertes et je représente l'école sur les salons.</p>
<p>En dehors des cours, j'aime le sport, les jeux vidéo et le cinéma.</p></section>${recherche}${contact()}`;
}
function categorie(c){
  const l = du(c.id);
  return `<section class="titre" style="--c:${c.c}">${c.icone}<h1>${c.nom}</h1></section><section style="--c:${c.c}">${l.length
  ? l.map(p => `<article class="projet"><h2 style="margin:0">${esc(p.titre)}</h2>${p.date ? `<p class="date">Créé en ${esc(p.date.charAt(0).toLowerCase()+p.date.slice(1))}</p>` : ""}<p>${esc(p.description)}</p><ul class="technos">${p.technos.map(t => `<li>${esc(t)}</li>`).join("")}</ul>${p.lien || p.site ? `<div class="actions" style="margin-top:1.5rem">${p.site ? `<a class="btn" href="${esc(p.site)}" target="_blank" rel="noopener">Voir le site</a>` : ""}${p.lien ? `<a class="btn ${p.site ? "second" : ""}" href="${esc(p.lien)}" target="_blank" rel="noopener">Voir le dépôt GitHub</a>` : ""}</div>` : ""}</article>`).join("")
  : `<div class="vide"><h3>Mes premiers projets arrivent bientôt</h3><p>En attendant, les autres catégories sont sur la page d'accueil.</p><a class="btn" href="#">Retour à l'accueil</a></div>`}</section>`;
}
const app = document.getElementById("app");
const vue = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("vu"); vue.unobserve(e.target); } }), {threshold:.15});
function dessine(premier){
  const id = location.hash.slice(1), c = CATS.find(x => x.id === id);
  app.innerHTML = c ? categorie(c) : id === "moi" ? moi() : accueil();
  document.title = (c ? c.nom + ", " : id === "moi" ? "À propos, " : "") + "Gabriel Maugalem";
  const actif = c || id === "moi" ? id : "";
  document.getElementById("menu").innerHTML = [{id:"",nom:"Accueil"},...CATS,{id:"moi",nom:"À propos"}].map(x => `<a href="#${x.id}" ${x.id === actif ? 'aria-current="page"' : ""}>${x.court || x.nom}</a>`).join("");
  app.querySelectorAll(".anime").forEach(e => vue.observe(e));
  if(!premier){ scrollTo(0,0); app.focus({preventScroll:true}); }
}
addEventListener("hashchange", () => document.startViewTransition ? document.startViewTransition(() => dessine()) : dessine());
document.addEventListener("click", e => {
  const a = e.target.closest("[data-vers]");
  if(a){ e.preventDefault(); document.getElementById(a.dataset.vers).scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"}); }
});
dessine(true);
