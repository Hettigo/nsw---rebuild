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
    summary: 'coLab brings everything your team needs to manage a project into one workspace.',
    captionDetails: 'Plan milestones, assign tasks, and track progress with help from a built-in AI project assistant. Hold meetings, chat with teammates, take notes, and store files alongside the work they belong to.'
  },
  nsqr: {
    publicPage: 'https://www.neurasense.io/nsqr',
    summary: 'Change where a printed QR code sends people and track scans by day, country, and device.'
  },
  vault: {
    publicPage: 'https://www.neurasense.io/vault',
    image: 'media/vault-platter.webp',
    backdrop: 'vault-disk-template',
    summary: 'Vault encrypts files on your device before storing them online.',
    captionDetails: 'Set rules for who can access each file.'
  },
  presence: {
    summary: 'Presence tracks attendance in real time through QR check-ins.',
    captionDetails: 'Control who can check in and export attendance records.'
  },
  'lipd-hub': {
    image: 'media/lipd-hub-monitor.webp?v=3',
    backdrop: 'lipid-monitor-template',
    tagline: 'A clearer view of lipid data',
    summary: 'Lipd Hub helps healthcare teams spot patterns in cholesterol and other lipid test results, manage referrals, and export research data.'
  },
  aes: {
    purpose: 'We developed AES to help educators score essays consistently and give students feedback on their arguments, structure, and grammar.',
    summary: 'AES uses AI to score essays and give students feedback on argument, structure, and grammar.'
  }
};
const productCaption = ({summary, captionDetails}) => captionDetails ? summary + ' ' + captionDetails : summary;
const image = i => presentation[slug(i)]?.image ?? 'media/' + i + '.jpg';
const productSections = {
  colab: {Overview: 'overview', Workflow: 'communication', Features: 'features', FAQ: 'faq'},
};
const productAccessLinks = {
  colab: 'https://colab.neurasense.io/signup',
  nsqr: 'https://nsqr.neurasense.io/register',
  vault: '#information/access/Vault',
  presence: '#information/access/Presence',
};
const touchPrimary = matchMedia('(hover: none)');
let selected = 0, page = '', expanded = false, timer, transition = 0;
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
    if (productSlug === 'colab') {
      shot.innerHTML = `
        <div class="colab-monitor-image" aria-hidden="true">
          <div class="colab-monitor-chat">
            <strong>Project chat</strong>
            <p><b>Maya</b> The preview is ready.</p>
            <p><b>Sam</b> I left a note on the chart.</p>
            <p><b>Maya</b> Updated. Ready for review.</p>
          </div>
        </div>`;
    }
  }
  $('backdrops').append(shot);
  const row = makeLink(i, 'row', '<span>'+name+'</span><span>'+category+'</span><span>Live</span>');
  row.onpointerenter = event => { if(event.pointerType === 'mouse'){hovering=true;select(i);} };
  row.onfocus = () => { hovering=true;select(i); };
  row.onclick = event => {
    if (mobileCarousel() && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      select(i);
      return;
    }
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
      ? 'Featuring · coLab' : item.querySelector('span').textContent.split(' / ')[0];
    menuPreview.querySelector('p').textContent = productCaption(presentation[productSlug]);
    menuPreview.hidden = false;
  });
  item.addEventListener('pointerleave', () => { menuPreview.hidden = true; });
}
const lipidReportRows = $('lipid-report-rows');
const lipidReportPageSize = 12;
const reportNumber = new Intl.NumberFormat('en');
let lipidReportCount = 1248;
let lipidReportTimer;
let advanceLipidChart;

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
  advanceLipidChart?.();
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
        preview.scrollIntoView({behavior: reduced.matches || effect === 'accessible' ? 'instant' : 'smooth', block: 'start'});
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
const mobileWidth = matchMedia('(max-width:760px)');
const featuredCount = 4;
const mobileCarousel = () => mobileWidth.matches && page === 'home';
function syncCarousel() {
  if (page !== 'home') return;
  $('listTitle').textContent = mobileCarousel() ? 'Featured products' : 'Selected products';
  select(mobileCarousel() && selected >= featuredCount ? 0 : selected);
}
mobileWidth.addEventListener('change', syncCarousel);
mobileWidth.addEventListener("change", () => {
  if (mobileWidth.matches && page === "information") $("studioContact").open = true;
});
document.querySelector('.identity').addEventListener('click', event => {
  if (!mobileWidth.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  $('scene').scrollTop = 0;
  select(0);
});

let swipeStart;
$('feature').addEventListener('touchstart', event => {
  if (!mobileCarousel()) return;
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
  clearTimeout(timer);
}, {passive:true});
$('feature').addEventListener('touchend', event => {
  if (!mobileCarousel()) return;
  const end = event.changedTouches[0];
  const dx = swipeStart ? end.clientX - swipeStart.clientX : 0;
  if (Math.abs(dx)>32 && Math.abs(dx)>Math.abs(end.clientY-swipeStart.clientY)) {
    event.preventDefault();
    select((selected + (dx<0 ? 1 : -1) + featuredCount) % featuredCount);
  } else schedule();
  swipeStart = null;
});
$('feature').addEventListener('touchcancel', () => {
  swipeStart=null;
  if (mobileCarousel()) schedule();
});

function schedule() {
  clearTimeout(timer);
  binaryRain.update(page === 'information', !paused && !expanded && !document.hidden);
  const running = page==='home' && !expanded && !paused && !hovering && !document.hidden;
  [...$('rows').children].forEach((el,i)=>el.classList.toggle('running',running && i===selected));
  if (running) {
    const count = mobileCarousel() ? featuredCount : products.length;
    timer=setTimeout(()=>select((selected+1)%count),8000);
  }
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
  const product = presentation[productSlug];
  const {tagline} = product;
  const caption = productCaption(product);
  const feature=$('feature');
  feature.href='#p/'+productSlug;
  feature.querySelector('strong').textContent=products[i][0];
  feature.querySelector('span').textContent = mobileCarousel() ? product.summary : productSlug === 'colab' ? caption : tagline ?? products[i][2];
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
function hasScrollIntro(product) {
  return product === 'nsqr' || product === 'vault' || product === 'presence' || product === 'lipd-hub';
}

function productHero(i) {
  const [name] = products[i];
  const productSlug = slug(i);
  const {summary, purpose} = presentation[productSlug];
  const displayName = productSlug === 'colab' ? '<bdi class="colab-name">coLab</bdi>' : name;
  let actions = '<span>Scroll to explore <span aria-hidden="true">↓</span></span>';
  if (!hasScrollIntro(productSlug)) {
    actions = `<button class="viewStudy">Explore ${displayName} <span aria-hidden="true">↓</span></button>`;
    if (!purpose && productSlug !== 'colab') {
      actions += `<a href="#information/access/${encodeURIComponent(name)}">Request ${name} access</a>`;
    }
  }
  return `<div class="caseHero productHero">
    <div>
      <h1>${name}</h1>
      <p>${summary.replace(name, displayName)}</p>
      <div class="productActions">${actions}</div>
    </div>
  </div>`;
}
let productLayoutObserver;
let productBarScroll;
let cancelOverviewScroll;

function prepareAccessForm(form, name) {
  form.elements.namedItem('subject').value = name + ' access request';
  form.elements.namedItem('message').placeholder = 'How would you use ' + name + '?';
  form.addEventListener('submit', submitRequest);
}

// A single illustrative profile over time, independent of the report list.
function createLipidReveal(pane, overview) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const series = [
    {name: 'Total cholesterol', color: '#aff7da', values: [210, 225, 209, 215, 194, 196, 186, 175, 193, 177, 185, 174]},
    {name: 'LDL', color: '#67cbef', values: [131, 140, 129, 137, 113, 118, 107, 96, 109, 98, 104, 94]},
    {name: 'HDL', color: '#61c5a7', values: [47, 46, 48, 44, 50, 49, 52, 54, 53, 55, 54, 56]},
    {name: 'Triglycerides', color: '#ecd399', values: [160, 195, 160, 170, 155, 145, 135, 125, 155, 120, 135, 120]}
  ];
  const canvas = overview.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const monitor = document.querySelector('.lipid-monitor');
  const plot = overview.querySelector('.lipid-plot');
  const cursor = plot.querySelector('.lipid-cursor');
  const legend = overview.querySelector('dl');
  const month = overview.querySelector('.lipid-month');
  const last = months.length - 1;
  const ceiling = 240;
  let index = 4;
  let direction = 1;
  let settled = false;

  for (const line of series) {
    const item = document.createElement('div');
    item.style.setProperty('--trace', line.color);
    const label = document.createElement('dt');
    label.textContent = line.name;
    line.reading = document.createElement('dd');
    item.append(label, line.reading);
    legend.append(item);
    line.marker = document.createElement('i');
    line.marker.style.background = line.color;
    cursor.append(line.marker);
  }

  function showMonth() {
    month.textContent = months[index];
    cursor.style.left = index / last * 100 + '%';
    for (const line of series) {
      line.reading.textContent = line.values[index];
      line.marker.style.top = (1 - line.values[index] / ceiling) * 100 + '%';
    }
  }
  showMonth();
  advanceLipidChart = () => {
    if (!settled) return;
    if (index === last || index === 0) direction *= -1;
    index += direction;
    showMonth();
  };

  function ease(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }
  const lerp = (start, end, t) => start + (end - start) * t;

  return mix => {
    settled = mix >= .94;
    canvas.hidden = mix === 0;
    if (!mix) return;
    const width = pane.clientWidth;
    const height = pane.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Expand from the photographed monitor, then contract into the plot.
    const screen = monitor.getBoundingClientRect();
    const chart = plot.getBoundingClientRect();
    const panel = overview.getBoundingClientRect();
    const expand = ease((mix - .04) / .4);
    const gather = ease((mix - .44) / .4);
    const startX = screen.left + screen.width * .71;
    const startY = screen.top + screen.height * .41;
    const left = lerp(lerp(startX, width * .06, expand), chart.left - panel.left, gather);
    const top = lerp(lerp(startY, height * .12, expand), chart.top - panel.top, gather);
    const w = lerp(width * .88 * expand, chart.width, gather);
    const h = lerp(height * .76 * expand, chart.height, gather);
    const x = i => left + i * w / last;
    const y = value => top + h * (1 - value / ceiling);

    ctx.globalAlpha = .5 * ease(mix / .83);
    ctx.fillStyle = '#071c1d';
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = ease((mix - .06) / .25);
    ctx.strokeStyle = '#80cfbc32';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= last; i++) {
      ctx.moveTo(x(i), top);
      ctx.lineTo(x(i), top + h);
    }
    for (let n = 0; n <= ceiling; n += 30) {
      ctx.moveTo(left, y(n));
      ctx.lineTo(left + w, y(n));
    }
    ctx.stroke();

    ctx.font = '11px Menlo, monospace';
    ctx.textAlign = 'center';
    const trace = ease((mix - .51) / .34);
    for (const [row, line] of series.entries()) {
      ctx.fillStyle = ctx.strokeStyle = line.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (const [i, value] of line.values.entries()) {
        // Repeatable offsets keep every point on the same path when scrolling back.
        const scatter = Math.sin(i * 43 + row * 19) * .09;
        const py = lerp(top + h * ((row + .5) / 4 + scatter), y(value), gather);
        ctx.globalAlpha = ease((mix - .1 - i * .009) / .18);
        ctx.fillRect(x(i) - 1.7, py - 1.7, 3.4, 3.4);
        if (w / last >= 30 || (w / last >= 15 && i % 2 === 0)) {
          ctx.globalAlpha *= 1 - ease((mix - .43) / .22);
          ctx.fillText(value, x(i), py - 9);
        }
        ctx.lineTo(x(i), py);
      }
      ctx.globalAlpha = trace;
      ctx.stroke();
    }
    ctx.globalAlpha = ease((mix - .77) / .1);
    ctx.fillStyle = '#98bdb7';
    for (const i of [0, 3, 6, 9, last]) ctx.fillText(months[i].toUpperCase(), x(i), top + h + 18);
    ctx.textAlign = 'right';
    for (let n = 0; n <= ceiling; n += 60) ctx.fillText(n, left - 9, y(n) + 4);
    ctx.globalAlpha = 1;
  };
}

function createPresenceReveal(pane, overview) {
  const grid = overview.querySelector('.attendance-grid');
  const total = overview.querySelector('.attendance-count');
  const seats = [];
  for (let i = 0; i < 48; i++) {
    const seat = document.createElement('span');
    grid.append(seat);
    seats.push(seat);
  }

  // Keep the arrival order stable when the visitor reverses the scroll.
  const arrivals = [...seats];
  let seed = 73;
  for (let i = arrivals.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arrivals[i], arrivals[j]] = [arrivals[j], arrivals[i]];
  }

  let timer;
  let count = 0;
  function setCount(next) {
    count = next;
    arrivals.forEach((seat, i) => seat.classList.toggle('present', i < count));
    total.textContent = count + ' / ' + seats.length + ' present';
  }

  function checkIn() {
    if (!overview.isConnected || paused || reduced.matches) return;
    if (!document.hidden) setCount(count + 1);
    if (count < seats.length) timer = setTimeout(checkIn, 1400 + Math.random() * 2800);
  }

  return mix => {
    clearTimeout(timer);
    const progress = Math.min(1, Math.max(0, (mix - .38) / .49));
    const spread = 1 - progress * progress * (3 - 2 * progress);
    const width = pane.clientWidth;
    const height = pane.clientHeight;
    const left = grid.offsetLeft;
    const top = grid.offsetTop;
    const gridWidth = grid.offsetWidth;
    const gridHeight = grid.offsetHeight;
    seats.forEach((seat, i) => {
      const column = (i % 8 + .5) / 8;
      const row = (Math.floor(i / 8) + .5) / 6;
      const dx = width * (.06 + .88 * column) - left - column * gridWidth;
      const dy = height * (.16 + .72 * row) - top - row * gridHeight;
      seat.style.transform = `translate(${dx * spread}px, ${dy * spread}px)`;
    });
    setCount(Math.round(32 * Math.min(1, Math.max(0, (mix - .22) / .65))));
    if (mix >= .94 && !paused && !reduced.matches) timer = setTimeout(checkIn, 1700);
  };
}

function createFingerprint(canvas, silver, highlight) {
  const context = canvas.getContext('2d');
  const digits = '0123456789ABCDEF';
  const glyphs = [];
  const curve = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  // Each ridge loops around the core, then bends towards the base of the print.
  for (let ridge = 0; ridge < 16; ridge++) {
    const r = 8 + ridge * 13;
    const h = r * 1.12;
    curve.setAttribute('d', `M${-r - 116} 265
      C${-r + 20} 117 ${-r} 84 ${-r} 0
      C${-r} ${-.56*h} ${-.56*r} ${-h} 0 ${-h}
      C${.56*r} ${-h} ${r} ${-.56*h} ${r} 0
      C${r} 89 ${r + 12} 145 ${r - 98} 285`);
    const length = curve.getTotalLength();
    for (let d = 0; d < length; d += 7.6) {
      const {x, y} = curve.getPointAtLength(d);
      if ((x / 212) ** 2 + ((y - 14) / 254) ** 2 > 1) continue;
      const next = curve.getPointAtLength(d + 1);
      const angle = Math.atan2(next.y - y, next.x - x);
      const seed = Math.floor(d * 17 + ridge * 131);
      if (Math.sin(d / 58 + ridge * 7) > .99 && ridge % 3) continue;
      glyphs.push({x, y, angle, seed, ridge});
    }
  }

  context.scale(2, 2);
  context.translate(240, 244);
  context.rotate(.15);
  context.font = 'bold 10px Menlo, monospace';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  let timer;
  let tick = 0;

  function draw(progress) {
    context.clearRect(-350, -350, 700, 700);
    for (const {x, y, angle, seed, ridge} of glyphs) {
      const phase = Math.min(1, Math.max(0, progress * 1.6 - .4 * (y + 240) / 510 - .2 * (seed % 19) / 19));
      if (!phase) continue;
      const settle = (1 - phase) ** 2;
      context.save();
      context.globalAlpha = phase;
      context.translate(x + (Math.round(x / 24) * 24 - x) * settle, y + (Math.round(y / 18) * 18 - y) * settle);
      context.rotate(angle * (1 - settle));
      context.fillStyle = ridge === 2 || ridge === 8 || seed % 13 === 0 ? highlight : silver;
      context.fillText(digits[(seed + Math.floor((tick + seed) / 31)) % 16], 0, 0);
      context.restore();
    }
  }

  return mix => {
    clearTimeout(timer);
    const progress = Math.min(1, Math.max(0, (mix - .56) / .37));
    canvas.hidden = progress === 0;
    if (!progress) return;
    draw(progress);
    function update() {
      if (!canvas.isConnected || paused || reduced.matches) return;
      if (!document.hidden) {
        tick++;
        draw(1);
      }
      timer = setTimeout(update, 450);
    }
    if (progress === 1 && !paused && !reduced.matches) timer = setTimeout(update, 450);
  };
}

function createVaultReveal(pane, overview) {
  const canvas = overview.querySelector('.vault-field');
  const styles = getComputedStyle(overview);
  const night = styles.getPropertyValue('--vault-night').trim();
  const silver = styles.getPropertyValue('--vault-silver').trim();
  const highlight = styles.getPropertyValue('--vault-highlight').trim();
  const fingerprint = createFingerprint(overview.querySelector('.vault-print'), silver, highlight);
  const context = canvas.getContext('2d');
  // Sample once so each byte can follow the same colour ramp at a slight offset.
  const strip = document.createElement('canvas');
  strip.width = 256;
  strip.height = 1;
  const paint = strip.getContext('2d');
  const ramp = paint.createLinearGradient(0, 0, 255, 0);
  ramp.addColorStop(0, '#050e17');
  ramp.addColorStop(.32, '#102b43');
  ramp.addColorStop(.5, '#173d59');
  ramp.addColorStop(.76, '#0c2236');
  ramp.addColorStop(1, night);
  paint.fillStyle = ramp;
  paint.fillRect(0, 0, 256, 1);
  const pixels = paint.getImageData(0, 0, 256, 1).data;
  const colours = Array.from({length: 256}, (_, i) =>
    `rgb(${pixels[i * 4]}, ${pixels[i * 4 + 1]}, ${pixels[i * 4 + 2]})`);
  const bytes = Array.from({length: 256}, (_, n) => n.toString(16).padStart(2, '0').toUpperCase());
  let cells = [];
  let width, height;

  function buildGrid() {
    width = pane.clientWidth;
    height = pane.clientHeight;
    const scale = Math.min(2, devicePixelRatio);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.scale(scale, scale);
    context.font = '12px Menlo, monospace';
    context.textBaseline = 'middle';
    cells = [];
    let seed = 97;
    // Fixed thresholds let a reverse scroll reconstruct the same bytes.
    for (let y = 0; y < height; y += 18) {
      for (let x = 0; x < width; x += 24) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const start = .23 * y / height + .24 * seed / 4294967296;
        cells.push({x, y, start, value: seed >>> 16});
      }
    }
  }

  return mix => {
    fingerprint(mix);
    if (mix === 0 || mix >= .86) {
      canvas.hidden = true;
      overview.style.backgroundColor = mix ? night : 'transparent';
      return;
    }
    canvas.hidden = false;
    overview.style.backgroundColor = 'transparent';
    if (width !== pane.clientWidth || height !== pane.clientHeight) buildGrid();
    context.clearRect(0, 0, width, height);
    const step = Math.floor(mix * 48);
    for (const {x, y, start, value} of cells) {
      const age = mix - start;
      if (age < 0) continue;
      const blend = Math.min(1, (mix - start * .38) / .68);
      context.fillStyle = colours[Math.round(blend * 255)];
      context.globalAlpha = Math.min(1, age / .06);
      context.fillRect(x, y, 24, 18);
      if (age >= .38) continue;
      context.globalAlpha *= Math.min(1, (.38 - age) / .16);
      context.fillStyle = value % 5 === 0 ? highlight : silver;
      context.fillText(bytes[(value + step * 73) % 256], x + 5, y + 9);
    }
    context.globalAlpha = 1;
  };
}

function createQrReveal(pane, overview) {
  let width, height, modules;
  function buildGrid() {
    width = pane.clientWidth;
    height = pane.clientHeight;
    const size = Math.max(12, Math.ceil(Math.max(width, height) / 48));
    const columns = Math.ceil(width / size);
    const rows = Math.ceil(height / size);
    modules = [];
    let seed = 73;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        let threshold = seed / 4294967296;
        // Keep the three QR finder patterns readable through the middle of the scroll.
        for (const [cx, cy] of [[4, 4], [columns - 5, 4], [4, rows - 5]]) {
          const ring = Math.max(Math.abs(x - cx), Math.abs(y - cy));
          if (ring <= 4) {
            threshold = threshold * .32 + (ring === 2 || ring === 4 ? .68 : 0);
          }
        }
        modules.push({threshold, path: `M${x * size} ${y * size}h${size}v${size}h-${size}Z`});
      }
    }
    modules.sort((a, b) => a.threshold - b.threshold);
  }

  return mix => {
    const reveal = Math.min(1, mix / .85);
    if (reveal === 0 || reveal === 1) {
      overview.style.clipPath = reveal ? 'none' : 'inset(100%)';
      return;
    }
    if (width !== pane.clientWidth || height !== pane.clientHeight) buildGrid();
    let path = '';
    for (const cell of modules) {
      if (cell.threshold >= reveal) break;
      path += cell.path;
    }
    overview.style.clipPath = path ? `path("${path}")` : 'inset(100%)';
  };
}

function scrollToProductOverview(pane, overview, focusOverview) {
  cancelOverviewScroll?.();
  if (paused || reduced.matches) {
    pane.scrollTop = overview.offsetTop;
    focusOverview();
    return;
  }

  const input = new AbortController();
  const startPosition = pane.scrollTop;
  const distance = overview.offsetTop - startPosition;
  const startTime = performance.now();
  const duration = 880;
  let frame;

  function stop() {
    cancelAnimationFrame(frame);
    input.abort();
    pane.classList.remove('product-overview-transition');
    cancelOverviewScroll = undefined;
  }

  function advance(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    pane.scrollTop = startPosition + distance * eased;
    if (progress < 1) {
      frame = requestAnimationFrame(advance);
    } else {
      stop();
      pane.scrollTop = overview.offsetTop;
      focusOverview();
    }
  }

  cancelOverviewScroll = stop;
  pane.classList.add('product-overview-transition');
  for (const type of ['wheel', 'pointerdown']) {
    pane.addEventListener(type, stop, {passive: true, signal: input.signal});
    overview.contentDocument?.addEventListener(type, stop, {passive: true, signal: input.signal});
  }
  document.addEventListener('keydown', event => {
    if (['Escape', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stop();
  }, {signal: input.signal});
  frame = requestAnimationFrame(advance);
}

function watchProductBarScroll(pane) {
  const body = document.body;
  const {signal} = productBarScroll;
  const scrollThreshold = 16;
  let travel = 0;
  let previousPosition = pane.scrollTop;
  pane.addEventListener('scroll', () => {
    const position = pane.scrollTop;
    const delta = position - previousPosition;
    previousPosition = position;
    if (position <= 0) {
      body.classList.remove('product-bar-hidden');
      travel = 0;
      return;
    }
    const hidden = body.classList.contains('product-bar-hidden');
    // Measure travel from the latest high or low point so small reversals do not flicker.
    travel = hidden ? Math.min(0, travel + delta) : Math.max(0, travel + delta);
    if (Math.abs(travel) >= scrollThreshold) {
      body.classList.toggle('product-bar-hidden', !hidden);
      travel = 0;
    }
  }, {signal, passive: true});
}

function forwardProductFrameScroll(frameDocument, pane) {
  frameDocument.addEventListener('wheel', event => {
    if (!event.cancelable || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? pane.clientHeight : 1;
    pane.scrollBy({top: event.deltaY * unit, behavior: 'instant'});
  }, {passive: false});

  let touch;
  frameDocument.addEventListener('touchstart', event => {
    const point = event.touches[0];
    touch = event.touches.length === 1 ? {x: point.clientX, y: point.clientY, vertical: false} : null;
  }, {passive: true});
  frameDocument.addEventListener('touchmove', event => {
    if (!touch || event.touches.length !== 1) return;
    const point = event.touches[0];
    const distance = touch.y - point.clientY;
    if (!touch.vertical && Math.abs(distance) < Math.max(6, Math.abs(touch.x - point.clientX))) return;
    touch.vertical = true;
    touch.y = point.clientY;
    if (!event.cancelable) return;
    event.preventDefault();
    pane.scrollBy({top: distance, behavior: 'instant'});
  }, {passive: false});
}

function renderProductBar(i, overview) {
  const reading = i >= 0;
  const nav = $('productNav');
  document.body.classList.toggle('product-reading', reading);
  for (const id of ['phrase', 'clockLabel', 'clock']) $(id).hidden = reading;
  $('productBarName').hidden = nav.hidden = !reading;
  nav.replaceChildren();
  if (!reading) return;

  const product = slug(i);
  $('productBarName').textContent = products[i][0];
  function sectionButton(label, id) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      cancelOverviewScroll?.();
      const frameDocument = overview.contentDocument;
      const shadow = frameDocument?.querySelector('product-content')?.shadowRoot;
      const target = id
        ? shadow?.getElementById(id) ?? frameDocument?.getElementById(id) ?? overview.querySelector('#' + id)
        : overview;
      if (!target) return;
      const disclosure = target.matches('details') ? target : target.querySelector('details');
      if (disclosure && (id === 'workflow' || id === 'faq')) disclosure.open = true;
      target.tabIndex = -1;
      target.focus({preventScroll: true});

      const pane = $('detail');
      // A section jump must be able to pass the mobile overview snap point.
      pane.classList.toggle('colab-section-jump', product === 'colab' && id !== 'overview');
      const barBottom = nav.parentElement.getBoundingClientRect().bottom;
      if (id === 'overview' || !id) {
        pane.scrollTop = hasScrollIntro(product) ? pane.clientHeight : overview.offsetTop;
      } else {
        const frameOffset = frameDocument ? overview.getBoundingClientRect().top : 0;
        pane.scrollBy(0, frameOffset + target.getBoundingClientRect().top - barBottom - 8);
      }
    });
    nav.append(button);
    return button;
  }
  if (!mobileWidth.matches) {
    for (const [label, id] of Object.entries(productSections[product] ?? {Overview: null})) {
      sectionButton(label, id);
    }
    if (hasScrollIntro(product)) {
      $('clock').hidden = false;
      return;
    }
  } else if (product === 'lipd-hub') {
    const access = document.createElement('button');
    access.className = 'product-nav-access';
    access.textContent = 'Request Access ↗';
    access.onclick = () => {
      overview.querySelector('details').open = true;
      $('detail').scrollTop = $('detail').clientHeight;
    };
    nav.append(access);
    return;
  }
  const accessUrl = productAccessLinks[product];
  const access = accessUrl ? document.createElement('a') : sectionButton('Request Access ↗', 'productAccessTitle');
  if (accessUrl) {
    access.href = accessUrl;
    access.textContent = 'Request Access ↗';
    if (access.origin !== location.origin) {
      access.target = '_blank';
      access.rel = 'noopener noreferrer';
    }
    nav.append(access);
  }
  access.classList.add('product-nav-access');
}

async function render() {
  cancelOverviewScroll?.();
  const token=++transition;
  const route = location.hash.slice(1) || 'home';
  const showColabPricing = route === 'p/colab/pricing';
  const accessProduct = products.find(([name]) => route === 'information/access/' + encodeURIComponent(name));
  const earlyAccess = route === 'coming-soon';
  const target = accessProduct || earlyAccess ? 'information' : showColabPricing ? 'p/colab' : route;
  const tuning = target === tuningTarget;
  tuningTarget = undefined;
  cancelHold();
  menu(false);
  const animate=page && target !== 'products' && !tuning && effect !== "accessible" && !reduced.matches && innerWidth>760;
  if(animate){
    const exit=$('scene').animate([{opacity:1},{opacity:0,filter:'blur(14px)',transform:'translateY(-14px)'}],{duration:520,easing:'ease-in',fill:'forwards'});
    await exit.finished;exit.cancel();
  }
  if(token!==transition)return;
  page=target==='gallery'?'research':target;
  const i=products.findIndex((_,n)=>target==='p/'+slug(n));
  const reading = i >= 0;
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
  if (contactPage) {
    $('studioContact').open = true;
    if (earlyAccess) $('requestSubject').value = 'Early access request';
    if (accessProduct) $('requestSubject').value = accessProduct[0] + ' access request';
  }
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
  productBarScroll?.abort();
  document.body.classList.remove('product-bar-hidden');
  detail.onscroll = null;
  detail.classList.remove('colab-section-jump');
  if (reading && hasScrollIntro(slug(i))) detail.tabIndex = 0;
  else detail.removeAttribute('tabindex');
  productLayoutObserver?.disconnect();
  advanceLipidChart = undefined;
  document.body.style.removeProperty('--product-card-offset');
  document.body.classList.remove('product-content-open');
  const colabReading = target === 'p/colab';
  document.body.classList.toggle('colab-reading', colabReading);
  if (reading) {
    select(i);
    const purpose = presentation[slug(i)].purpose;
    detail.innerHTML = productHero(i);
    let overview;
    if (slug(i) === 'nsqr') {
      overview = document.createElement('section');
      overview.className = 'product-intro nsqr-intro';
      overview.innerHTML = `
        <img src="media/nsqr-product.png" width="29" height="29" alt="QR code for the NSQR product page">
        <div>
          <h1>NS<span>QR</span></h1>
          <p>Dynamic QR codes let you change the link after printing.</p>
          <p>For example, the same code on a concert poster can link to tickets before the show and photos afterwards.</p>
          <a href="${presentation.nsqr.publicPage}">Visit NSQR <span aria-hidden="true">↗</span></a>
        </div>`;
    } else if (slug(i) === 'vault') {
      overview = document.createElement('section');
      overview.className = 'product-intro vault-intro';
      overview.innerHTML = `
        <canvas class="vault-field" aria-hidden="true"></canvas>
        <canvas class="vault-print" width="960" height="1040" aria-hidden="true"></canvas>
        <div>
          <h1>Va<span>ult</span></h1>
          <p>Vault encrypts files on your device. Only encrypted data reaches the server.</p>
          <p>For example, you can share a confidential agreement with selected members of your team and control who can open it.</p>
          <a href="${presentation.vault.publicPage}">Visit Vault <span aria-hidden="true">↗</span></a>
        </div>`;
    } else if (slug(i) === 'presence') {
      overview = document.createElement('section');
      overview.className = 'product-intro presence-intro';
      overview.innerHTML = `
        <figure aria-label="Example attendance register">
          <div class="attendance-grid" aria-hidden="true"></div>
          <figcaption class="attendance-count"></figcaption>
        </figure>
        <div>
          <h1>Pres<span>ence</span></h1>
          <p>Track attendance in real time as people check in.</p>
          <p>For example, students scan a QR code when they arrive at a lecture. The register updates automatically, and you can export it afterwards.</p>
          <a href="#information/access/Presence">Request access <span aria-hidden="true">↗</span></a>
        </div>`;
    } else if (slug(i) === 'lipd-hub') {
      overview = document.createElement('section');
      overview.className = 'product-intro lipd-intro';
      overview.innerHTML = `
        <canvas aria-hidden="true"></canvas>
        <figure aria-label="Illustrative lipid profile from January to December">
          <figcaption>Demo data <span><b class="lipid-month"></b> · <span class="lipid-unit">mg/dL</span></span></figcaption>
          <div class="lipid-plot"><div class="lipid-cursor" aria-hidden="true"></div></div>
          <dl></dl>
        </figure>
        <div>
          <h1>Lipd <span>Hub</span></h1>
          <p>Review cholesterol and other lipid test results, identify patterns and coordinate referrals.</p>
          <p>For example, a healthcare team can review a patient’s lipid history, follow changes over time and prepare data for research.</p>
          <details>
            <summary>Request access <span aria-hidden="true"></span></summary>
          </details>
        </div>`;
      const form = $('accessProductPage').content.querySelector('form').cloneNode(true);
      prepareAccessForm(form, products[i][0]);
      overview.querySelector('details').append(form);
    } else if (purpose) {
      const [name, category] = products[i];
      const content = $('accessProductPage').content.cloneNode(true);
      content.querySelector('small').textContent = category;
      content.querySelector('h1').textContent = name;
      content.querySelector('p').textContent = purpose;
      content.querySelector('.productName').textContent = name;
      prepareAccessForm(content.querySelector('form'), name);
      overview = content.firstElementChild;
      overview.tabIndex = -1;
    } else {
      overview = document.createElement('iframe');
      overview.className = colabReading ? 'product-page colab-page' : 'product-page';
      overview.title = products[i][0] + ' product page';
      overview.src = slug(i) + '/index.html' + (showColabPricing ? '#pricing' : '');
    }
    if (!colabReading) {
      const back = document.createElement('a');
      back.className = 'all-products';
      back.href = '#products';
      back.textContent = '← All products';
      overview.append(back);
    }
    detail.append(overview);
    renderProductBar(i, overview);
    const shell = $('shell');
    const card = shell.querySelector('.primary');
    const mobileColab = colabReading ? matchMedia('(max-width: 760px)') : null;
    const heroCopy = detail.querySelector('.productHero > div');
    const lipidPlot = overview.querySelector('.lipid-plot');
    let paneHeight = detail.clientHeight;
    let reveal;
    if (lipidPlot) reveal = createLipidReveal(detail, overview);
    if (overview.matches('.nsqr-intro')) reveal = createQrReveal(detail, overview);
    if (overview.matches('.presence-intro')) reveal = createPresenceReveal(detail, overview);
    if (overview.matches('.vault-intro')) reveal = createVaultReveal(detail, overview);
    function alignCard() {
      // Keep the chart and form in view when the phone rotates or its keyboard opens.
      if (lipidPlot && paneHeight !== detail.clientHeight) {
        paneHeight = detail.clientHeight;
        if (!overview.inert) detail.scrollTop = paneHeight;
      }
      // A sticky intro's offset moves with the scroll. Its reveal spans one viewport.
      const overviewTop = (reveal ? detail.clientHeight : overview.offsetTop) - detail.scrollTop;
      if (colabReading && overviewTop >= 0) detail.classList.remove('colab-section-jump');
      const overviewProgress = Math.min(1, Math.max(0, 1 - overviewTop / detail.clientHeight));
      if (reveal) {
        const mix = paused || reduced.matches ? Math.round(overviewProgress) : overviewProgress;
        heroCopy.style.setProperty('--product-hero-fade', Math.min(1, mix / .18));
        overview.style.setProperty('--intro-progress', mix);
        overview.inert = mix < .9;
        detail.firstElementChild.inert = mix >= .18;
        reveal(mix);
        const offset = paused || reduced.matches ? 0 : -detail.scrollTop;
        document.body.style.setProperty('--product-card-offset', offset + 'px');
        document.body.style.setProperty('--product-overview-progress', 0);
        document.body.classList.toggle('product-content-open', !overview.inert);
        return;
      }
      const fade = Math.min(1, Math.max(0, (overviewProgress - .02) / .2));
      heroCopy.style.setProperty('--product-hero-fade', fade);
      heroCopy.style.setProperty('--product-hero-visibility', fade === 1 ? 'hidden' : 'visible');
      if (colabReading) {
        const heading = overview.contentDocument?.getElementById('overview-heading');
        const textOffset = heading?.getBoundingClientRect().top ?? 0;
        const progress = (detail.clientHeight - overviewTop) / (detail.clientHeight + textOffset);
        document.body.style.setProperty('--colab-glass',
          mobileColab.matches ? overviewProgress : Math.min(1, Math.max(0, progress)));
        if (mobileColab.matches) {
          overview.contentDocument?.documentElement?.style.setProperty('--overview-reveal', paused ? 1 : overviewProgress);
        }
      } else {
        document.body.style.setProperty('--product-overview-progress', overviewProgress);
      }
      const restingBottom = card.offsetTop + card.offsetHeight;
      const offset = Math.min(0, Math.max(0, overviewTop) - restingBottom);
      document.body.style.setProperty('--product-card-offset', offset + 'px');
      document.body.classList.toggle('product-content-open', overviewTop <= 0);
    }
    let embeddedDocument;
    function layoutProduct() {
      if (embeddedDocument && !colabReading) {
        embeddedDocument.documentElement.style.setProperty('--overview-height', detail.clientHeight + 'px');
        const height = Math.ceil(embeddedDocument.body.getBoundingClientRect().height);
        overview.style.height = height + 'px';
      }
      alignCard();
    }

    if (overview.matches('iframe')) {
      overview.addEventListener('load', () => {
        embeddedDocument = overview.contentDocument;
        if (!embeddedDocument?.body || !detail.contains(overview)) return;
        embeddedDocument.documentElement.classList.add('studio-embedded');
        if (!colabReading) {
          productLayoutObserver.observe(embeddedDocument.body);
          forwardProductFrameScroll(embeddedDocument, detail);
        }
        layoutProduct();
      }, {once: true});
    }
    detail.onscroll = alignCard;
    productLayoutObserver = new ResizeObserver(layoutProduct);
    productLayoutObserver.observe(card);
    productLayoutObserver.observe(detail);
    if (lipidPlot) productLayoutObserver.observe(lipidPlot);
    alignCard();
    detail.querySelector('.viewStudy')?.addEventListener('click', () => {
      scrollToProductOverview(detail, overview, () => {
        const heading = overview.contentDocument?.querySelector('#overview h1') ?? overview.querySelector('h1');
        const focusTarget = heading ?? overview;
        focusTarget.tabIndex = -1;
        focusTarget.focus({preventScroll: true});
      });
    });

  } else {
    renderProductBar(i);
    detail.replaceChildren();
  }
  detail.scrollTop = 0;
  if (reading) {
    productBarScroll = new AbortController();
    mobileWidth.addEventListener('change', () => renderProductBar(i, detail.lastElementChild),
      {signal: productBarScroll.signal});
    watchProductBarScroll(detail);
  }
  document.title = colabReading ? 'coLab — NEURASENSE' : ((i >= 0 ? products[i][0] : textIndex?.title ?? (page === 'home' ? 'Product Studio' : page)) + ' — Neurasense').toUpperCase();
  if(animate)$('scene').animate([{opacity:0,filter:'blur(14px)',transform:'translateY(22px)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:950,easing:'cubic-bezier(.2,.8,.2,1)'});
  if (tuning && !paused && !reduced.matches) {
    $('crtTuning').animate([
      {opacity: 0},
      {opacity: .65, offset: .18},
      {opacity: 0}
    ], {duration: 150});
  }
  hovering=false;
  if (mobileCarousel()) syncCarousel();
  else schedule();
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
const effects = $('effects');
let effect = 'original';
let manualPause = paused;
try {
  if (localStorage.getItem('studio-effect') === 'accessible') effect = 'accessible';
} catch {}

function applyEffect() {
  document.body.dataset.effect = effect;
  const accessible = effect === 'accessible';
  effects.setAttribute('aria-pressed', String(accessible));
  paused = accessible || manualPause;
  $('pause').disabled = accessible;
  motion();
  if (accessible) $('pause').textContent = 'Motion off';
}

function toggleEffect() {
  effect = effect === 'original' ? 'accessible' : 'original';
  applyEffect();
  try { localStorage.setItem('studio-effect', effect); } catch {}
}

let effectTimer, effectSource;
function startEffectHold(source) {
  if (effectSource !== undefined) return;
  effectSource = source;
  effectTimer = setTimeout(toggleEffect, holdDuration);
}
function cancelEffectHold() {
  clearTimeout(effectTimer);
  effectSource = undefined;
}
effects.onpointerdown = event => {
  if (event.button !== 0 || !event.isPrimary) return;
  effects.setPointerCapture(event.pointerId);
  startEffectHold(event.pointerId);
};
effects.onpointerup = effects.onpointercancel = effects.onlostpointercapture = event => {
  if (event.pointerId === effectSource) cancelEffectHold();
};
effects.oncontextmenu = event => event.preventDefault();
// Preserve native keyboard and assistive technology activation.
effects.onclick = event => {
  if (event.detail === 0) toggleEffect();
};
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.repeat) return;
  if (!$('sitemap').hidden) {
    sitemap(false);
    $('mobileMenu').focus();
  } else if (expanded) {
    menu(false);
    $('expand').focus();
  }
  else startEffectHold('Escape');
});
document.addEventListener('keyup', event => {
  if (event.key === 'Escape' && effectSource === 'Escape') cancelEffectHold();
});
window.addEventListener('blur', cancelEffectHold);
function motion(){document.body.classList.toggle('paused',paused);$('pause').textContent=paused?'Play motion':'Pause motion';$('pause').setAttribute('aria-pressed',String(paused));schedule()}
$('pause').onclick=()=>{manualPause=!manualPause;applyEffect()};
reduced.onchange=()=>{manualPause=reduced.matches;applyEffect()};
document.addEventListener('visibilitychange',schedule);
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',timeStyle:'medium'});
function tick(){$('clock').textContent=clock.format(new Date())+' SLST'}
tick();setInterval(tick,1000);
const phrases=['Carefully engineered.','Software & research.','Neurasense studio.'];
let phrase=0;
setInterval(()=>{if(paused||expanded||document.hidden||$('phrase').hidden)return;const next=phrases[++phrase%phrases.length];let n=0;const id=setInterval(()=>{n+=2;$('phrase').textContent=next.slice(0,n)+next.slice(n).replace(/\S/g,()=>String.fromCharCode(65+Math.floor(Math.random()*26)));if(n>=next.length)clearInterval(id)},32)},6400);
window.addEventListener('hashchange',render);
applyEffect();select(0);render();


$('connectRequest').addEventListener('submit', submitRequest);
async function submitRequest(event) {
  const form = event.currentTarget;
  event.preventDefault();
  const button = form.querySelector('button');
  if (button.disabled) return;
  button.disabled = true;
  const status = form.querySelector('output');
  status.textContent = 'Sending…';
  const payload = {
    name: form.elements.namedItem('name').value.trim(),
    email: form.elements.namedItem('email').value.trim(),
    subject: form.elements.namedItem('subject').value.trim(),
    message: form.elements.namedItem('message').value.trim()
  };
  try {
    const response = await fetch('/api/contact', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || result.ok !== true) throw new Error(result.error || 'Could not send.');
    status.textContent = 'Message received.';
    form.reset();
  } catch (error) {
    status.textContent = 'Could not confirm delivery. Your message is still here.';
  } finally {
    button.disabled = false;
  }
}
