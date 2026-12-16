import {readFileSync as read, writeFileSync as write, mkdirSync as mkdir} from 'node:fs';
import { services, processSteps, placements, fairPhotos, outcomes } from './content.mjs';

const site = 'https://www.relativconnect.com';
const clients = JSON.parse(read('source/clients.json','utf8'));
const svg=(content,view=24,classes='')=>`<svg aria-hidden="true" focusable="false" class="${classes}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 ${view} ${view}">${content}</svg>`;
const chevron=svg('<path d="m6 9 6 6 6-6"/>');
const bubble=svg('<path d="M21.5 11.1c0 5.2-4.4 9-9.6 9a10 10 0 0 1-4.3-.9L2 21l1.8-5a8.6 8.6 0 0 1-1.4-4.9c0-5 4.1-8.9 9.6-8.9 5.3 0 9.5 3.9 9.5 8.9Z"/><path d="M8.2 11h.1m3.7 0h.1m3.7 0h.1" stroke-width="2.4"/>');
const closeIcon=svg('<path d="m5 5 14 14M19 5 5 19"/>');
const plus=svg('<path d="M12 4v16M4 12h16"/>');
const play=svg('<path d="M7 4.8c0-1 1-1.4 1.8-.9l11 7.2c.6.4.6 1.4 0 1.8l-11 7.2c-.8.5-1.8.1-1.8-.9z" fill="currentColor" stroke="none"/>');

const icons=[
 svg(`<g stroke-width="3.7">${[9,17,25,33].map((r,i)=>`<circle cx="${45-i*3}" cy="${27+i*3}" r="${r}"/>`).join('')}</g>`,72),
 svg(`<path d="M6 37C6 18 19 7 39 7c17 0 28 10 28 25S55 59 37 59H25L8 68l4-17Q6 45 6 37Z" stroke-width="4"/><path d="M21 38V30m10 15V22m10 18V27m10 10v-7" stroke-width="4.5"/>`,72),
 svg(`<g stroke-linejoin="miter" stroke-width="4"><path d="M4 18 48 6v37L4 55z"/><path d="M14 52v7l44-12V12l-10 3M24 57v8l44-12V19l-10 3"/></g>`,72),
 svg(`<g stroke-width="3.4">${Array.from({length:7},(_,i)=>`<ellipse cx="36" cy="36" rx="13.5" ry="32" transform="rotate(${i*180/7} 36 36)"/>`).join('')}</g>`,72)
];
const stamp=`<a href="#about" class="stamp" aria-label="About our Johannesburg agency">
 <svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="79" fill="#ffce28"/>
 <defs><path id="orbit" d="M80,80m-57,0a57,57 0 1,1 114,0a57,57 0 1,1 -114,0"/></defs>
 <g class="spin"><text fill="#111" font-size="14.7" font-weight="850" letter-spacing="1.1"><textPath href="#orbit" textLength="354">JOHANNESBURG • SOUTH AFRICA • </textPath></text></g>
 <g transform="rotate(-24 80 80)" fill="none" stroke="currentColor" stroke-width="3.4">
 <circle cx="80" cy="80" r="44"/><ellipse cx="80" cy="80" rx="22" ry="44"/>
 <path d="M80 36v88M36 80h88M44 55q36 16 72 0M44 105q36-16 72 0"/></g></svg></a>`;
const wordmark=`<img src="/assets/wordmark.png" alt="Relativ Connect" width="760" height="125">`;
function header(home=false,legal=false){
 const base=home?'':'/';
 return `<a class="skip" href="#main">Skip to content</a>
 <header class="mast" id="top"><div class="wrap navigation">
 <a class="logo" href="${home?'#top':'/'}" aria-label="Relativ Connect home">${wordmark}</a>
 <nav id="nav" aria-label="Main">
 <details class="navservices"><summary>Services ${chevron}</summary>
 <div class="dropdown"><a href="${base}#capabilities">All services</a>${services.map((s,i)=>`<a class="${s.theme}" href="/${s.slug}/">${icons[i]}${s.name}</a>`).join('')}</div></details>
 <a href="${base}#work">Our work</a><a href="${base}#clients">Clients</a><a href="${base}#about">About us</a></nav>
 <div class="header-actions"><a href="${legal?'/':''}#contact" class="btn dark talk">Let’s talk ${bubble}</a>
 <button type="button" id="menu" aria-controls="nav" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button></div>
 </div></header>`
}
function band(interactive=false){
 return `<section id="capabilities" class="service-band" aria-label="Our services"><div class="wrap choices" ${interactive?'role="tablist" aria-label="Explore our services"':''}>${services.map((s,i)=>`<a href="/${s.slug}/" class="choice ${s.theme}" ${interactive?`data-service="${i}" id="tab-${i}" role="tab" aria-controls="panel-${i}" aria-selected="${!i}"`:''}>${icons[i]}<span>${s.name}</span></a>`).join('')}</div></section>`
}
const anchor=title=>title.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const illustration=i=>`<div class="cutout art-${i}" aria-hidden="true"></div>`;
function hero(){
 return `<section class="hero wrap" aria-labelledby="welcome">
 <div class="hero-copy"><h1 id="welcome">Connecting<br>brands and<br><span>people.</span></h1>
 <p>We’re a full-service marketing agency in Joburg. We bring strategy, creative, media and AI to brands across Africa.</p>
 <div class="actions"><a href="#capabilities" class="btn primary">Explore services ${chevron}</a>
 <button data-reel class="play"><span>${play}</span>Play showreel</button></div></div>
 <div class="cover">
 <picture><source srcset="/assets/joburg-mobile.webp" media="(max-width: 720px)"><img src="/assets/joburg.webp" width="1344" height="1168" alt="A woman in green sunglasses above Johannesburg’s Hillbrow and Ponte towers" fetchpriority="high"></picture>${stamp}</div>
 </section>`
}
function explorer(){
 return `${band(true)}
 <section class="wrap explorer" aria-label="Service overview">${services.map((s,i)=>`<div class="panel ${s.theme}" id="panel-${i}" role="tabpanel" aria-labelledby="tab-${i}" ${i?'hidden':''}>
 ${illustration(i)}<div><p class="eyebrow">What we do</p><h2>${s.full}<span class="dot">.</span></h2>
 <p class="lead">${s.intro}</p><ul class="scope">${s.list.map(([name])=>`<li><a href="/${s.slug}/#${anchor(name)}">${name}${plus}</a></li>`).join('')}</ul>
 <a class="btn dark" href="/${s.slug}/">Explore ${s.name.toLowerCase().replace('ai','AI')}</a></div>
 </div>`).join('')}</section>`
}
function metrics(full=false){
 return `<dl class="metrics">${outcomes.slice(0,full?4:3).map(([n,m])=>`<div><dt>${n}</dt><dd>${m}</dd></div>`).join('')}</dl>`
}
function showcase(){
 return `<section class="case" id="work"><div class="wrap">
 <div class="feature"><a href="/case-study/" aria-label="View the IATF 2025 case study"><img src="/assets/photos/iatf-casestudy.webp" alt="The main stage at the Intra-African Trade Fair in Algiers" loading="lazy"></a>
 <div><p class="eyebrow">Featured work</p><h2>IATF 2025<span class="dot">.</span></h2>
 <p class="lead">How do you invite an entire continent to a trade fair? As lead marketing agency for the Intra-African Trade Fair, we took one campaign to 55 African countries.</p>
 <a class="btn light" href="/case-study/">Read the case study</a></div></div>
 ${metrics()}</div></section>`
}
function gallery(fair=false){
 const items=fair?fairPhotos.map(([n,alt])=>[n,'',alt]):placements;
 const filters=['All','Retail','Outdoor','Vehicles'];
 return `<section class="wrap gallery" id="gallery" aria-label="${fair?'Event photography':'Media placements'}"><div class="ghead">
 <div><p class="eyebrow">${fair?'IATF 2025':'Media placements'}</p><h2>${fair?'Inside the fair':'Out in the world'}<span class="dot">.</span></h2></div>
 ${fair?'':`<div class="filters" role="group" aria-label="Filter work">${filters.map((f,i)=>`<button aria-pressed="${!i}" data-filter="${f}">${f}</button>`).join('')}</div>`}</div>
 <div class="photos">${items.map(([n,group,alt],i)=>{
 const slug=(fair?'iatf-':'work-')+String(n).padStart(2,'0')
 return `<a data-photo href="/assets/photos/${slug}.webp" data-group="${group}" ${i>=6?'hidden':''}><img src="/assets/thumbs/${slug}.webp" loading="lazy" alt="${alt}"><span>${plus}</span></a>`
 }).join('')}</div>
 <div class="more"><button class="btn outline" data-more>View all ${items.length} photos ${plus}</button></div></section>
 <dialog id="lightbox" aria-label="Image viewer"><div class="viewer"><button data-close aria-label="Close gallery">${closeIcon}</button><img id="large" alt=""><div class="caption"><span aria-live="polite"></span><small></small></div><button data-prev aria-label="Previous photo">${chevron}</button><button data-next aria-label="Next photo">${chevron}</button></div></dialog>`
}
function brands(){
 return `<section class="clients" id="clients"><div class="wrap"><h2>Brands we’ve worked with<span class="dot">.</span></h2>
 <div class="logos">${clients.map(([name,path])=>`<div><img src="/assets/clients/${path}" alt="${name}" loading="lazy"></div>`).join('')}</div></div></section>`
}
function about(){
 return `<section id="about" class="wrap about"><div><p class="eyebrow">About Relativ Connect</p>
 <h2>From Joburg to the rest of Africa<span class="dot">.</span></h2></div>
 <div><p class="lead">We’re a Johannesburg-based marketing and communications agency. Our strategists, designers, photographers and filmmakers work together from the first brief to the final cut.</p>
 <p>We plan media and manage campaigns across Africa, adapting the language, imagery and channels to each market. Our in-house production team brings photography, film and generative AI into the same creative process.</p></div></section>${partner()}`
}
function partner(){
 return `<section id="mother-agency" class="wrap partner"><img src="/assets/relativ-media-logo.png" loading="lazy" alt="Relativ Media"><p>Our parent company, Relativ Media, gives us direct access to <strong>900+ digital and static out-of-home advertising sites</strong>. We can plan your outdoor campaign alongside broadcast, search and social media.</p><a class="link" href="https://www.relativmedia.co.za/" target="_blank" rel="noopener">Visit Relativ Media</a></section>`
}


function contact(index=-1) {
 const s=services[index],media=index===2?'solutions':'hello';
 return `<section id="contact" class="contact"><div class="wrap contactgrid"><div>
 <h2>Let’s talk<span class="dot">.</span></h2>
 <p class="lead">${s?s.brief:'What are you working on? Tell us a little about your audience, your timing and what you want to achieve.'}</p>
 <a class="email" data-email href="mailto:${media}@relativconnect.com">${media}@relativconnect.com</a>
 ${index===2?'<p class="tel"><a href="tel:+27111234567">+27 (0) 11 123 4567</a></p>':''}</div>
 <form id="brief" action="mailto:${media}@relativconnect.com" method="post" enctype="text/plain">
 <div class="fields"><label>Your name<input autocomplete="name" name="name" maxlength="85" required></label>
 <label>Email address<input type="email" autocomplete="email" name="email" maxlength="130" required></label></div>
 <div class="fields"><label>Company (optional)<input autocomplete="organization" name="company" maxlength="110"></label>
 <label>Interested in<span class="select"><select name="service">
 <option value="General enquiry">Let’s discuss</option>${services.map((service,i)=>`<option ${i===index?'selected':''}>${service.full}</option>`).join('')}</select>${chevron}</span></label></div>
 <label id="focus" ${index===0?'':'hidden'}>Strategy focus<span class="select"><select name="focus"><option>General strategy</option><option>Market expansion</option><option>Infrastructure scaling</option><option>Strategic rebrand</option></select>${chevron}</span></label>
 <label>Tell us about your project<textarea name="message" rows="3" maxlength="1200" required></textarea></label>
 <div class="form-actions"><button type="submit" class="btn light">Create email</button><button class="copy" type="button">Copy brief</button></div>
 <p class="note" role="status">Review and send the brief in your email app.</p>
 </form></div></section>`
}
const footer=`<footer><div class="wrap bottom"><a class="logo" href="/">${wordmark}</a><small>© 2026 Relativ Connect (Pty) Ltd</small><a href="/privacy-policy/">Privacy policy</a><a href="/terms-of-service/">Terms of service</a><a href="#top">Back to top</a></div></footer>`;
const reel=`<dialog id="reel" aria-label="Relativ Connect showreel"><div class="movie">
 <button data-close aria-label="Close showreel">${closeIcon}</button>
 <video preload="none" controls playsinline aria-label="Relativ Connect, 24-second campaign montage with instrumental music" aria-describedby="film-text" poster="/assets/photos/iatf-casestudy.webp">
 <source src="/assets/relativ-reel.mp4" type="video/mp4">
 <track default kind="captions" srclang="en" label="English" src="/assets/reel.vtt">
 </video><div class="moviefoot"><span>Relativ Connect &nbsp; / &nbsp; Showreel</span><a href="/assets/relativ-reel.mp4" download>Download film</a></div>
 <p id="film-text" class="sr">Connecting brands and people. An instrumental soundtrack accompanies photos of digital displays, outdoor campaigns, branded vehicles and the Intra-African Trade Fair.</p></div></dialog>`
const dot='<span class="dot">.</span>';
function detail(i){
 const s=services[i]
 return `<section class="wrap intro ${s.theme}"><div><a class="link" href="/#capabilities">All services</a>
 <h1>${s.full.replace('Marketing & communications','Marketing &<br>communications')}${dot}</h1>
 <p class="lead">${s.intro}</p>
 <a class="btn dark" href="#contact">Discuss a project ${bubble}</a></div>
 ${illustration(i)}</section>
 <section class="deliver ${s.theme}"><div class="wrap delivery">
 <div><h2>What we do${dot}</h2><p>${s.example}</p>
 ${i===0?'<img loading="lazy" width="512" height="512" src="/assets/photos/StrategyPage.webp" alt="Architectural perspective through a courtyard">':''}
 </div><div class="details">${s.list.map(([title,body],j)=>`<details id="${anchor(title)}" ${j?'':'open'}><summary>${title}${plus}</summary><p>${body}</p></details>`).join('')}</div></div></section>
 ${i===1?`<section class="wrap approach"><h2>How we work${dot}</h2><ol>${processSteps.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol><p class="lead">Your team has one point of contact for internal communications, brand campaigns and in-house production. We plan every channel together and measure the return against your objectives.</p></section>`:''}
 ${i===2?gallery():''}${[1,2].includes(i)?partner():''}
 <div class="wrap related"><div><p class="eyebrow">See our work</p><h2>IATF 2025${dot}</h2></div><a class="btn outline" href="/case-study/">Read the case study</a></div>
 ${band()}${contact(i)}`
}
function caseStudy(){
 return `<section class="wrap caseintro"><p class="eyebrow">Case study &nbsp; / &nbsp; IATF 2025</p>
 <h1>One trade fair.<br>55 African countries${dot}</h1>
 <p class="lead">As lead marketing agency for the 2025 Intra-African Trade Fair in Algiers, we set out to reach business leaders, policymakers and the public across the continent.</p>
 </section><img class="panorama" fetchpriority="high" alt="IATF 2025 main conference stage" src="/assets/photos/iatf-casestudy.webp">
 <section class="case results"><div class="wrap"><h2>The fair in numbers${dot}</h2>${metrics(true)}</div></section>
 <section class="wrap delivery methods"><div><h2>The campaign${dot}</h2><p>Our brief covered both business and consumer audiences. We combined international broadcast and editorial partnerships with regional messaging and digital airport advertising.</p></div>
 <div class="details"><article><h3>Broadcast</h3><p>We placed the campaign on CNN Africa, BBC News and Al Jazeera to reach audiences on the continent and abroad.</p></article>
 <article><h3>Press partnerships</h3><p>We worked with Forbes Afrique and The Guardian to reach senior executives and policymakers through print and editorial partnerships.</p></article>
 <article><h3>Local coordination</h3><p>Across all 55 African countries, we adapted the campaign to local languages and cultural contexts while keeping the fair’s message consistent.</p></article></div></section>
 ${gallery(true)}${contact()}`
}
function legal(path,title){
 return `<article class="wrap legal"><h1>${title}${dot}</h1><p>Updated March 2026 · Relativ Connect (Pty) Ltd</p>${read('source/'+path+'.html','utf8')}</article>`
}
const routes=[];
function page(slug,title,desc,main,idx=-1){
 const home=slug==='',link=site+'/'+(slug?slug+'/':'');
 const org={'@type':'Organization',name:'Relativ Connect',legalName:'Relativ Connect (Pty) Ltd',url:site+'/',logo:site+'/assets/logo.png',parentOrganization:{'@type':'Organization',name:'Relativ Media',url:'https://www.relativmedia.co.za/'},email:'hello@relativconnect.com',address:{'@type':'PostalAddress',addressLocality:'Johannesburg',addressRegion:'Gauteng',addressCountry:'ZA'}};
 const json=idx===-1?org:{'@type':'Service',name:services[idx].full,provider:org,description:desc,url:link,areaServed:'Africa'};
 const html=`<!doctype html><html lang="en-ZA"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Relativ Connect</title>
 <meta name="description" content="${desc}"><meta name="theme-color" content="#f8f8f4">
 <meta property="og:title" content="${title} | Relativ Connect"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:locale" content="en_ZA"><meta property="og:url" content="${link}"><meta property="og:image" content="${site}/assets/${slug==='case-study'?'photos/iatf-casestudy.webp':'joburg.webp'}">
 <link rel="canonical" href="${link}"><link rel="icon" href="/assets/mark.svg"><link rel="preload" href="/assets/fonts/sans.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="/main.css"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...json})}</script><script src="/main.js" defer></script>
 </head><body data-page="${slug||'home'}">${header(home,slug==='privacy-policy'||slug==='terms-of-service')}<main id="main">${main}</main>${footer}${home?reel:''}</body></html>`;
 mkdir('dist/'+slug,{recursive:true});write('dist/'+(slug?slug+'/':'')+'index.html',html);
 routes.push(link);
}
page('','Full-service marketing agency in Johannesburg','Explore marketing strategy, communications, media placement and generative AI for brands across Africa. Meet the Johannesburg team behind the IATF 2025 campaign.',hero()+explorer()+showcase()+gallery()+brands()+about()+contact());
services.forEach((s,i)=>page(s.slug,s.full,s.intro,detail(i),i));
page('case-study','IATF 2025 case study','How Relativ Connect led a campaign across 55 African countries for the Intra-African Trade Fair.',caseStudy());
for (const [slug,name] of [['privacy-policy','Privacy Policy'],['terms-of-service','Terms of Service']])page(slug,name,`${name} for Relativ Connect (Pty) Ltd, Johannesburg, South Africa.`,legal(slug,name));
mkdir('dist/design-creative',{recursive:true});
write('dist/design-creative/index.html',read('dist/media-placement/index.html','utf8'));
write('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(r=>`<url><loc>${r}</loc></url>`).join('')}</urlset>`);
write('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
write('dist/assets/mark.svg',`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#2647ae" d="M9 8h31v35H9z"/><path fill="#32a950" d="M1 28h21v23H1z"/><path fill="#ffc420" d="M18 45h16v17H18z"/><path fill="#e54327" d="M35 30h22v24H35z"/><path stroke="white" stroke-width="3" fill="#111" d="M21 13h14v5q5-8 18-7v15q-17-2-17 10v10H21z"/></svg>`);
write('dist/assets/reel.vtt','WEBVTT\n\n00:00:00.000 --> 00:00:02.500\n[Upbeat instrumental music]\n');

