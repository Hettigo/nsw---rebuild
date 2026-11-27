const products = [
  ['coLab', 'Collaboration', 'Keep project decisions beside the work they shape.', 'A team can trace a task back to its milestone, discussion and signed decision. Guests can join an individual project.', 'colab'],
  ['NSQR', 'Campaign tools', 'Change where a printed QR code takes people.', 'Edit the destination of a branded code and review when, where and how people scan it.', 'nsqr'],
  ['Vault', 'File security', 'Encrypt a file before it leaves your device.', 'Vault stores encrypted files and manifests. Access policies govern how a team shares its files.', 'vault'],
  ['Presence', 'Attendance', 'Watch a register fill as people arrive.', 'QR check-ins update a session roster as attendees enter. Organisers can export the record for a session or date range.'],
  ['Lipd Hub', 'Health research', 'Connect lipid patterns with referral decisions.', 'A workspace for reviewing lipid metabolism patterns, coordinating referrals and preparing data for research.'],
  ['AES', 'Assessment', 'Read an essay alongside structured feedback.', 'AI-assisted scoring helps educators review written work at scale and give students consistent feedback.']
];
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const slug = i => products[i][0].toLowerCase().replaceAll(' ', '-');
const presentation = {
  colab: {
    image: 'media/colab-studio.webp'
  },
  vault: {
    image: 'media/vault-platter.webp',
    backdrop: 'vault-disk-template'
  },
  'lipd-hub': {
    image: 'media/lipd-hub-monitor.webp?v=3',
    backdrop: 'lipid-monitor-template',
    tagline: 'A clearer view of lipid data'
  }
};
const image = i => presentation[slug(i)]?.image ?? 'media/' + i + '.jpg';
let selected = 0, page = '', expanded = false, timer, hold, transition = 0, effect = 0;
let paused = reduced.matches, hovering = false;
function makeLink(i, className, markup) {
  const link = document.createElement('a');
  link.href = '#p/' + slug(i);
  link.className = className;
  link.innerHTML = markup;
  return link;
}
products.forEach(([name, category], i) => {
  const productSlug = slug(i);
  const shot = document.createElement('div');
  shot.className = 'shot shot-' + productSlug;
  const backdrop = presentation[productSlug]?.backdrop;
  if (backdrop) {
    const artwork = $(backdrop).content.cloneNode(true);
    artwork.querySelector('img').src = image(i);
    shot.append(artwork);
  } else {
    shot.style.backgroundImage = 'url("' + image(i) + '")';
  }
  $('backdrops').append(shot);
  const row = makeLink(i, 'row', '<span>'+name+'</span><span>'+category+'</span><span>Live</span>');
  row.onpointerenter = event => { if(event.pointerType === 'mouse'){hovering=true;select(i);} };
  row.onfocus = () => { hovering=true;select(i); };
  $('rows').append(row);
  $('roster').append(makeLink(i,'pair','<span>'+name+'</span><span>'+category+'</span>'));
  const thumbnail = '<img alt="" src="'+image(i)+'"><span>'+name+' / '+category+'</span>';
  $('thumbnails').append(makeLink(i,'thumb',thumbnail));

});
const lipidReportRows = $('lipid-report-rows');
const lipidReportPageSize = 12;
const reportNumber = new Intl.NumberFormat('en');
let lipidReportCount = 1248;
let lipidReportTimer;

function lipidReportRow(id) {
  const hdl = 46 + (id * 7) % 20;
  const ldl = 84 + (id * 17) % 55;
  const triglycerides = 90 + (id * 13) % 80;
  const total = Math.round(hdl + ldl + triglycerides / 5);
  const row = document.createElement('tr');
  for (const value of [id, total, ldl, hdl, triglycerides]) {
    const cell = row.insertCell();
    cell.textContent = value;
  }
  return row;
}

function summarizeLipidReports() {
  const count = reportNumber.format(lipidReportCount);
  $('lipid-report-total').textContent = count;
  $('lipid-report-range').textContent = '1–' + lipidReportPageSize + ' of ' + count;
}

for (let offset = 0; offset < lipidReportPageSize; offset++) {
  lipidReportRows.append(lipidReportRow(lipidReportCount - offset));
}
summarizeLipidReports();

function addLipidReport() {
  const row = lipidReportRow(++lipidReportCount);
  lipidReportRows.lastElementChild.remove();
  lipidReportRows.prepend(row);
  summarizeLipidReports();
  if (!reduced.matches) {
    const highlight = [{ backgroundColor: '#4a9f8f48', color: '#b2e0d6' }, { backgroundColor: 'transparent', color: '#719994' }];
    row.animate(highlight, { duration: 720, easing: 'ease-out' });
    $('lipid-report-total').animate(highlight, { duration: 720, easing: 'ease-out' });
  }
}
const publications = [
  ['Sisu Athwala: Personalised feedback for medical students', 'PLOS One · 2025', 'A personalised AI feedback system for medical students preparing for exams.', 'https://doi.org/10.1371/journal.pone.0336154'],
  ['AI-assisted scoring for short-answer questions', 'BMC Medical Education · 2025', 'A study comparing automated rubric-based scoring with human examiner marks.', 'https://doi.org/10.1186/s12909-025-07718-2'],
  ['Aligning language models for clinical tasks', 'arXiv · 2023', 'An alignment method for medical question answering.', 'https://arxiv.org/abs/2309.02884'],
  ['Retrieval and summarisation in medical education', 'arXiv · 2023', 'Methods for retrieving and summarising unstructured medical education material.', 'https://arxiv.org/abs/2308.00479']
];
for (const [title, publication, description, url] of publications) {
  const paper = document.createElement('a');
  paper.className = 'research-paper';
  paper.href = url;
  paper.innerHTML = '<small></small><h2></h2><p></p><span>Read paper</span>';
  paper.querySelector('small').textContent = publication;
  paper.querySelector('h2').textContent = title;
  paper.querySelector('p').textContent = description;
  $('gallery').append(paper);
}
function schedule() {
  clearTimeout(timer);
  const running = page==='home' && !expanded && !paused && !hovering && !document.hidden;
  [...$('rows').children].forEach((el,i)=>el.classList.toggle('running',running && i===selected));
  if(running) timer=setTimeout(()=>select((selected+1)%products.length),8000);
  const selectedSlug = slug(selected);
  const showingProduct = ['home', 'products', 'p/' + selectedSlug].includes(page);
  const showingLipidReports = selectedSlug === 'lipd-hub' && showingProduct;
  const showingVaultTransfer = selectedSlug === 'vault' && showingProduct;
  $('pause').hidden = page !== 'home' && !showingLipidReports && !showingVaultTransfer;
  $('backdrops').classList.toggle('vault-motion', showingVaultTransfer && !expanded && !document.hidden);
  const updateLipidReports = showingLipidReports && !paused && !expanded && !document.hidden;
  if (updateLipidReports && lipidReportTimer === undefined) {
    lipidReportTimer = setInterval(addLipidReport, 2400);
  } else if (!updateLipidReports && lipidReportTimer !== undefined) {
    clearInterval(lipidReportTimer);
    lipidReportTimer = undefined;
  }
}
function present(i){
  const feature=$('feature');
  feature.href='#p/'+slug(i);
  feature.querySelector('strong').textContent=products[i][0];
  feature.querySelector('span').textContent = presentation[slug(i)]?.tagline ?? products[i][2];
}
function select(i) {
  present(i);
  selected=i;
  [...$('backdrops').children].forEach((el,n)=>el.classList.toggle('on',i===n));
  [...$('rows').children].forEach((el,n)=>el.classList.toggle('active',i===n));
  schedule();
}
$('rows').onpointerleave = $('rows').onfocusout = () => {hovering=false;schedule()};
function sitemap(open) {
  $('sitemap').hidden=!open;
  $('mobileMenu').setAttribute('aria-expanded',String(open));
}
$('mobileMenu').onclick=()=>{const open=$('sitemap').hidden;menu(false);sitemap(open)};
function menu(open) {
  sitemap(false);
  expanded=open;
  document.body.classList.toggle('expanded',open);
  $('expand').textContent=open?'Minimize':'Expand';
  $('expand').setAttribute('aria-expanded',String(open));
  for(const id of ['extra','editorial','feed']) $(id).inert=!open;
  $('scene').inert=open;
  document.querySelector('footer').inert=open;
  if(!open) $('shell').scrollTop=0;
  schedule();
}
$('expand').onclick=()=>menu(!expanded);
$('shell').addEventListener('click',event=>{if(event.target.closest('a')) menu(false)});
function caseContent(i) {
  const [name,category,title,story,path]=products[i];
  const tagline = presentation[slug(i)]?.tagline;
  const heroTagline = tagline ? '<p class="productTagline">' + tagline + '</p>' : '';
  return '<div class="caseHero productHero"><div><small>'+category+'</small><h1>'+name+'</h1>'+heroTagline+'<button class="viewStudy">Explore workflow</button></div></div><article class="caseBody"><small>About '+name+'</small><h2>'+title+'</h2><p>'+story+'</p><a href="https://www.neurasense.io/'+(path||'products')+'">Explore product</a><a href="#p/'+slug((i+1)%products.length)+'">Next product</a><a href="#products">Product index</a></article>';
}
async function render() {
  const token=++transition;
  const target=location.hash.slice(1)||'home';
  menu(false);
  const animate=page && !reduced.matches && innerWidth>760;
  if(animate){
    const exit=$('scene').animate([{opacity:1},{opacity:0,filter:'blur(14px)',transform:'translateY(-14px)'}],{duration:520,easing:'ease-in',fill:'forwards'});
    await exit.finished;exit.cancel();
  }
  if(token!==transition)return;
  page=target==='gallery'?'research':target;
  const i=products.findIndex((_,n)=>target==='p/'+slug(n));
  const reading=i>=0 || page==='information';
  document.body.classList.toggle('research',page==='research'); document.body.classList.toggle('catalogue',page==='products');
  document.body.classList.toggle('reading',reading);
  $('listing').hidden=reading || page==='research';
  $('gallery').hidden=page!=='research';
  $('feature').hidden=page!=='home';
  $('detail').hidden=!reading;
  $('mode').hidden=reading || page==='products';
  $('mode').firstElementChild.textContent=page==='research'?'Hold for index':'Hold for Researches';
  $('listTitle').textContent=page==='products'?'Product index':'Selected products';
  if(i>=0){select(i);$('detail').innerHTML=caseContent(i);$('detail').querySelector('.caseBody h2').after(studyPanel(i));}
  if(page==='information') $('detail').innerHTML='<div class="caseHero"><span>Information</span><h1>Neurasense</h1></div><article class="caseBody"><small>The studio</small><h2>Software &amp; research</h2><p>Supun and Isuru build tools for collaboration, research and security. The product studio brings six of those systems together.</p><a href="#products">Explore products</a><a href="https://www.neurasense.io/research">Read the research</a></article>';
  const trigger=$('detail').querySelector('.viewStudy');
  if(trigger) trigger.onclick=()=>{const section=$('detail').querySelector('.caseBody');section.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});section.querySelector('button').focus({preventScroll:true})};
  $('detail').scrollTop=0;
  if(page==='research') $('gallery').scrollLeft=0;
  document.title=(i>=0?products[i][0]:page==='home'?'Product Studio':page)+' — Neurasense';
  if(animate)$('scene').animate([{opacity:0,filter:'blur(14px)',transform:'translateY(22px)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:950,easing:'cubic-bezier(.2,.8,.2,1)'});
  hovering=false;schedule();
}
function toggleView(){location.hash=page==='research'?'home':'research'}
function cancelHold(){clearTimeout(hold);$('mode').classList.remove('holding')}
$('mode').onpointerdown=e=>{if(e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);$('mode').classList.add('holding');hold=setTimeout(()=>{toggleView();cancelHold()},750)};
$('mode').onpointerup=$('mode').onpointercancel=cancelHold;
$('mode').onclick=e=>{if(e.detail===0)toggleView()};
$('gallery').onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('gallery').scrollLeft+=e.deltaY}};
let dragStart, origin, dragged=false;
$('gallery').onpointerdown=e=>{if(e.pointerType!=='mouse')return;dragStart=e.clientX;origin=$('gallery').scrollLeft;dragged=false};
$('gallery').ondragstart=e=>e.preventDefault();
$('gallery').onpointermove=e=>{if(dragStart==null||!e.buttons)return;const delta=e.clientX-dragStart;if(Math.abs(delta)>5){dragged=true;$('gallery').style.scrollSnapType='none';$('gallery').scrollLeft=origin-delta}};
window.addEventListener('pointerup',()=>{dragStart=null;$('gallery').style.scrollSnapType=''});
$('gallery').addEventListener('click',e=>{if(dragged){e.preventDefault();dragged=false}},true);
function effects(){document.body.classList.remove('fx'+effect);effect=(effect+1)%4;document.body.classList.add('fx'+effect);$('effects').textContent=['Esc / effects','FX / silver','FX / scan','FX / tint'][effect]}
$('effects').onclick=effects;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('sitemap').hidden){sitemap(false);$('mobileMenu').focus()}else if(expanded){menu(false);$('expand').focus()}else effects()}});
function motion(){document.body.classList.toggle('paused',paused);$('pause').textContent=paused?'Play motion':'Pause motion';$('pause').setAttribute('aria-pressed',String(paused));schedule()}
$('pause').onclick=()=>{paused=!paused;motion()};
reduced.onchange=()=>{paused=reduced.matches;motion()};
document.addEventListener('visibilitychange',schedule);
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',timeStyle:'medium'});
function tick(){$('clock').textContent=clock.format(new Date())+' SLST'}
tick();setInterval(tick,1000);
const phrases=['Carefully engineered.','Software & research.','Neurasense studio.'];
let phrase=0;
setInterval(()=>{if(paused||expanded||document.hidden)return;const next=phrases[++phrase%phrases.length];let n=0;const id=setInterval(()=>{n+=2;$('phrase').textContent=next.slice(0,n)+next.slice(n).replace(/\S/g,()=>String.fromCharCode(65+Math.floor(Math.random()*26)));if(n>=next.length)clearInterval(id)},32)},6400);
window.addEventListener('hashchange',render);
motion();select(0);render();
