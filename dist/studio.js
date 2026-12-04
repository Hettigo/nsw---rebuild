const products = [
  ['coLab', 'Collaboration', 'Keep project decisions beside the work they shape.', 'A team can trace a task back to its milestone, discussion and signed decision. Guests can join an individual project.', 'colab'],
  ['NSQR', 'QR tools', 'Change where a printed QR code takes people.', 'Edit the destination of a branded code and review when, where and how people scan it.', 'nsqr'],
  ['Vault', 'File security', 'Encrypt a file before it leaves your device.', 'Vault stores encrypted files and manifests. Access policies govern how a team shares its files.', 'vault'],
  ['Presence', 'Attendance', 'Watch a register fill as people arrive.', 'QR check-ins update a session roster as attendees enter. Organisers can export the record for a session or date range.'],
  ['Lipd Hub', 'Health research', 'Connect lipid patterns with referral decisions.', 'A workspace for reviewing lipid metabolism patterns, coordinating referrals and preparing data for research.'],
  ['AES', 'Educational assessment', 'Read an essay alongside structured feedback.', 'AI-assisted scoring helps educators review written work at scale and give students consistent feedback.']
];
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const slug = i => products[i][0].toLowerCase().replaceAll(' ', '-');
const presentation = {
  colab: {
    image: 'media/colab-studio.webp',
    caption: 'CoLab brings everything your team needs to manage a project into one workspace. Plan milestones, assign tasks, and track progress with help from a built-in AI project assistant. Hold meetings, chat with teammates, take notes, and store files alongside the work they belong to.'
  },
  nsqr: {
    caption: 'Change where a printed QR code sends people and track scans by day, country, and device.'
  },
  vault: {
    image: 'media/vault-platter.webp',
    backdrop: 'vault-disk-template',
    caption: 'Vault encrypts files on your device before storing them online. Set rules for who can access each file.'
  },
  presence: {
    caption: 'Presence tracks attendance in real time through QR check-ins. Control who can check in and export attendance records.'
  },
  'lipd-hub': {
    image: 'media/lipd-hub-monitor.webp?v=3',
    backdrop: 'lipid-monitor-template',
    tagline: 'A clearer view of lipid data',
    caption: 'Lipd Hub helps healthcare teams spot patterns in cholesterol and other lipid test results, manage referrals, and export research data.'
  },
  aes: {
    caption: 'AES uses AI to score essays and give students feedback on argument, structure, and grammar.'
  }
};
const image = i => presentation[slug(i)]?.image ?? 'media/' + i + '.jpg';
const touchPrimary = matchMedia('(hover: none)');
let selected = 0, page = '', expanded = false, timer, transition = 0, effect = 0;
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
  row.onclick = event => {
    if (page !== 'products' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const touch = event.pointerType === 'touch' || event.pointerType === 'pen'
      || (!event.pointerType && event.detail > 0 && touchPrimary.matches);
    if (touch) {
      event.preventDefault();
      select(i);
    }
  };
  $('rows').append(row);
  $('roster').append(makeLink(i,'pair','<span>'+name+'</span><span>'+category+'</span>'));
});

for (const productSlug of ['vault', 'lipd-hub', 'nsqr', 'presence', 'aes']) {
  const i = products.findIndex((_, index) => slug(index) === productSlug);
  const [name, category] = products[i];
  const thumbnail = '<img alt="" src="'+image(i)+'"><span>'+name+' / '+category+'</span>';
  $('thumbnails').append(makeLink(i,'thumb',thumbnail));
}
const menuPreview = $('menuPreview');
for (const item of document.querySelectorAll('#thumbnails a, .spotlight, .strip a')) {
  const link = item.matches('a') ? item : item.querySelector('a');
  const productSlug = link.hash.slice(3);
  item.addEventListener('pointerenter', event => {
    if (!expanded || event.pointerType === 'touch') return;
    menuPreview.querySelector('strong').textContent = productSlug === 'colab'
      ? 'Featuring · CoLab' : item.querySelector('span').textContent.split(' / ')[0];
    menuPreview.querySelector('p').textContent = presentation[productSlug].caption;
    menuPreview.hidden = false;
  });
  item.addEventListener('pointerleave', () => { menuPreview.hidden = true; });
}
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
const textIndexes = {
  research: {
    title: 'Research index',
    entries: [
      {
        title: 'Aligning large language models for clinical tasks',
        authors: 'Supun Manathunga and Isuru Hettigoda',
        summary: [
          'How much additional training does a language model need to answer medical exam questions? The researchers developed expand–guess–refine, a method that combines training on instructions with examples and reasoning prompts supplied when the model answers a question.',
          'The approach was designed to limit the amount of training data and the number of model parameters that need updating. In a preliminary test, the model answered 70.63% of questions correctly on a subset of the US Medical Licensing Examination dataset.'
        ],
        publication: 'arXiv',
        url: 'https://arxiv.org/abs/2309.02884',
        fullTitle: "Aligning large language models for clinical tasks",
        kind: "Preprint",
        date: "September 2023",
        reference: "arXiv:2309.02884",
        related: "Clinical AI alignment",
        findings: [["USMLE subset accuracy", "70.63%"]]
      },
      {
        title: 'AI-assisted scoring for short-answer questions',
        authors: 'H. M. T. W. Seneviratne and S. S. Manathunga',
        summary: [
          'The researchers tested whether GPT-4 could grade short written answers from a pharmacology course using the same criteria as the examiners. They supplied model answers and a marking rubric. The tool identified relevant parts of each response, assigned marks and gave feedback. Its final mark was the average of five runs.',
          'Across 30 answers, the model’s scores correlated with scores from two independent examiners at 0.93 and 0.96. The evaluation covered a single course.'
        ],
        publication: 'BMC Medical Education',
        url: 'https://link.springer.com/article/10.1186/s12909-025-07718-2',
        fullTitle: "Artificial intelligence assisted automated short answer question scoring tool shows high correlation with human examiner markings",
        kind: "Peer-reviewed article",
        date: "5 August 2025",
        reference: "10.1186/s12909-025-07718-2",
        related: "AES",
        issue: "25(1), 1146",
        institution: "University of Peradeniya",
        findings: [["Correlation with examiner 1", "0.93"], ["Correlation with examiner 2", "0.96"]]
      },
      {
        title: 'Retrieval and summarisation in medical education',
        authors: 'S. S. Manathunga and Y. A. Illangasekara',
        summary: [
          'This paper examines how educators can give a language model access to a chosen set of teaching materials. When a student asks a question, a retrieval system finds relevant passages and supplies them to the model. Educators can update the source collection without retraining the model.',
          'They also propose a method for summarising large, unstructured documents. It represents passages numerically, selects examples that reflect the content of the document, and uses those extracts to generate a shorter account.'
        ],
        publication: 'arXiv',
        url: 'https://arxiv.org/abs/2308.00479',
        fullTitle: "Retrieval augmented generation and representative vector summarization for large unstructured textual data in medical education",
        kind: "Preprint",
        date: "August 2023",
        reference: "arXiv:2308.00479",
        related: "Retrieval-augmented generation",
        findings: [["Build time", "Index document passages"], ["Query time", "Retrieve relevant passages"]]
      },
      {
        title: 'Sisu Athwala: Personalised feedback for medical students',
        authors: 'Thilanka Seneviratne, Supun Manathunga, Wathsala Idirisingha, Kosala Somaratne, Kosala Marambe and Udaya Dangahadeniya',
        summary: [
          'Sisu Athwala gives medical students individual feedback as they prepare for multiple-choice exams. It used a curated knowledge base and students’ self-evaluations to tailor guidance on exam questions, study habits and stress management.',
          'All 15 expert mentors who evaluated the tool agreed it identified strengths and areas to improve. In the student survey, 92% found its stress-management guidance helpful.'
        ],
        publication: 'PLOS ONE',
        url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0336154',
        fullTitle: "Artificial intelligence based personalized student feedback system 'Sisu Athwala' to enhance exam performance of medical undergraduates",
        kind: "Peer-reviewed article",
        date: "4 December 2025",
        reference: "10.1371/journal.pone.0336154",
        related: "Retrieval-augmented generation",
        issue: "20(12), e0336154",
        institution: "University of Peradeniya",
        findings: [["Identified strengths and weaknesses", "100%"], ["Provided actionable plans", "90%"], ["Found stress guidance helpful", "92%"], ["Found study guidance useful", "60%"]],
        sample: "15 expert counsellors evaluated the feedback. 25 students reported on its usefulness."
      }
    ]
  },
  information: {
    title: 'Connect'
  },
  'in-development': {
    title: 'In development'
  }
};
const stackedIndex = matchMedia('(max-width: 760px)');
let selectedPaper = 0;

function renderPaperDetails(paper) {
  $('paperKind').textContent = paper.kind;
  const fields = [
    ['Publication', [paper.publication, paper.issue].filter(Boolean).join(' · ')],
    [paper.kind === 'Preprint' ? 'Submitted' : 'Published', paper.date],
    ['Institution', paper.institution],
    [paper.kind === 'Preprint' ? 'arXiv ID' : 'DOI', paper.reference]
  ];
  $('paperMetadata').replaceChildren(...fields.filter(([, value]) => value).map(([label, value]) => {
    const group = document.createElement('div');
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = value;
    group.append(term, detail);
    return group;
  }));
  $('paperResultsHeading').textContent = paper.reference === 'arXiv:2308.00479' ? 'Method' : 'Reported study results';
  $('paperResults').replaceChildren(...paper.findings.map(([label, value]) => {
    const row = document.createElement('li');
    const result = document.createElement('strong');
    result.textContent = value;
    row.append(label, result);
    return row;
  }));
  $('paperSample').textContent = paper.sample ?? '';
  $('paperRelated').textContent = (paper.related === 'AES' ? 'Related product · ' : 'Related capability · ') + paper.related;
}

function renderTextIndex(index) {
  const preview = $('indexPreview');
  const summaryText = $('indexPreviewSummary');
  const source = $('indexPreviewLink');
  let active = -1;
  const rows = index.entries.map((entry, i) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'row index-row';
    row.textContent = entry.title;
    row.setAttribute('aria-controls', 'indexPreview');
    row.setAttribute('aria-pressed', 'false');
    row.onpointerenter = event => {
      if (event.pointerType === 'mouse' && !stackedIndex.matches) selectEntry(i);
    };
    row.onfocus = () => selectEntry(i);
    row.onclick = () => {
      selectEntry(i);
      if (stackedIndex.matches) {
        preview.focus({preventScroll: true});
        preview.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth', block: 'start'});
      }
    };
    return row;
  });

  function selectEntry(i) {
    if (active === i) return;
    if (active >= 0) {
      rows[active].classList.remove('active');
      rows[active].setAttribute('aria-pressed', 'false');
    }
    active = i;
    if (index === textIndexes.research) selectedPaper = i;
    rows[i].classList.toggle('active', rows.length > 1);
    rows[i].setAttribute('aria-pressed', 'true');
    const {title, authors, summary, url, publication} = index.entries[i];
    preview.setAttribute('aria-label', title);
    $('paperTitle').hidden = !publication;
    $('paperTitle').textContent = index.entries[i].fullTitle ?? title;
    if (publication) renderPaperDetails(index.entries[i]);
    const mark = $('paperMark');
    mark.hidden = !publication;
    mark.dataset.publication = publication ?? '';
    mark.setAttribute('aria-label', publication ?? '');
    $('indexPreviewAuthors').textContent = authors ?? '';
    $('indexPreviewAuthors').hidden = !authors;
    summaryText.replaceChildren(...summary.map(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    $('indexPreviewSource').hidden = !url;
    if (url) source.href = url;
    else source.removeAttribute('href');
    preview.scrollTop = 0;
  }

  $('indexRows').replaceChildren(...rows);
  selectEntry(index === textIndexes.research ? selectedPaper : 0);
}
function schedule() {
  clearTimeout(timer);
  binaryRain.update(page === 'information', !paused && !expanded && !document.hidden);
  const running = page==='home' && !expanded && !paused && !hovering && !document.hidden;
  [...$('rows').children].forEach((el,i)=>el.classList.toggle('running',running && i===selected));
  if(running) timer=setTimeout(()=>select((selected+1)%products.length),8000);
  const selectedSlug = slug(selected);
  const showingProduct = ['home', 'products', 'p/' + selectedSlug].includes(page);
  const showingLipidReports = selectedSlug === 'lipd-hub' && showingProduct;
  const showingVaultTransfer = selectedSlug === 'vault' && showingProduct;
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
  const productSlug = slug(i);
  const {caption, tagline} = presentation[productSlug];
  const feature=$('feature');
  feature.href='#p/'+productSlug;
  feature.querySelector('strong').textContent=products[i][0];
  feature.querySelector('span').textContent = productSlug === 'colab' ? caption : tagline ?? products[i][2];
  const description = $('productDescription');
  if (description.textContent !== caption) description.textContent = caption;
  const openProduct = $('openProduct');
  openProduct.href = feature.hash;
  openProduct.setAttribute('aria-label', 'Open ' + products[i][0]);
}
function select(i) {
  present(i);
  selected=i;
  [...$('backdrops').children].forEach((el,n)=>el.classList.toggle('on',i===n));
  [...$('rows').children].forEach((row, n) => {
    const active = i === n;
    row.classList.toggle('active', active);
    if (active) row.setAttribute('aria-current', 'true');
    else row.removeAttribute('aria-current');
  });
  schedule();
}
$('rows').onpointerleave = $('rows').onfocusout = () => {hovering=false;schedule()};
let wheelTravel = 0;
let lastProductWheel = -Infinity;
let lastProductStep = -Infinity;
let lastProductDirection = 0;

$('scene').addEventListener('wheel', event => {
  if (page !== 'products' || !event.target.closest('#listing, #productPreview') || event.ctrlKey) return;
  const {deltaMode, deltaX, deltaY, timeStamp} = event;
  if (!deltaY || Math.abs(deltaX) > Math.abs(deltaY)) return;
  const direction = Math.sign(deltaY);
  const next = selected + direction;
  if (next < 0 || next >= products.length) {
    wheelTravel = 0;
    return;
  }
  event.preventDefault();
  if (timeStamp - lastProductWheel > 180 || Math.sign(wheelTravel) !== direction) wheelTravel = 0;
  lastProductWheel = timeStamp;
  if (direction === lastProductDirection && timeStamp - lastProductStep < 180) return;
  wheelTravel += deltaMode === 0 ? deltaY : direction * 40;
  if (Math.abs(wheelTravel) < 38) return;
  wheelTravel = 0;
  lastProductStep = timeStamp;
  lastProductDirection = direction;
  select(next);
}, {passive: false});

function sitemap(open) {
  $('sitemap').hidden=!open;
  $('mobileMenu').setAttribute('aria-expanded',String(open));
}
$('mobileMenu').onclick=()=>{const open=$('sitemap').hidden;menu(false);sitemap(open)};
function menu(open) {
  sitemap(false);
  if (open) cancelHold();
  menuPreview.hidden = true;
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
function productHero(i) {
  const [name,category]=products[i];
  const tagline = presentation[slug(i)]?.tagline;
  const heroTagline = tagline ? '<p class="productTagline">' + tagline + '</p>' : '';
  return '<div class="caseHero productHero"><div><small>'+category+'</small><h1>'+name+'</h1>'+heroTagline+'<button class="viewStudy">Explore workflow</button></div></div>';
}
function caseContent(i) {
  const [name,,title,story,path]=products[i];
  return productHero(i) + '<article class="caseBody"><small>About '+name+'</small><h2>'+title+'</h2><p>'+story+'</p><a href="https://www.neurasense.io/'+(path||'products')+'">Explore product</a><a href="#p/'+slug((i+1)%products.length)+'">Next product</a><a href="#products">Product index</a></article>';
}
let colabLayoutObserver;
async function render() {
  const token=++transition;
  const route = location.hash.slice(1) || 'home';
  const showColabPricing = route === 'p/colab/pricing';
  const target = showColabPricing ? 'p/colab' : route;
  const tuning = target === tuningTarget;
  tuningTarget = undefined;
  cancelHold();
  menu(false);
  const animate=page && target !== 'products' && !tuning && !reduced.matches && innerWidth>760;
  if(animate){
    const exit=$('scene').animate([{opacity:1},{opacity:0,filter:'blur(14px)',transform:'translateY(-14px)'}],{duration:520,easing:'ease-in',fill:'forwards'});
    await exit.finished;exit.cancel();
  }
  if(token!==transition)return;
  page=target==='gallery'?'research':target;
  const i=products.findIndex((_,n)=>target==='p/'+slug(n));
  const reading = i >= 0;
  const colabPage = target === 'p/colab';
  const productIndex = page === 'products';
  const textIndex = Object.hasOwn(textIndexes, page) ? textIndexes[page] : null;
  document.body.classList.toggle('research',page==='research');
  document.body.classList.toggle('development', page === 'in-development');
  document.body.classList.toggle('catalogue', productIndex || Boolean(textIndex));
  document.body.classList.toggle('product-index', productIndex);
  document.body.classList.toggle('text-index', Boolean(textIndex));
  const contactPage = page === 'information';
  const developmentPage = page === 'in-development';
  $('developmentPage').hidden = !developmentPage;
  $('contactCard').hidden = !contactPage;
  $('connectProfiles').hidden = !contactPage;
  if (contactPage) $('studioContact').open = true;
  $('indexPreview').querySelector('.indexPreview-card').hidden = contactPage;
  $('listing').hidden = reading || developmentPage || contactPage;
  $('rows').hidden = Boolean(textIndex);
  $('indexRows').hidden = !textIndex || contactPage;
  $('indexPreview').hidden = !textIndex || developmentPage || contactPage;
  $('productPreview').hidden = !productIndex;
  $('backdrops').hidden = Boolean(textIndex);
  $('feature').hidden=page!=='home';
  $('detail').hidden=!reading;
  $('mode').hidden=reading || productIndex || (Boolean(textIndex) && page !== 'research');
  $('modeLabel').textContent = page === 'research' ? 'Hold for index' : 'Hold for Researches';
  $('mode').setAttribute('aria-label', page === 'research' ? 'Return to selected products' : 'Open Research');
  $('listTitle').textContent = textIndex?.title ?? (page === 'products' ? 'Product index' : 'Selected products');
  for (const link of $('shell').querySelectorAll('.mast nav a, #sitemap a')) {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (textIndex && !contactPage && !developmentPage) renderTextIndex(textIndex);
  $('scene').scrollTop = 0;
  const detail = $('detail');
  detail.onscroll = null;
  colabLayoutObserver?.disconnect();
  $('shell').style.removeProperty('--colab-card-offset');
  document.body.classList.remove('colab-content-open');
  if (reading) select(i);
  if (colabPage) {
    const frame = document.createElement('iframe');
    frame.className = 'colab-product';
    frame.title = 'coLab product page';
    frame.src = showColabPricing ? 'colab/index.html#pricing' : 'colab/index.html';
    detail.innerHTML = productHero(i);
    detail.append(frame);
    const shell = $('shell');
    const card = shell.querySelector('.primary');
    function alignCard() {
      const overviewTop = frame.offsetTop - detail.scrollTop;
      const restingBottom = card.offsetTop + card.offsetHeight;
      const offset = Math.min(0, Math.max(0, overviewTop) - restingBottom);
      shell.style.setProperty('--colab-card-offset', offset + 'px');
      document.body.classList.toggle('colab-content-open', overviewTop <= 0);
    }
    detail.onscroll = alignCard;
    colabLayoutObserver = new ResizeObserver(alignCard);
    colabLayoutObserver.observe(card);
    colabLayoutObserver.observe(detail);
    alignCard();
    detail.querySelector('.viewStudy').onclick = () => {
      detail.scrollTo({top: frame.offsetTop, behavior: reduced.matches ? 'instant' : 'smooth'});
      frame.focus({preventScroll:true});
    };
  } else if (reading) {
    detail.innerHTML = caseContent(i);
    detail.querySelector('.caseBody h2').after(studyPanel(i));
  } else {
    detail.replaceChildren();
  }
  const trigger=$('detail').querySelector('.viewStudy');
  if(trigger && !colabPage) trigger.onclick=()=>{const section=$('detail').querySelector('.caseBody');section.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});section.querySelector('button').focus({preventScroll:true})};
  detail.scrollTop = 0;
  document.title = ((i >= 0 ? products[i][0] : textIndex?.title ?? (page === 'home' ? 'Product Studio' : page)) + ' — Neurasense').toUpperCase();
  if(animate)$('scene').animate([{opacity:0,filter:'blur(14px)',transform:'translateY(22px)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:950,easing:'cubic-bezier(.2,.8,.2,1)'});
  if (tuning && !paused && !reduced.matches) {
    $('crtTuning').animate([
      {opacity: 0},
      {opacity: .65, offset: .18},
      {opacity: 0}
    ], {duration: 150});
  }
  hovering=false;schedule();
}
const mode = $('mode');
const holdDuration = 750;
mode.style.setProperty('--hold-duration', holdDuration + 'ms');
let holdTimer, holdPointer, tuningTarget;

function toggleView() {
  mode.classList.add('tuned');
  setTimeout(() => mode.classList.remove('tuned'), 180);
  tuningTarget = page === 'research' ? 'home' : 'research';
  location.hash = tuningTarget;
}

function cancelHold() {
  clearTimeout(holdTimer);
  holdPointer = undefined;
  mode.classList.remove('holding');
}

mode.onpointerdown = event => {
  if (event.button !== 0 || holdPointer !== undefined) return;
  holdPointer = event.pointerId;
  mode.setPointerCapture(holdPointer);
  mode.classList.add('holding');
  holdTimer = setTimeout(() => {
    cancelHold();
    toggleView();
  }, holdDuration);
};

mode.onpointerup = mode.onpointercancel = mode.onlostpointercapture = event => {
  if (event.pointerId === holdPointer) cancelHold();
};
mode.onclick = event => {
  if (event.detail === 0) toggleView();
};
window.addEventListener('blur', cancelHold);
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


const connectRequest = $('connectRequest');
connectRequest.addEventListener('submit', async event => {
  event.preventDefault();
  const button = connectRequest.querySelector('button');
  if (button.disabled) return;
  button.disabled = true;
  const status = $('requestStatus');
  status.textContent = 'Sending…';
  const payload = {
    name: $('requestName').value.trim(),
    email: $('requestEmail').value.trim(),
    subject: $('requestSubject').value.trim(),
    message: $('requestMessage').value.trim()
  };
  try {
    const response = await fetch('/api/contact', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || result.ok !== true) throw new Error(result.error || 'Could not send.');
    status.textContent = 'Message received.';
    connectRequest.reset();
  } catch (error) {
    status.textContent = 'Could not confirm delivery. Your message is still here.';
  } finally {
    button.disabled = false;
  }
});
