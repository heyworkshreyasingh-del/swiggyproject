const ASSET = 'assets/';
const projects = {
  finlit: {
    title:'FINLIT Ventures', category:'PRODUCT STRATEGY · UX PROTOTYPE', subtitle:'Invest with context. Decide with confidence.',
    summary:'An AI financial co-pilot concept that understands a retail investor’s goals and personal context before an important investment decision. The prototype explores how an investment experience can begin with goals, horizon and risk behaviour rather than market noise.',
    hero:'images/finlit-money-map.jpg', tags:['Product concept','Figma prototype','Fintech','Onboarding','RiskFit'],
    stats:[['6-step','context setup'],['Goal-led','Money Map'],['RiskFit','behaviour lens'],['Prototype','Figma Make']],
    context:'The challenge was to make investment decisions feel more contextual for retail investors. The concept positions FINLIT as a decision-support companion that first learns about a person’s financial situation, goals and comfort with uncertainty.',
    contribution:'Developed an app prototype and pitch deck for the FINLIT Ventures AI Product Challenge, with a focus on user experience, product positioning and simplifying investment decisions for retail investors.',
    decisions:['Start with a personal profile and financial context.','Capture goals, target amount, timeline and monthly capacity before presenting a plan.','Introduce a RiskFit assessment that explores how a person may respond to market uncertainty.','Bring the context together in a Money Map and a dashboard for ongoing decision support.'],
    evidence:'The supplied Figma Make prototype contains an onboarding journey, goal selection, financial readiness and RiskFit flows, plus dashboard and decision-support screens. This is a design prototype, not a live financial product or validated investment recommendation engine.',
    images:['images/finlit-welcome.jpg','images/finlit-money-map.jpg'],
    actions:[['Explore clickable Figma prototype','https://www.figma.com/make/mCwdS4MPBjBmkcwdDTb6KZ/Premium-Fintech-Prototype?t=WyByu27dhis7b4yu-1','primary'],['Request full resume','mailto:work.shreyasinghrathore@gmail.com?subject=Resume%20request','secondary']],
    note:'Concept prototype for a product challenge. Screens and simulated values are illustrative; no live financial data, real transactions or investment advice are provided.'
  },
  messgap: {
    title:'MESSGAP', category:'PRODUCT DISCOVERY · CLICKABLE MVP', subtitle:'The hostel meal safety net.',
    summary:'A hostel-aware rescue-meal mode for BHU students who miss a scheduled mess window. Rather than creating another food marketplace, MESSGAP adds a focused “missed meal” entry point to Swiggy Food’s existing restaurant and delivery network.',
    hero:'images/messgap-product-concept.jpg', tags:['Product discovery','186-student survey','Service design','Unit economics','Clickable MVP'],
    stats:[['186','students surveyed'],['89%','price matters'],['86%','trusted food info'],['78%','approved pickup point']],
    context:'BHU has fixed hostel mess windows, but student days are not fixed. The opportunity is not another generic restaurant list: it is a dependable backup meal that fits the student’s hostel, budget, availability and hand-off constraints.',
    contribution:'Developed the campus problem framing, primary research synthesis, product concept, feature flow, pilot model and a clickable HTML prototype as part of the Food for Thought Challenge. The survey ran in November–December 2026.',
    decisions:['Hostel profile: choose hostel, meal period, food preference and an approved delivery or pickup point.','Missed-meal trigger: one tap to say “I missed lunch / dinner”; no passive location tracking or automatic orders.','Rescue Plate shelf: show 3–5 curated partner meal bundles with transparent price bands of ₹79 / ₹99 / ₹129.','Trusted fulfilment: show open and serviceable outlets, preparation ETA, verified food tags and permitted collection.'],
    evidence:'The primary survey included 186 students. The submission reports that affordability (89%), trusted food / diet information (86%) and an approved pickup point (78%) were important in a backup meal. The concept also models a ₹101 average basket, 18% restaurant commission and ₹8.68 contribution before fixed campus costs per completed order.',
    images:['images/messgap-research.jpg','images/messgap-product-concept.jpg','images/messgap-unit-economics.jpg','images/messgap-pilot.jpg'],
    actions:[['Open live clickable MVP','https://heyworkshreyasingh-del.github.io/swiggyproject/','primary'],['View challenge submission','assets/docs/MessGap_Food_for_Thought_Submission.pdf','secondary']],
    note:'The live prototype is an interactive concept demo, not a live Swiggy integration. No real order or payment is placed; outlet names, menu items, prices and serviceability are illustrative. The ₹8.68/order unit economics are a model, while the 500-student / 3-cluster pilot and ≥25% repeat / ≥90% ETA targets are proposed validation goals, not achieved outcomes.'
  },
  solo: {
    title:'Solo for Soil', category:'FIELD RESEARCH · POLICY DESIGN', subtitle:'A waste system designed around the people inside it.',
    summary:'A community-centric waste segregation policy framework for Varanasi slum clusters. The work reframes segregation failure as a broken system across household behaviour, collection infrastructure, transport operations and informal waste-picker governance.',
    hero:'images/solo-field-research.jpg', tags:['Runner-up · Technex IIT BHU','Field research','Stakeholder interviews','Policy design','Pilot economics'],
    stats:[['14','households'],['5','waste collectors'],['3','informal waste pickers'],['78%','willing if collection is separate']],
    context:'The submitted framework identifies a gap between household willingness and the system that follows. When segregated waste is mixed during collection and transport, households lose the reason to keep separating it.',
    contribution:'Worked on field research and stakeholder interviews and developed a community-centric waste segregation policy with an emphasis on implementation feasibility. The project received Runner-Up recognition at Technex, IIT BHU.',
    decisions:['Community Waste Credit System: QR-linked household cards and ₹20–₹50 monthly credits for consistent segregation, redeemable through practical household benefits.','Micro material recovery centres: small sorting hubs proposed at roughly 1 km intervals, operated by registered waste-picker groups.','Dual-stream collection: two-compartment vehicles and separate wet / dry collection schedules.','Waste-picker formalisation: ID cards, safety gear and fixed recycling contracts to recognise existing informal work.'],
    evidence:'The field assessment covered 14 households, 5 waste collectors and 3 informal waste pickers. The deck reports that 78% of households said they would segregate if separate collection were ensured. In a separate household behaviour subset (n=12), 25% reported currently segregating waste.',
    images:['images/solo-field-research.jpg','images/solo-policy-model.jpg','images/solo-impact-roadmap.jpg'],
    actions:[['View full project submission','assets/docs/Solo_for_Soil_Submission.pdf','primary']],
    note:'The proposed 1,000-household pilot, ₹3–4 lakh cost and outcomes such as 12% → 45% segregation, 30–40% drain-waste reduction and ₹200 → ₹500/day waste-picker income are projected targets in the submission, not measured post-implementation results.'
  },
  habitgold: {
    title:'HabitGold', category:'GROWTH SYSTEM · CONTENT STRATEGY · AI WORKFLOW', subtitle:'From viewer motivation to a saving-habit brand.',
    summary:'A content-growth system for a digital-gold platform, designed around five audience motivations and a four-module AI-assisted content workflow. It connects research, scripting, production and performance learning through one shared Asset Record.',
    hero:'images/habitgold-pillars.jpg', tags:['5 content pillars','4 AI workflow modules','Organic acquisition','Creator strategy','Measurement design'],
    stats:[['5','content pillars'],['4','AI modules'],['≥10%','viral-hit target'],['25–40%','organic signup target']],
    context:'The assignment was to make gold saving feel like a habit, not a product pitch. The strategy uses culture and heritage, household goals, everyday finance, women’s financial agency and family-led edutainment to build relevance across audience segments.',
    contribution:'Structured the content pillars, audience motivations, recurring series, creator directions, sample scripts and a proposed operating system for AI-assisted ideation, scripting, production QA and distribution diagnostics.',
    decisions:['Pillar architecture: five content lanes, each tied to a defined audience motivation and a behaviour outcome.','Intelligence & Virality Engine: analyse public creator signals and consented owned analytics to rank opportunities.','Sentiment & Scripting Studio: turn approved ideas into repeatable story structures and scripts.','Production & Retry Lab: generate and quality-check individual shots, retrying only weak sections.','Distribution & Diagnostics: compare retention and engagement, replicate winners and feed learnings back into the system.'],
    evidence:'The deck defines a shared Asset Record linking idea, evidence, script versions, claims, shots and retries, approvals, publish link, metrics and learnings. It also proposes human approval gates for creative, production, growth and product/legal teams.',
    images:['images/habitgold-pillars.jpg','images/habitgold-ai-workflow.jpg'],
    actions:[['View content-factory deck','assets/docs/HabitGold_Content_Factory.pdf','primary']],
    note:'The ≥10% Reels-over-100K hit rate and 25–40% organic new-user share are assignment targets, not reported performance. Dashboard values in the deck are explicitly labelled illustrative mock data, and all funnel rates / volumes are planning assumptions rather than results or forecasts.'
  },
  uber: {
    title:'Uber India: Mobility Assurance Engine', category:'PRODUCT STRATEGY · MOBILITY · BUSINESS MODEL', subtitle:'From ride availability to outcome reliability.',
    summary:'An independent case-competition proposal exploring how Uber India could reduce trust volatility across the ride journey through a Mobility Assurance Engine: more predictable ETAs and fares, stronger driver matching, safer late-night journeys and new subscription-led economics.',
    hero:'images/uber-assurance-cover.svg', tags:['Special Mention','Problem framing','Segmentation','Personalisation','Subscription model','Go-to-market'],
    stats:[['Special','Mention'],['4','urban segments'],['3','commercial levers'],['5-year','roadmap']],
    context:'The case frames Uber’s constraint as trust volatility rather than a lack of demand. The deck identifies recurring uncertainty before and after booking: driver cancellations, surge-price changes, unclear allocation and late-night safety hesitation. It proposes solving for confidence in the outcome, not simply adding ride availability.',
    contribution:'Developed a product and business strategy proposal for the Uber India “Next Billion Miles” case competition. The proposal connects target-segment needs, journey friction, a reliability-led value proposition, personalisation signals, monetisation options and a phased rollout. The project received Special Mention.',
    decisions:[
      'Reframe the value proposition from “on-demand ride marketplace” to “guaranteed, reliable urban mobility”.',
      'Define four priority segments: corporate professionals, women travelling after 7 PM, tourists, and college / school students.',
      'Introduce a Mobility Assurance Engine concept: stable ETA, fare protection, automatic rematch after cancellation, reliable-driver filtering and late-night safety filters.',
      'Use rider-level, zone-level and driver-level signals to personalise reliability: cancellation exposure, surge sensitivity, abandonment patterns, local cancellation rates, time volatility, driver acceptance, cancellation history and rating consistency.',
      'Map the end-to-end rider journey and identify conversion leakages at fare view, booking confirmation, driver allocation and late-night booking.',
      'Connect the customer promise to three commercial routes: Uber Assure+ rider subscription, corporate commute bundles and a driver flat-fee model.',
      'Sequence the proposal through a five-year roadmap: Tier-1 city pilot, Guaranteed Commute Pass, metro integration, corporate contracts and national scale.'
    ],
    evidence:'The 10-page proposal includes an executive summary, target-segment and market-gap analysis, qualitative user-voice signals, an evolved value proposition, journey and stakeholder economics, personalisation variables, guarantee economics, a five-year roadmap and B2C / B2B / driver go-to-market routes.',
    images:['images/uber-assurance-cover.svg','images/uber-assurance-roadmap.svg'],
    actions:[],
    galleryTitle:'Uber India case deck · selected artefacts',
    deckSlides:[
      {title:'From aggregator to guarantor of mobility',kicker:'CASE THESIS',points:['Reframe the product promise from ride availability to a dependable mobility outcome.','Build confidence through clearer ETA, fare protection, reliable matching and late-night safety.','The proposal received Special Mention in the Next Billion Miles case competition.']},
      {title:'Executive summary',kicker:'THE OPPORTUNITY',points:['The case frames trust volatility, rather than demand alone, as a key product constraint.','Recurring frictions include driver cancellations, surge-price uncertainty, unclear allocation and late-night safety hesitation.','The proposed Mobility Assurance Engine connects reliability, personalisation and new commercial models.']},
      {title:'Target segments & shared mobility gaps',kicker:'USER SEGMENTATION',points:['Corporate professionals: predictable commutes and time certainty.','Women travelling after 7 PM: visible accountability and proactive safety confidence.','Tourists: transparent fares and less navigation friction.','Students: budget predictability and dependable journeys.']},
      {title:'User voice & market signals',kicker:'QUALITATIVE SIGNALS',points:['The source deck highlights cancellations after booking, sudden fare changes and uncertain driver allocation.','The insight is that users need certainty, control and consistent safety—not simply more ride options.','These are qualitative signals shown in the proposal; the source does not specify sample size or collection method.']},
      {title:'Evolved value proposition',kicker:'PRODUCT PROMISE',points:['From an on-demand ride marketplace to more dependable urban mobility.','Stable ETA expectations and fare protection within a defined band.','Automatic rematch after a driver cancellation.','Late-night safety filters and a “Guaranteed Ride Available” indicator.']},
      {title:'End-to-end journey, drop-off & economics',kicker:'JOURNEY ANALYSIS',points:['Map the rider flow from app open and fare view through booking, driver allocation, ride execution and payment.','Identify leakage at fare shock, booking hesitation, post-match cancellation, allocation friction and safety hesitation.','Connect rider confidence, completed trips, driver utilisation and platform economics.']},
      {title:'Personalisation & trust engine',kicker:'SIGNALS → DECISIONS',points:['Rider signals: cancellation exposure, surge sensitivity, booking abandonment and late-night patterns.','Zone signals: local cancellation rate, time-of-day volatility and metro proximity.','Driver signals: acceptance and cancellation history, rating consistency and night-safety compliance.','Outputs: surge-protected booking, high-reliability matching and late-night safety matching.']},
      {title:'Guarantee economics: how it pays for itself',kicker:'BUSINESS MODEL',points:['Proposed routes include Uber Assure+ rider subscription, corporate commute bundles and a driver flat-fee model.','The case estimates +8–12% booking uplift and +10–15% completion uplift as directional projections.','These are hypotheses from the concept deck, not measured or validated outcomes.']},
      {title:'High-level product roadmap',kicker:'FIVE-YEAR SEQUENCING',points:['Year 1: Tier-1 city pilot, focusing on airport and late-night segments.','Year 2: Guaranteed Commute Pass. Year 3: metro first/last-mile integration.','Year 4: corporate mobility contracts. Year 5: national scale.','Timing and feasibility require validation.']},
      {title:'Go-to-market strategy & strategic outcome',kicker:'ADOPTION & SCALE',points:['B2C: introduce a rider subscription around predictable fares, priority allocation and late-night confidence.','B2B: fixed commute packages, employee ride availability and centralised billing.','Driver-side: explore a predictable flat-fee platform model.','Strategic shift: build retention and recurring value around a more reliable journey.']}
    ],
    note:'Independent case-competition concept; not commissioned by, affiliated with, implemented by or endorsed by Uber. The deck proposes +8–12% booking uplift and +10–15% completion uplift as directional estimates, not measured outcomes. No production launch, user validation, experiment results or operating metrics are claimed. Qualitative user signals are shown in the source deck, but their sample size and sourcing are not specified.'
  },
  monitize: {
    title:'Monitize Website Audit', category:'UX · CONTENT · SEO · CONVERSION', subtitle:'Make the value clear before asking for a click.',
    summary:'A homepage and About-page review of a financial education platform, prepared from a content, UX and SEO perspective. The central opportunity was to help first-time visitors understand what the platform offers within the first few seconds.',
    hero:null, tags:['Website audit','UX writing','Information clarity','SEO','Conversion opportunities'],
    stats:[['2','pages reviewed'],['3','roadmap horizons'],['CTA','clarity'],['SEO','content structure']],
    context:'The audit found that Monitize had a strong visual identity and education-first positioning, but some messaging and tool names were abstract for visitors unfamiliar with the brand. The recommendations focus on clarity and benefit-led communication rather than a full redesign.',
    contribution:'Reviewed the homepage and About page, identified friction in the hero message, calls to action, feature descriptions and user journey, and developed a prioritised recommendation set.',
    decisions:['Reframe the hero around a concrete user outcome and clarify what people can learn.','Use direct, action-oriented CTAs and explain the benefit and estimated completion time of the Financial Clarity Test.','Translate feature-led names into benefit-led descriptions for tools and AI utilities.','Add benefit-led journey descriptions, clearer trust signals and mobile-friendly information hierarchy.','Build an SEO plan around dedicated topic pages, educational resources and internal links.'],
    evidence:'The report includes an immediate (0–30 day), medium-term (30–60 day) and long-term (60+ day) action plan. It is a recommendation document; no post-implementation conversion or SEO uplift was supplied.',
    images:[], actions:[['View website audit report','assets/docs/Monitize_Website_Audit.pdf','primary']],
    note:'This is an audit and recommendation deliverable. The report’s “example metrics” are not used as verified platform statistics, and no implementation or performance uplift is claimed.'
  }
};

const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('modalClose');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
function esc(str){return String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderProject(id){
  const p=projects[id]; if(!p) return;
  const hero=p.hero?`<img src="${ASSET+p.hero}" alt="${esc(p.title)} project visual" data-zoom="${ASSET+p.hero}" />`:`<div class="modal-placeholder ${id}"><span>${id==='uber'?'UBER INDIA':'MONITIZE'}</span><b>${id==='uber'?'MOBILITY ASSURANCE':'WEBSITE EXPERIENCE'}</b></div>`;
  const stats=p.stats.map(([v,l])=>`<div class="modal-stat"><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join('');
  const tags=p.tags.map(t=>`<span>${esc(t)}</span>`).join('');
  const actions=p.actions?.length?`<div class="modal-actions">${p.actions.map(([label,url,kind])=>`<a class="${kind==='secondary'?'secondary':''}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join('')}</div>`:'';
  const decisions=p.decisions.map(x=>`<li>${esc(x)}</li>`).join('');
  const gallery=p.images?.length?`<div class="modal-gallery"><h3>${esc(p.galleryTitle||'Selected artefacts')}</h3><p class="gallery-intro">Tap any visual to enlarge it.</p><div class="gallery-grid">${p.images.map((src,i)=>`<img src="${ASSET+src}" alt="${esc(p.title)} artefact ${i+1}" data-zoom="${ASSET+src}" loading="lazy" />`).join('')}</div></div>`:'';
const deck=p.deckSlides?.length?`<section class="modal-deck"><div class="deck-heading"><span class="micro-label">PROJECT DECK · ${p.deckSlides.length} SLIDES</span><h3>Uber India — the case, slide by slide</h3><p>The complete case narrative is included here in the same project view. Expand any slide to read its key points.</p></div><div class="deck-grid">${p.deckSlides.map((slide,i)=>`<details class="deck-slide" ${i===0?'open':''}><summary><span class="deck-number">${String(i+1).padStart(2,'0')} / 10</span><span class="deck-kicker">${esc(slide.kicker)}</span><span class="deck-plus">+</span></summary><h4>${esc(slide.title)}</h4><ul>${slide.points.map(point=>`<li>${esc(point)}</li>`).join('')}</ul></details>`).join('')}</div></section>`:'';
  modalContent.innerHTML=`<div class="modal-hero"><div><span class="micro-label">${esc(p.category)}</span><h2 id="modalTitle">${esc(p.title)}</h2><p><strong>${esc(p.subtitle)}</strong><br>${esc(p.summary)}</p><div class="modal-tags">${tags}</div>${actions}</div><div class="modal-visual">${hero}</div></div><div class="modal-body"><div class="modal-stats">${stats}</div><div class="modal-grid"><section class="modal-section"><h3>The context</h3><p>${esc(p.context)}</p></section><section class="modal-section"><h3>My contribution</h3><p>${esc(p.contribution)}</p></section><section class="modal-section"><h3>Product / strategy decisions</h3><ul>${decisions}</ul></section><section class="modal-section"><h3>Evidence & outputs</h3><p>${esc(p.evidence)}</p></section></div>${gallery}${deck}<div class="modal-note"><strong>Scope & evidence note:</strong> ${esc(p.note)}</div></div>`;
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll');closeBtn.focus();
}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll');if(location.hash.startsWith('#project/')) history.replaceState(null,'',location.pathname+location.search+'#work');}
function openHash(){if(location.hash.startsWith('#project/')) renderProject(location.hash.split('/')[1]);}
document.querySelectorAll('[data-project]').forEach(card=>card.addEventListener('click',e=>{e.preventDefault();const id=card.dataset.project;location.hash=`project/${id}`;}));
window.addEventListener('hashchange',openHash);if(location.hash.startsWith('#project/'))openHash();
closeBtn.addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeLightbox();}});
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');}
function openLightbox(src){lightboxImage.src=src;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}
modalContent.addEventListener('click',e=>{const img=e.target.closest('[data-zoom]');if(img)openLightbox(img.dataset.zoom);});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.getElementById('lightboxClose').addEventListener('click',closeLightbox);

// Project filters
const filterButtons=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.project-card')];
filterButtons.forEach(btn=>btn.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const key=btn.dataset.filter;cards.forEach(card=>{const cats=card.dataset.categories.split(' ');card.classList.toggle('hidden-card',key!=='all'&&!cats.includes(key));});}));
// Mobile menu
const menuToggle=document.getElementById('menuToggle'),mobileNav=document.getElementById('mobileNav');
menuToggle.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
// Reveal on scroll
const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
