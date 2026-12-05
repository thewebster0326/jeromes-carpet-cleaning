// Builds every page of the site from shared partials.
// Run: node src/build.cjs   (writes HTML into the repo root)
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://thewebster0326.github.io/jeromes-carpet-cleaning/';
const VERSION = '3';
const PHONE = '081 312 8926';
const TEL = '+27813128926';
const WA = 'https://wa.me/27813128926';
const NAME = "Jerome's Carpet Cleaning";
const sprite = fs.readFileSync(path.join(__dirname, 'sprite.html'), 'utf8')
  .replace('  </svg>', '    <symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>\n  </svg>');

const wa = (msg) => `${WA}?text=${encodeURIComponent(msg)}`;
const esc = (s) => s.replace(/&(?!amp;|#)/g, '&amp;');

/* ---------- Data ---------- */
const services = [
  {
    slug: 'carpet-cleaning', icon: 'i-carpet', title: 'Carpet Cleaning', short: 'Carpet cleaning',
    photo: 'carpet-clean-stripe', photoAlt: 'Clean stripe on a dirty carpet after extraction cleaning',
    metaTitle: 'Carpet Cleaning Cape Town | Dry & Wet Extraction',
    metaDesc: 'Professional carpet cleaning in Cape Town. Dry carpet cleaning with Couzin\'s Care pre-spray or deep wet extraction for homes and offices. Free quotes: 081 312 8926.',
    intro: 'Carpets trap dust, allergens, spills and everyday grime deep in the fibres, where a vacuum can\'t reach. We bring them back to life on site, using the method that suits your carpet.',
    blurb: 'Dry cleaning with our Couzin\'s Care pre-spray and carpet machine, or deep wet extraction for heavily soiled areas.',
    body: [
      ['Two methods, matched to your carpet', 'We use two methods to clean and maintain carpets. The first is dry carpet cleaning: we apply our Couzin\'s Care pre-spray for carpet cleaning and work it in with our carpet machine. It uses very little moisture, so you can get back on your carpet quickly. For carpets that need more, we use wet extraction, which flushes the fibres and pulls the dirt and residue back out.'],
      ['What we clean', 'Wall-to-wall carpets in lounges, bedrooms and passages, high-traffic walkways, stairs, and office carpet tiles. We treat spots, stains and odours as part of the clean.'],
      ['How often should carpets be cleaned?', 'Most homes benefit from a professional clean every 6 to 12 months. Homes with pets, children or allergy sufferers, and busy offices, do better with more regular cleaning.']
    ],
    points: ['Wall-to-wall carpets', 'High-traffic areas & passages', 'Stairs & carpet tiles', 'Stain & odour treatment', 'Fast drying with dry cleaning', 'Homes, rentals & offices'],
    gallery: ['carpet-clean-stripe', 'lounge-carpet-extraction', 'rotary-carpet-machine', 'corridor-carpet-cleaning']
  },
  {
    slug: 'upholstery-cleaning', icon: 'i-couch', title: 'Upholstery & Couch Cleaning', short: 'Upholstery & couches',
    photo: 'couch-before-after', photoAlt: 'Beige couch before and after upholstery cleaning',
    metaTitle: 'Couch & Upholstery Cleaning Cape Town',
    metaDesc: 'Couch, chair and upholstery cleaning in Cape Town using wet and dry extraction. Lounge suites, recliners, dining and office chairs. Free quotes: 081 312 8926.',
    intro: 'Your couch takes a daily beating from spills, pets, body oils and dust. Our recommended wet and dry extraction method lifts embedded dirt and brings the colour back to your fabric.',
    blurb: 'Wet and dry extraction for couches, lounge suites, recliners, dining chairs, office chairs and screens.',
    body: [
      ['Our recommended method', 'For the cleaning of upholstery chairs and couches, mattresses and office screens, we use a wet and dry extraction method, which we highly recommend. The fabric is pre-treated, then cleaned and extracted so dirt and moisture are pulled out rather than pushed in.'],
      ['What we clean', 'Couches and lounge suites, recliners, armchairs, ottomans, dining chairs, office chairs and office partition screens, in homes, offices and guesthouses.'],
      ['Drying time', 'Most upholstery is dry within 4 to 8 hours, depending on the fabric, ventilation and weather.']
    ],
    points: ['Couches & lounge suites', 'Recliners & armchairs', 'Dining & office chairs', 'Office screens', 'Stain & spill treatment', 'Pet hair & odours'],
    gallery: ['couch-before-after', 'couch-stain-removal', 'armchair-extraction', 'couch-upholstery-extraction', 'couch-wet-extraction', 'couch-deep-clean']
  },
  {
    slug: 'mattress-cleaning', icon: 'i-bed', title: 'Mattress Cleaning', short: 'Mattress cleaning',
    photo: 'mattress-cleaning', photoAlt: 'Freshly cleaned mattress drying in the sun',
    metaTitle: 'Mattress Cleaning Cape Town | Dust Mite Removal',
    metaDesc: 'Professional mattress cleaning in Cape Town. Remove dust mites, allergens, stains and odours for a healthier night\'s sleep. Free quotes: 081 312 8926.',
    intro: 'Getting a good night\'s rest is crucial to your health. Without proper sleep, it\'s hard to get through the day and function properly. And did you know an untreated mattress holds millions of invisible dust mites?',
    blurb: 'Deep cleaning that removes dust mites, allergens, sweat stains and odours for healthier sleep.',
    body: [
      ['Why clean your mattress?', 'Over time a mattress collects dead skin, sweat, dust mites and allergens. They can affect your sleep, your breathing and your skin. A professional clean removes what regular vacuuming leaves behind.'],
      ['How we clean it', 'We use our wet and dry extraction method to lift dirt, stains and residue out of the mattress. It is then left to dry properly before you make the bed again.'],
      ['Ideal for', 'Allergy and asthma sufferers, homes with children or pets, guesthouses and Airbnbs between guests, and anyone moving into a new home.']
    ],
    points: ['Single to king size', 'Dust mite & allergen removal', 'Sweat & urine stains', 'Odour treatment', 'Children\'s mattresses', 'Guesthouses & Airbnbs'],
    gallery: ['mattress-cleaning']
  },
  {
    slug: 'rug-cleaning', icon: 'i-rug', title: 'Rug Cleaning', short: 'Rug cleaning',
    photo: 'rug-extraction', photoAlt: 'Patterned rug being deep cleaned with an extraction wand',
    metaTitle: 'Rug Cleaning Cape Town | Area Rugs & Runners',
    metaDesc: 'Rug cleaning in Cape Town. We pre-treat and deep clean area rugs, runners and mats to restore their colour and texture. Free quotes: 081 312 8926.',
    intro: 'Area rugs sit in the busiest spots of your home and collect far more dirt than you\'d think. We pre-treat and deep clean them to bring back the colour and soft texture.',
    blurb: 'Pre-treatment and deep extraction for lounge rugs, bedroom rugs, runners and mats.',
    body: [
      ['How we clean rugs', 'Each rug is laid out and pre-treated so stubborn dirt and stains loosen. We then clean and extract it thoroughly with our wand and extraction machine, working carefully so fibres and colours aren\'t damaged.'],
      ['What we clean', 'Lounge and bedroom rugs, hallway runners, door mats and patterned or shaggy rugs.']
    ],
    points: ['Lounge & bedroom rugs', 'Runners & mats', 'Pre-treatment for stains', 'Deep extraction', 'Pet stains & odours', 'Colour restored'],
    gallery: ['rug-before-cleaning', 'rug-pre-treatment', 'rug-extraction']
  },
  {
    slug: 'commercial-cleaning', icon: 'i-office', title: 'Commercial & Office Cleaning', short: 'Commercial & office',
    photo: 'corridor-carpet-cleaning', photoAlt: 'Commercial corridor carpet being cleaned with an extraction machine',
    metaTitle: 'Commercial Carpet & Office Cleaning Cape Town',
    metaDesc: 'Commercial carpet and upholstery cleaning in Cape Town for offices, guesthouses, Airbnbs and rental move-outs. Flexible times, 7 days a week. Call 081 312 8926.',
    intro: 'Clean carpets and chairs make a strong first impression on clients and guests. We provide a professional service for commercial customers and work around your schedule.',
    blurb: 'Carpets, office chairs and screens for offices, guesthouses, Airbnbs and rental move-outs.',
    body: [
      ['Who we work with', 'Offices and boardrooms, guesthouses and B&Bs, Airbnb hosts, rental agents and landlords, and property managers needing move-in or move-out cleans.'],
      ['Minimal disruption', 'Our dry carpet cleaning method uses very little moisture, so offices can be back in use quickly. We\'re open 7 days a week, so we can also clean outside business hours.']
    ],
    points: ['Offices & boardrooms', 'Office chairs & screens', 'Guesthouses & Airbnbs', 'Move-in / move-out cleans', 'After-hours availability', 'Regular maintenance cleans'],
    gallery: ['corridor-carpet-cleaning', 'office-corridor-carpet', 'rotary-carpet-machine']
  }
];

const areas = [
  { slug: 'northern-suburbs', title: 'Northern Suburbs', suburbs: ['Bellville', 'Parow', 'Goodwood', 'Kraaifontein', 'Panorama', 'Plattekloof'], note: 'From busy family homes in Parow and Goodwood to the Panorama and Plattekloof hills.' },
  { slug: 'southern-suburbs', title: 'Southern Suburbs', suburbs: ['Claremont', 'Kenilworth', 'Rondebosch'], note: 'Leafy family homes, student flats and rentals around Claremont, Kenilworth and Rondebosch.' },
  { slug: 'atlantic-seaboard', title: 'Atlantic Seaboard', suburbs: ['Sea Point', 'Camps Bay', 'Green Point', 'Hout Bay', 'Clifton', 'Bantry Bay'], note: 'Apartments, holiday homes and Airbnbs along the coast, where sea air and sand take their toll on fabrics.' },
  { slug: 'city-bowl', title: 'City Bowl', suburbs: ['Gardens', 'Oranjezicht', 'Tamboerskloof', 'Woodstock', 'Zonnebloem'], note: 'Apartments, offices and guesthouses in and around the city centre.' },
  { slug: 'west-coast', title: 'West Coast', suburbs: ['Blouberg', 'Table View', 'Milnerton', 'Parklands', 'Melkbosstrand', 'Atlantis'], note: 'Family homes and holiday rentals from Milnerton up to Melkbosstrand and Atlantis.' },
  { slug: 'far-south', title: 'Far South Peninsula', suburbs: ['Muizenberg', 'Fish Hoek', "Simon's Town", 'Kommetjie', 'Noordhoek'], note: 'Coastal homes and holiday rentals from Muizenberg down to Simon\'s Town and Kommetjie.' }
];

const photos = [
  ['carpet-clean-stripe', 900, 1200, 'Clean stripe on a dirty carpet showing the difference after extraction cleaning', 'Carpet cleaning', 'tall'],
  ['couch-before-after', 690, 800, 'Beige couch before and after upholstery cleaning', 'Couch before & after'],
  ['armchair-extraction', 899, 1200, 'Orange armchair being cleaned with an extraction machine', 'Armchair extraction'],
  ['couch-stain-removal', 1200, 692, 'Couch with water stains before and after stain removal', 'Stain removal', 'wide'],
  ['rug-extraction', 899, 1200, 'Green patterned rug being deep cleaned with a wand', 'Rug deep clean'],
  ['mattress-cleaning', 899, 1200, 'Freshly cleaned mattress drying in the sun', 'Mattress cleaning'],
  ['couch-upholstery-extraction', 720, 960, 'Upholstery extraction tool cleaning a fabric couch seat', 'Upholstery cleaning'],
  ['couch-wet-extraction', 1200, 675, 'Wet extraction cleaning of a lounge suite', 'Lounge suite clean', 'wide'],
  ['couch-deep-clean', 736, 736, 'Technician deep cleaning a fabric couch in a lounge', 'Couch deep clean'],
  ['rug-before-cleaning', 899, 1200, 'Patterned rug laid out before cleaning', 'Rug cleaning'],
  ['corridor-carpet-cleaning', 960, 720, 'Commercial corridor carpet being cleaned with an extraction machine', 'Commercial carpets', 'wide'],
  ['armchair-cleaning', 899, 1200, 'Orange armchair after upholstery cleaning', 'Armchair cleaning'],
  ['office-corridor-carpet', 452, 1000, 'Office corridor carpet cleaning', 'Office carpets'],
  ['rotary-carpet-machine', 768, 432, 'Rotary carpet machine used for dry carpet cleaning', 'Dry carpet cleaning', 'wide'],
  ['lounge-carpet-extraction', 600, 450, 'Lounge carpet half cleaned showing the difference', 'Lounge carpet'],
  ['rug-pre-treatment', 899, 1200, 'Rug receiving pre-treatment before extraction', 'Rug pre-treatment']
];
const photoMap = Object.fromEntries(photos.map((p) => [p[0], p]));

const faqs = [
  ['How long does carpet take to dry?', 'With dry carpet cleaning you can usually walk on the carpet almost immediately. After a wet extraction clean, most carpets and couches are dry within 4 to 8 hours, depending on ventilation and weather.'],
  ['Do you clean couches and mattresses too?', 'Yes. We clean upholstered chairs, couches, office screens and mattresses using our recommended wet and dry extraction method.'],
  ['Which areas do you cover?', 'We cover the Northern Suburbs, Southern Suburbs, Atlantic Seaboard, City Bowl, West Coast and the Far South Peninsula. If your area isn\'t listed, ask anyway.'],
  ['Do you work with businesses?', 'Yes. We provide a professional service for private homes and for commercial customers such as offices, guesthouses, Airbnbs and rental agents.'],
  ['How do I get a price?', 'Call or WhatsApp 081 312 8926 with what needs cleaning and your suburb. Photos help us quote quickly. Quotations are always free.'],
  ['Do I need to be home while you clean?', 'Someone needs to let us in and show us what needs cleaning. After that, you\'re welcome to carry on with your day.'],
  ['Can you remove every stain?', 'Most everyday stains come out or fade a great deal. Some old or set-in stains, like bleach marks or dye, can be permanent. We\'ll tell you honestly before we start.'],
  ['Which days are you open?', 'We\'re open 7 days a week, so we can fit around your home or business schedule.']
];

/* ---------- Partials ---------- */
function head({ title, desc, url, base, schema = [] }) {
  const canonical = SITE + url;
  const ld = [{
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', '@id': SITE + '#business',
    name: NAME, description: 'Professional carpet, rug, upholstery and mattress cleaning for homes and businesses across Cape Town.',
    url: SITE, telephone: TEL, priceRange: 'Free quotations', image: SITE + 'assets/og-image.jpg',
    address: { '@type': 'PostalAddress', addressLocality: 'Cape Town', addressRegion: 'Western Cape', addressCountry: 'ZA' },
    areaServed: ['Cape Town', ...areas.map((a) => a.title)],
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }
  }, ...schema];
  return `<!doctype html>
<html lang="en-ZA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#0f3d2e">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${base}styles.css?v=${VERSION}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_ZA">
  <meta property="og:site_name" content="${esc(NAME)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE}assets/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>`;
}

function header(base, active) {
  const a = (key) => (active === key ? ' aria-current="page"' : '');
  const svcLinks = services.map((s) => `<a href="${base}${s.slug}/">${esc(s.short)}</a>`).join('');
  return `<body>
  <a class="skip-link" href="#main">Skip to main content</a>
${sprite}
  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a class="brand" href="${base || './'}" aria-label="${esc(NAME)} home">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect x="2" y="2" width="36" height="36" rx="10"/><path d="M11 27V13m6 14V13m6 14V13m6 14V13" class="brand-lines"/><path d="M8 29h24" class="brand-base"/></svg></span>
        <span class="brand-text"><strong>Jerome's</strong><small>Carpet Cleaning</small></span>
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">
        <a href="${base || './'}"${a('home')}>Home</a>
        <div class="nav-drop">
          <a href="${base}services/"${a('services')}>Services <svg class="icon"><use href="#i-chev"/></svg></a>
          <div class="drop-menu">${svcLinks}</div>
        </div>
        <a href="${base}our-work/"${a('work')}>Our work</a>
        <a href="${base}service-areas/"${a('areas')}>Areas</a>
        <a href="${base}about/"${a('about')}>About</a>
        <a href="${base}contact/"${a('contact')}>Contact</a>
      </nav>
      <div class="header-cta">
        <a class="header-phone" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg><span>${PHONE}</span></a>
        <a class="btn btn-gold btn-sm" href="${base}contact/">Free quote</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open navigation"><svg class="icon icon-open"><use href="#i-menu"/></svg><svg class="icon icon-close"><use href="#i-close"/></svg></button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
      <a href="${base || './'}">Home</a>
      <a href="${base}services/">Services</a>
      <div class="mobile-sub">${svcLinks}</div>
      <a href="${base}our-work/">Our work</a>
      <a href="${base}service-areas/">Service areas</a>
      <a href="${base}about/">About</a>
      <a href="${base}faq/">FAQ</a>
      <a href="${base}contact/">Contact</a>
      <a class="btn btn-gold" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> Call ${PHONE}</a>
    </nav>
  </header>
`;
}

function footer(base) {
  return `
  <footer class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        <a class="brand brand-light" href="${base || './'}"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect x="2" y="2" width="36" height="36" rx="10"/><path d="M11 27V13m6 14V13m6 14V13m6 14V13" class="brand-lines"/><path d="M8 29h24" class="brand-base"/></svg></span><span class="brand-text"><strong>Jerome's</strong><small>Carpet Cleaning</small></span></a>
        <p>Professional carpet, rug, upholstery and mattress cleaning for homes and businesses across Cape Town.</p>
      </div>
      <div class="footer-col"><h3>Services</h3>${services.map((s) => `<a href="${base}${s.slug}/">${esc(s.short)}</a>`).join('')}</div>
      <div class="footer-col"><h3>Areas</h3>${areas.map((ar) => `<a href="${base}areas/${ar.slug}/">${esc(ar.title)}</a>`).join('')}</div>
      <div class="footer-col"><h3>Company</h3><a href="${base}about/">About us</a><a href="${base}our-work/">Our work</a><a href="${base}faq/">FAQ</a><a href="${base}contact/">Contact</a><a href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a><a href="${WA}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> WhatsApp us</a></div>
    </div>
    <div class="container footer-bottom"><p>&copy; <span id="year">2026</span> ${esc(NAME)}. All rights reserved.</p><p>Designed by <a href="https://thewebster.co.za/" target="_blank" rel="noopener noreferrer">The Webster</a></p></div>
  </footer>

  <a class="wa-float" href="${wa("Hi Jerome, I'd like a free quote.")}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3 29l7-1.8a13 13 0 0 0 6 1.5c7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4a10.4 10.4 0 0 1-1.6-5.6C5.3 10 10.1 5.3 16 5.3S26.7 10 26.7 15.8 21.9 26.4 16 26.4Zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"/></svg></a>

  <script src="${base}script.js?v=${VERSION}" defer></script>
</body>
</html>
`;
}

function pageHero({ base, kicker, title, lead, crumbs, actions = true }) {
  const trail = [['Home', base || './'], ...crumbs];
  const crumbHtml = trail.map(([label, href], i) => (i === trail.length - 1
    ? `<li aria-current="page">${esc(label)}</li>`
    : `<li><a href="${href}">${esc(label)}</a></li>`)).join('');
  return `
    <section class="page-hero">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <nav aria-label="Breadcrumb"><ol class="crumbs">${crumbHtml}</ol></nav>
        <p class="kicker kicker-gold">${esc(kicker)}</p>
        <h1>${esc(title)}</h1>
        ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
        ${actions ? `<div class="hero-actions">
          <a class="btn btn-gold" href="${wa("Hi Jerome, I'd like a free quote for cleaning.")}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> WhatsApp for a free quote</a>
          <a class="btn btn-ghost" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a>
        </div>` : ''}
      </div>
    </section>`;
}

function crumbSchema(crumbs) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Home', ''], ...crumbs].map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url }))
  };
}

function galleryHtml(base, list, { lightbox = true } = {}) {
  const items = list.map((id) => {
    const [, w, h, alt, label, shape] = photoMap[id];
    const cls = shape ? ` g-${shape}` : '';
    return `<button class="g-item${cls} reveal" data-full="${base}assets/work/${id}.webp"><img src="${base}assets/work/${id}.webp" alt="${esc(alt)}" loading="lazy" width="${w}" height="${h}"><span>${esc(label)}</span></button>`;
  }).join('\n          ');
  return `<div class="gallery">
          ${items}
        </div>${lightbox ? `
      <dialog class="lightbox" id="lightbox" aria-label="Photo viewer">
        <button class="lb-close" type="button" aria-label="Close photo"><svg class="icon"><use href="#i-close"/></svg></button>
        <button class="lb-nav lb-prev" type="button" aria-label="Previous photo"><svg class="icon"><use href="#i-arrow"/></svg></button>
        <img src="" alt="">
        <button class="lb-nav lb-next" type="button" aria-label="Next photo"><svg class="icon"><use href="#i-arrow"/></svg></button>
      </dialog>` : ''}`;
}

function serviceCards(base, { withCta = true } = {}) {
  return `<div class="services-grid">
${services.map((s, i) => `          <article class="service-card${i === 1 ? ' featured' : ''} reveal">
            ${i === 1 ? '<span class="badge">Most requested</span>' : ''}
            <span class="service-icon"><svg class="icon"><use href="#${s.icon}"/></svg></span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.blurb)}</p>
            <ul>${s.points.slice(0, 3).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
            <a href="${base}${s.slug}/" class="card-link">Learn more <svg class="icon"><use href="#i-arrow"/></svg></a>
          </article>`).join('\n')}
${withCta ? `          <article class="service-card cta-card reveal">
            <h3>Not sure what you need?</h3>
            <p>Send us a few photos on WhatsApp and we'll recommend the right method and give you a free quote.</p>
            <a class="btn btn-gold" href="${wa('Hi Jerome, here are some photos of what needs cleaning.')}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> Send photos</a>
          </article>` : ''}
        </div>`;
}

function areaCards(base) {
  return `<div class="areas-grid">
${areas.map((ar) => `          <a class="area reveal" href="${base}areas/${ar.slug}/"><svg class="icon"><use href="#i-pin"/></svg><h3>${esc(ar.title)}</h3><p>${esc(ar.suburbs.join(', '))} and more.</p><span class="area-link">View area <svg class="icon"><use href="#i-arrow"/></svg></span></a>`).join('\n')}
        </div>`;
}

function faqList(list) {
  return `<div class="faq-list reveal">
${list.map(([q, a]) => `          <details><summary>${esc(q)} <svg class="icon"><use href="#i-plus"/></svg></summary><p>${esc(a)}</p></details>`).join('\n')}
        </div>`;
}

function faqSchema(list) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

function ctaBand(base, heading = 'Ready for fresh, clean fabrics?') {
  return `
    <section class="cta-band">
      <div class="container cta-band-inner reveal">
        <div><h2>${esc(heading)}</h2><p>Free quotes. Open 7 days a week across Cape Town.</p></div>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="${wa("Hi Jerome, I'd like a free quote.")}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> WhatsApp us</a>
          <a class="btn btn-ghost" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a>
        </div>
      </div>
    </section>`;
}

const methodSection = `
    <section class="section section-dark">
      <div class="container method-grid">
        <div class="reveal">
          <p class="kicker kicker-gold">Our method</p>
          <h2>Two proven ways to clean, matched to your fabric</h2>
          <p class="muted">Every carpet and couch is different. We look at the fibre, how dirty it is and how quickly you need it back, then choose the right method.</p>
          <div class="methods">
            <div class="method"><span class="method-num">01</span><div><h3>Dry carpet cleaning</h3><p>We apply our Couzin's Care pre-spray and work it in with our carpet machine. Low moisture means very short drying times, ideal for offices and busy homes.</p></div></div>
            <div class="method"><span class="method-num">02</span><div><h3>Wet &amp; dry extraction</h3><p>Hot-water cleaning followed by powerful extraction that pulls out dirt, allergens and residue. Our recommended method for couches, chairs and mattresses.</p></div></div>
          </div>
        </div>
        <ol class="steps reveal">
          <li><span>1</span><div><strong>Send a message</strong><p>Call or WhatsApp us with what needs cleaning and your suburb.</p></div></li>
          <li><span>2</span><div><strong>Free quote</strong><p>We give you a clear price upfront. Photos help us quote fast.</p></div></li>
          <li><span>3</span><div><strong>We clean on site</strong><p>Pre-treatment, deep clean and extraction at your home or office.</p></div></li>
          <li><span>4</span><div><strong>Enjoy the result</strong><p>Fresh, bright and hygienic fabrics, dry within hours.</p></div></li>
        </ol>
      </div>
    </section>`;

const whySection = `
    <section class="section">
      <div class="container">
        <div class="section-head reveal"><p class="kicker">Why choose us</p><h2>Cleaning experts you can trust in your home</h2></div>
        <div class="why-grid">
          <div class="why reveal"><svg class="icon"><use href="#i-star"/></svg><h3>7+ years' experience</h3><p>Years of hands-on work on every kind of carpet and fabric.</p></div>
          <div class="why reveal"><svg class="icon"><use href="#i-shield"/></svg><h3>Customer-first service</h3><p>We're not done until you're happy with the result.</p></div>
          <div class="why reveal"><svg class="icon"><use href="#i-leaf"/></svg><h3>Healthier home</h3><p>We remove dust mites, allergens and bacteria, not just surface dirt.</p></div>
          <div class="why reveal"><svg class="icon"><use href="#i-clock"/></svg><h3>Flexible times</h3><p>Open 7 days a week to fit around your home or business.</p></div>
        </div>
      </div>
    </section>`;

/* ---------- Pages ---------- */
const pages = [];
const add = (url, html) => pages.push({ url, html });

// Home
(() => {
  const base = '';
  add('', head({
    title: "Carpet Cleaning Cape Town | Jerome's Carpet Cleaning | Upholstery & Mattresses",
    desc: "Professional carpet, rug, upholstery and mattress cleaning in Cape Town. 7+ years' experience, wet & dry extraction, homes and businesses. Call or WhatsApp 081 312 8926 for a free quote.",
    url: '', base, schema: [faqSchema(faqs.slice(0, 5))]
  }) + header(base, 'home') + `
  <main id="main">
    <section class="hero" id="top">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-copy reveal">
          <p class="eyebrow"><span class="dot"></span> Cape Town &middot; Homes &amp; businesses</p>
          <h1>Professional &amp; reliable <em>carpet cleaning</em> in Cape Town</h1>
          <p class="lead">Restore the beauty of your carpets, rugs and upholstery with the trusted cleaning experts. Over 7 years of experience, and a real focus on leaving every customer happy.</p>
          <div class="hero-actions">
            <a class="btn btn-gold" href="${wa("Hi Jerome, I'd like a free quote for cleaning.")}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> WhatsApp for a free quote</a>
            <a class="btn btn-ghost" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a>
          </div>
          <ul class="hero-points">
            <li><svg class="icon"><use href="#i-check"/></svg> 7+ years' experience</li>
            <li><svg class="icon"><use href="#i-check"/></svg> Wet &amp; dry extraction</li>
            <li><svg class="icon"><use href="#i-check"/></svg> Open 7 days a week</li>
          </ul>
        </div>
        <div class="hero-visual reveal" aria-hidden="true">
          <div class="carpet">
            <div class="carpet-dirty"></div>
            <div class="carpet-clean"><span class="carpet-label">Clean</span></div>
            <span class="carpet-label carpet-label-before">Before</span>
            <div class="machine"><span class="machine-head"></span><span class="machine-handle"></span></div>
            <span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s3"></span>
          </div>
          <div class="float-card fc-1"><svg class="icon"><use href="#i-drop"/></svg><div><strong>Deep extraction</strong><span>Lifts dirt, dust mites &amp; stains</span></div></div>
          <div class="float-card fc-2"><svg class="icon"><use href="#i-star"/></svg><div><strong>7+ years</strong><span>of happy Cape Town clients</span></div></div>
        </div>
      </div>
    </section>

    <section class="strip" aria-label="Highlights">
      <div class="container strip-inner">
${services.map((s) => `        <a href="${s.slug}/"><svg class="icon"><use href="#${s.icon}"/></svg> ${esc(s.short)}</a>`).join('\n')}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="kicker">Our services</p>
          <h2>Fresh, hygienic fabrics for your home or business</h2>
          <p>With over 7 years of experience and a real focus on customer satisfaction, you can rely on us for your next carpet, upholstery or mattress clean. We serve both private and commercial customers.</p>
        </div>
        ${serviceCards(base)}
      </div>
    </section>

    <section class="section section-cream">
      <div class="container">
        <div class="section-head reveal"><p class="kicker">Our work</p><h2>Real jobs, real results</h2><p>Couches, carpets, rugs and mattresses cleaned on site across Cape Town.</p></div>
        ${galleryHtml(base, ['carpet-clean-stripe', 'couch-before-after', 'armchair-extraction', 'couch-stain-removal', 'rug-extraction', 'mattress-cleaning'])}
        <p class="center-link reveal"><a class="btn btn-dark" href="our-work/">See all our work <svg class="icon"><use href="#i-arrow"/></svg></a></p>
      </div>
    </section>
${methodSection}
${whySection}
    <section class="section section-cream">
      <div class="container">
        <div class="section-head reveal"><p class="kicker">Service areas</p><h2>Carpet &amp; upholstery cleaning across Cape Town</h2><p>We come to you. Don't see your suburb? Send us a message, because we probably cover it.</p></div>
        ${areaCards(base)}
      </div>
    </section>

    <section class="section">
      <div class="container faq-grid">
        <div class="reveal"><p class="kicker">FAQ</p><h2>Questions we often get</h2><p>More answers on our <a href="faq/">FAQ page</a>, or <a href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp Jerome</a>.</p></div>
        ${faqList(faqs.slice(0, 5))}
      </div>
    </section>
${ctaBand(base)}
  </main>` + footer(base));
})();

// Services hub
(() => {
  const base = '../';
  const crumbs = [['Services', 'services/']];
  add('services/', head({
    title: "Cleaning Services Cape Town | Carpets, Couches, Mattresses & Rugs",
    desc: "Carpet cleaning, upholstery and couch cleaning, mattress cleaning, rug cleaning and commercial cleaning across Cape Town. Free quotes: 081 312 8926.",
    url: 'services/', base, schema: [crumbSchema(crumbs)]
  }) + header(base, 'services') + `
  <main id="main">${pageHero({ base, kicker: 'Our services', title: 'Professional cleaning for every fabric in your home', lead: 'With over 7 years of experience and a real focus on customer satisfaction, we provide a professional service for private and commercial customers across Cape Town.', crumbs: [['Services', '']] })}
    <section class="section">
      <div class="container">
        ${serviceCards(base)}
      </div>
    </section>
${methodSection}
${ctaBand(base)}
  </main>` + footer(base));
})();

// Service pages
services.forEach((s) => {
  const base = '../';
  const crumbs = [['Services', 'services/'], [s.title, `${s.slug}/`]];
  const others = services.filter((o) => o.slug !== s.slug);
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service', name: s.title, serviceType: s.title,
    provider: { '@id': SITE + '#business' }, areaServed: { '@type': 'City', name: 'Cape Town' }, url: SITE + s.slug + '/'
  };
  add(`${s.slug}/`, head({ title: `${s.metaTitle} | ${NAME}`, desc: s.metaDesc, url: `${s.slug}/`, base, schema: [serviceSchema, crumbSchema(crumbs)] }) + header(base, 'services') + `
  <main id="main">${pageHero({ base, kicker: 'Cape Town', title: s.title + ' in Cape Town', lead: s.intro, crumbs: [['Services', base + 'services/'], [s.title, '']] })}
    <section class="section">
      <div class="container detail-grid">
        <div class="prose">
          <figure class="detail-photo reveal"><img src="${base}assets/work/${s.photo}.webp" alt="${esc(s.photoAlt)}" width="${photoMap[s.photo][1]}" height="${photoMap[s.photo][2]}"></figure>
${s.body.map(([h, p]) => `          <div class="reveal"><h2>${esc(h)}</h2><p>${esc(p)}</p></div>`).join('\n')}
          <div class="reveal"><h2>What's included</h2>
            <ul class="check-list">${s.points.map((p) => `<li><svg class="icon"><use href="#i-check"/></svg>${esc(p)}</li>`).join('')}</ul>
          </div>
        </div>
        <aside class="sidebar">
          <div class="side-card side-quote">
            <h3>Get a free quote</h3>
            <p>Send us photos of your ${esc(s.short.toLowerCase())} job on WhatsApp for a fast, free quote.</p>
            <a class="btn btn-gold full" href="${wa(`Hi Jerome, I'd like a quote for ${s.short.toLowerCase()}.`)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> WhatsApp us</a>
            <a class="side-phone" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a>
          </div>
          <div class="side-card">
            <h3>Other services</h3>
            <ul class="side-links">${others.map((o) => `<li><a href="${base}${o.slug}/"><svg class="icon"><use href="#${o.icon}"/></svg>${esc(o.title)}</a></li>`).join('')}</ul>
          </div>
        </aside>
      </div>
    </section>
    <section class="section section-cream">
      <div class="container">
        <div class="section-head reveal"><p class="kicker">Recent work</p><h2>${esc(s.title)} results</h2></div>
        ${galleryHtml(base, s.gallery)}
        <p class="center-link reveal"><a class="btn btn-dark" href="${base}our-work/">See all our work <svg class="icon"><use href="#i-arrow"/></svg></a></p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head reveal"><p class="kicker">Where we work</p><h2>${esc(s.title)} across Cape Town</h2></div>
        ${areaCards(base)}
      </div>
    </section>
${ctaBand(base, `Book your ${s.short.toLowerCase()} today`)}
  </main>` + footer(base));
});

// Our work
(() => {
  const base = '../';
  const crumbs = [['Our work', 'our-work/']];
  add('our-work/', head({
    title: `Our Work | Before & After Carpet and Couch Cleaning | ${NAME}`,
    desc: 'See real carpet, couch, rug and mattress cleaning jobs by Jerome\'s Carpet Cleaning in Cape Town. Before and after photos.',
    url: 'our-work/', base, schema: [crumbSchema(crumbs)]
  }) + header(base, 'work') + `
  <main id="main">${pageHero({ base, kicker: 'Our work', title: 'Real jobs, real results', lead: 'Couches, carpets, rugs and mattresses cleaned on site across Cape Town. Tap any photo to see it bigger.', crumbs: [['Our work', '']], actions: false })}
    <section class="section section-cream">
      <div class="container">
        ${galleryHtml(base, photos.map((p) => p[0]))}
      </div>
    </section>
${ctaBand(base, 'Want results like these?')}
  </main>` + footer(base));
})();

// Areas hub
(() => {
  const base = '../';
  const crumbs = [['Service areas', 'service-areas/']];
  add('service-areas/', head({
    title: `Service Areas | Carpet Cleaning Across Cape Town | ${NAME}`,
    desc: 'Carpet, couch and mattress cleaning in the Northern Suburbs, Southern Suburbs, Atlantic Seaboard, City Bowl, West Coast and Far South of Cape Town.',
    url: 'service-areas/', base, schema: [crumbSchema(crumbs)]
  }) + header(base, 'areas') + `
  <main id="main">${pageHero({ base, kicker: 'Service areas', title: 'We come to you, all across Cape Town', lead: "From the West Coast to Simon's Town, we clean carpets, couches, rugs and mattresses on site. Don't see your suburb? Send us a message, because we probably cover it.", crumbs: [['Service areas', '']] })}
    <section class="section section-cream">
      <div class="container">
        ${areaCards(base)}
      </div>
    </section>
${ctaBand(base)}
  </main>` + footer(base));
})();

// Area pages
areas.forEach((ar) => {
  const base = '../../';
  const crumbs = [['Service areas', 'service-areas/'], [ar.title, `areas/${ar.slug}/`]];
  const list = ar.suburbs.join(', ');
  add(`areas/${ar.slug}/`, head({
    title: `Carpet Cleaning ${ar.title} Cape Town | Couches & Mattresses | ${NAME}`,
    desc: `Carpet, couch, rug and mattress cleaning in ${list} and the wider ${ar.title}. 7+ years' experience. Free quotes: 081 312 8926.`,
    url: `areas/${ar.slug}/`, base, schema: [crumbSchema(crumbs)]
  }) + header(base, 'areas') + `
  <main id="main">${pageHero({ base, kicker: 'Service area', title: `Carpet cleaning in the ${ar.title}`, lead: `Professional carpet, upholstery, rug and mattress cleaning in ${list} and surrounding suburbs. ${ar.note}`, crumbs: [['Service areas', base + 'service-areas/'], [ar.title, '']] })}
    <section class="section">
      <div class="container detail-grid">
        <div class="prose">
          <div class="reveal">
            <h2>Trusted cleaning experts in the ${esc(ar.title)}</h2>
            <p>${esc(NAME)} has over 7 years of experience restoring carpets, couches, rugs and mattresses. We come to your home or business in the ${esc(ar.title)} with our own machines and products, and clean everything on site.</p>
            <p>We use dry carpet cleaning with our Couzin's Care pre-spray for fast drying, and our recommended wet and dry extraction method for upholstery and mattresses.</p>
          </div>
          <div class="reveal">
            <h2>Suburbs we cover</h2>
            <ul class="suburb-list">${ar.suburbs.map((sb) => `<li><svg class="icon"><use href="#i-pin"/></svg>${esc(sb)}</li>`).join('')}<li class="more">and surrounding areas</li></ul>
          </div>
          <div class="reveal">
            <h2>Services in the ${esc(ar.title)}</h2>
            <div class="mini-services">${services.map((s) => `<a href="${base}${s.slug}/"><svg class="icon"><use href="#${s.icon}"/></svg><span><strong>${esc(s.title)}</strong>${esc(s.blurb)}</span></a>`).join('')}</div>
          </div>
        </div>
        <aside class="sidebar">
          <div class="side-card side-quote">
            <h3>Free quote in the ${esc(ar.title)}</h3>
            <p>Tell us your suburb and what needs cleaning. Photos help us quote fast.</p>
            <a class="btn btn-gold full" href="${wa(`Hi Jerome, I'm in the ${ar.title} and I'd like a free quote.`)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-wa"/></svg> WhatsApp us</a>
            <a class="side-phone" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a>
          </div>
          <div class="side-card">
            <h3>Other areas</h3>
            <ul class="side-links">${areas.filter((o) => o.slug !== ar.slug).map((o) => `<li><a href="${base}areas/${o.slug}/"><svg class="icon"><use href="#i-pin"/></svg>${esc(o.title)}</a></li>`).join('')}</ul>
          </div>
        </aside>
      </div>
    </section>
${ctaBand(base, `Need a clean in the ${ar.title}?`)}
  </main>` + footer(base));
});

// About
(() => {
  const base = '../';
  const crumbs = [['About', 'about/']];
  add('about/', head({
    title: `About Us | ${NAME} Cape Town`,
    desc: "Jerome's Carpet Cleaning has over 7 years' experience cleaning carpets, couches, rugs and mattresses for homes and businesses across Cape Town.",
    url: 'about/', base, schema: [crumbSchema(crumbs)]
  }) + header(base, 'about') + `
  <main id="main">${pageHero({ base, kicker: 'About us', title: 'Cape Town cleaning experts who care about the details', lead: 'Over 7 years of experience, and a real focus on customer satisfaction.', crumbs: [['About', '']] })}
    <section class="section">
      <div class="container about-grid">
        <div class="prose reveal">
          <h2>Who we are</h2>
          <p>${esc(NAME)} is a Cape Town carpet and upholstery cleaning service with over 7 years of hands-on experience. We restore the beauty of carpets, rugs, couches and mattresses for private homes and commercial customers across the city.</p>
          <p>We believe a clean home is a healthier home. That's why we go beyond surface cleaning, removing the dust mites, allergens and grime that build up deep in your fabrics.</p>
          <h2>How we work</h2>
          <p>We come to you with our own machines and products. For carpets we use dry carpet cleaning with our Couzin's Care pre-spray and carpet machine, or wet extraction when a deeper clean is needed. For couches, chairs, office screens and mattresses we use our recommended wet and dry extraction method.</p>
          <p>Every job starts with a free, upfront quote, and we're not done until you're happy with the result.</p>
        </div>
        <div class="about-photos reveal">
          <img src="${base}assets/work/armchair-extraction.webp" alt="Armchair being cleaned on site" width="899" height="1200" loading="lazy">
          <img src="${base}assets/work/couch-before-after.webp" alt="Couch before and after cleaning" width="690" height="800" loading="lazy">
        </div>
      </div>
    </section>
${whySection.replace('<section class="section">', '<section class="section section-cream">')}
${ctaBand(base)}
  </main>` + footer(base));
})();

// FAQ
(() => {
  const base = '../';
  const crumbs = [['FAQ', 'faq/']];
  add('faq/', head({
    title: `FAQ | Carpet & Couch Cleaning Questions | ${NAME}`,
    desc: 'Answers to common questions about carpet, couch and mattress cleaning in Cape Town: drying times, areas, stains, pricing and more.',
    url: 'faq/', base, schema: [faqSchema(faqs), crumbSchema(crumbs)]
  }) + header(base, 'faq') + `
  <main id="main">${pageHero({ base, kicker: 'FAQ', title: 'Frequently asked questions', lead: "Everything you need to know before booking. Can't find your answer? WhatsApp us.", crumbs: [['FAQ', '']], actions: false })}
    <section class="section">
      <div class="container narrow">
        ${faqList(faqs)}
      </div>
    </section>
${ctaBand(base, 'Still have a question?')}
  </main>` + footer(base));
})();

// Contact
(() => {
  const base = '../';
  const crumbs = [['Contact', 'contact/']];
  add('contact/', head({
    title: `Contact Us | Free Quote | ${NAME} Cape Town`,
    desc: 'Get a free quote for carpet, couch, rug or mattress cleaning in Cape Town. Call or WhatsApp 081 312 8926. Open 7 days a week.',
    url: 'contact/', base, schema: [crumbSchema(crumbs)]
  }) + header(base, 'contact') + `
  <main id="main">${pageHero({ base, kicker: 'Contact', title: 'Get your free quote', lead: 'Call, WhatsApp or fill in the form. Photos of what needs cleaning help us quote quickly.', crumbs: [['Contact', '']], actions: false })}
    <section class="quote">
      <div class="container quote-grid">
        <div class="quote-copy reveal">
          <p class="kicker kicker-gold">Free quotation</p>
          <h2>Ready for fresh, clean carpets?</h2>
          <p>Fill this in and it opens WhatsApp with your details ready to send. Or simply call us.</p>
          <a class="quote-phone" href="tel:${TEL}"><svg class="icon"><use href="#i-phone"/></svg> ${PHONE}</a>
          <p class="quote-hours"><svg class="icon"><use href="#i-clock"/></svg> Open 7 days a week</p>
          <p class="quote-hours"><svg class="icon"><use href="#i-pin"/></svg> Cape Town &amp; surrounds</p>
          <p class="quote-hours"><svg class="icon"><use href="#i-wa"/></svg> <a href="${WA}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>
        </div>
        <form class="quote-form reveal" id="quote-form" novalidate>
          <div class="field"><label for="q-name">Your name</label><input id="q-name" name="name" type="text" autocomplete="name" required></div>
          <div class="field"><label for="q-area">Suburb</label><input id="q-area" name="area" type="text" placeholder="e.g. Bellville" required></div>
          <div class="field full"><label for="q-service">What needs cleaning?</label>
            <select id="q-service" name="service">${services.map((s) => `<option>${esc(s.short)}</option>`).join('')}<option>A combination</option></select>
          </div>
          <div class="field full"><label for="q-msg">Details (optional)</label><textarea id="q-msg" name="message" rows="3" placeholder="e.g. 3-seater couch and 2 bedroom carpets"></textarea></div>
          <p class="form-error" id="form-error" role="alert" hidden>Please add your name and suburb.</p>
          <button class="btn btn-gold full" type="submit"><svg class="icon"><use href="#i-wa"/></svg> Send on WhatsApp</button>
        </form>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head reveal"><p class="kicker">Where we work</p><h2>Areas we cover</h2></div>
        ${areaCards(base)}
      </div>
    </section>
  </main>` + footer(base));
})();

/* ---------- Write ---------- */
let count = 0;
pages.forEach(({ url, html }) => {
  const dir = path.join(ROOT, url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  count++;
});

// 404 page with absolute links (served for any missing path)
const notFound = head({ title: `Page not found | ${NAME}`, desc: 'This page could not be found.', url: '404.html', base: '/jeromes-carpet-cleaning/' })
  .replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex">')
  + header('/jeromes-carpet-cleaning/', '') + `
  <main id="main">${pageHero({ base: '/jeromes-carpet-cleaning/', kicker: '404', title: "Sorry, we couldn't find that page", lead: 'The page may have moved. Try one of these instead, or get in touch.', crumbs: [['Page not found', '']] })}
    <section class="section"><div class="container">${serviceCards('/jeromes-carpet-cleaning/', { withCta: false })}</div></section>
  </main>` + footer('/jeromes-carpet-cleaning/');
fs.writeFileSync(path.join(ROOT, '404.html'), notFound);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ url }) => `  <url><loc>${SITE}${url}</loc><lastmod>${today}</lastmod><priority>${url === '' ? '1.0' : url.startsWith('areas/') ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`Built ${count} pages + 404 + sitemap`);
