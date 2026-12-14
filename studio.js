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
const colabDescription = 'brings everything your team needs to manage a project into one workspace.';
const presentation = {
  colab: {
    image: 'media/colab-studio.webp',
    caption: 'CoLab ' + colabDescription + ' Plan milestones, assign tasks, and track progress with help from a built-in AI project assistant. Hold meetings, chat with teammates, take notes, and store files alongside the work they belong to.'
  },
  nsqr: {
    publicPage: 'https://www.neurasense.io/nsqr',
    caption: 'Change where a printed QR code sends people and track scans by day, country, and device.'
  },
  vault: {
    publicPage: 'https://www.neurasense.io/vault',
    image: 'media/vault-platter.webp',
    backdrop: 'vault-disk-template',
    caption: 'Vault encrypts files on your device before storing them online. Set rules for who can access each file.'
  },
  presence: {
    caption: 'Presence tracks attendance in real time through QR check-ins. Control who can check in and export attendance records.'
  },
  'lipd-hub': {
    purpose: 'We developed Lipd Hub to help healthcare teams review patterns in cholesterol and other lipid test results, coordinate referrals, and prepare data for research.',
    image: 'media/lipd-hub-monitor.webp?v=3',
    backdrop: 'lipid-monitor-template',
    tagline: 'A clearer view of lipid data',
    caption: 'Lipd Hub helps healthcare teams spot patterns in cholesterol and other lipid test results, manage referrals, and export research data.'
  },
  aes: {
    purpose: 'We developed AES to help educators score essays consistently and give students feedback on their arguments, structure, and grammar.',
    caption: 'AES uses AI to score essays and give students feedback on argument, structure, and grammar.'
  }
};
const image = i => presentation[slug(i)]?.image ?? 'media/' + i + '.jpg';
const productSections = {
  colab: {Overview: 'overview', Workflow: 'communication', Features: 'features', FAQ: 'faq'},
  nsqr: {Overview: 'overview', Workflow: 'workflow', Features: 'features', FAQ: 'faq'},
  vault: {Overview: 'overview', Workflow: 'workflow', Features: 'features', FAQ: 'faq'},
  presence: {Overview: 'overview', Workflow: 'workflow', Features: 'features'}
};
const productAccessLinks = {
  colab: 'https://colab.neurasense.io/signup',
  nsqr: 'https://nsqr.neurasense.io/register',
  vault: '#information/access/Vault',
  presence: '#information/access/Presence'
};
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
  const productSlug = slug(i);
  if (productSlug === 'colab') {
    return `<div class="caseHero productHero colabHero">
      <div>
        <h1>${name}</h1>
        <p>${name} ${colabDescription}</p>
        <div class="productActions">
          <button class="viewStudy">Explore coLab <span aria-hidden="true">↓</span></button>
        </div>
      </div>
    </div>`;
  }
  const {tagline, publicPage, purpose} = presentation[productSlug];
  const heroTagline = tagline ? '<p class="productTagline">' + tagline + '</p>' : '';
  let productLink = '';
  if (publicPage) {
    productLink = '<a href="' + publicPage + '">Visit ' + name + ' product page ↗</a>';
  } else if (!purpose) {
    productLink = '<a href="#information/access/' + encodeURIComponent(name) + '">Request ' + name + ' access</a>';
  }
  return '<div class="caseHero productHero"><div><small>'+category+'</small><h1>'+name+'</h1>'+heroTagline+'<div class="productActions"><button class="viewStudy">'+(purpose ? 'Request access' : 'Explore workflow')+'</button>'+productLink+'</div></div></div>';
}
let productLayoutObserver;
let productBarScroll;
let cancelOverviewScroll;

function scrollToColabOverview(pane, overview, focusOverview) {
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
    pane.classList.remove('colab-overview-transition');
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
  pane.classList.add('colab-overview-transition');
  for (const type of ['wheel', 'pointerdown']) {
    pane.addEventListener(type, stop, {passive: true, signal: input.signal});
    overview.contentDocument?.addEventListener(type, stop, {passive: true, signal: input.signal});
  }
  document.addEventListener('keydown', event => {
    if (['Escape', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stop();
  }, {signal: input.signal});
  frame = requestAnimationFrame(advance);
}

function watchProductBarScroll(pane, frame) {
  const body = document.body;
  const {signal} = productBarScroll;
  const scrollThreshold = 16;
  let travel = 0;

  function watch(target, scrollPosition) {
    let previousPosition = scrollPosition();
    target.addEventListener('scroll', () => {
      const position = scrollPosition();
      const delta = position - previousPosition;
      previousPosition = position;
      if (pane.scrollTop <= 0) {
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

  watch(pane, () => pane.scrollTop);
  if (frame.matches('iframe')) {
    frame.addEventListener('load', () => {
      if (frame.contentDocument) watch(frame.contentDocument, () => frame.contentWindow.scrollY);
    }, {signal});
  }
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
      const barBottom = nav.parentElement.getBoundingClientRect().bottom;
      if (frameDocument && product !== 'colab') {
        pane.scrollTop = overview.offsetTop;
        const top = id === 'overview' ? 0 :
          overview.contentWindow.scrollY + target.getBoundingClientRect().top - barBottom - 8;
        overview.contentWindow.scrollTo({top, behavior: 'instant'});
      } else if (id === 'overview' || !id) {
        pane.scrollTop = overview.offsetTop;
      } else {
        const frameOffset = frameDocument ? overview.getBoundingClientRect().top : 0;
        pane.scrollBy(0, frameOffset + target.getBoundingClientRect().top - barBottom - 8);
      }
    });
    nav.append(button);
    return button;
  }
  for (const [label, id] of Object.entries(productSections[product] ?? {Overview: null})) {
    sectionButton(label, id);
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
  const target = accessProduct ? 'information' : showColabPricing ? 'p/colab' : route;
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
  productLayoutObserver?.disconnect();
  $('shell').style.removeProperty('--product-card-offset');
  document.body.classList.remove('product-content-open');
  const colabReading = target === 'p/colab';
  document.body.classList.toggle('colab-reading', colabReading);
  if (reading) {
    select(i);
    const purpose = presentation[slug(i)].purpose;
    detail.innerHTML = productHero(i);
    let overview;
    if (purpose) {
      const [name, category] = products[i];
      const content = $('accessProductPage').content.cloneNode(true);
      content.querySelector('small').textContent = category;
      content.querySelector('h1').textContent = name;
      content.querySelector('p').textContent = purpose;
      content.querySelector('.productName').textContent = name;
      const form = content.querySelector('form');
      form.elements.namedItem('subject').value = name + ' access request';
      form.elements.namedItem('message').placeholder = 'How would you use ' + name + '?';
      form.addEventListener('submit', submitRequest);
      overview = content.firstElementChild;
      overview.tabIndex = -1;
    } else {
      overview = document.createElement('iframe');
      overview.className = colabReading ? 'product-page colab-page' : 'product-page';
      overview.title = products[i][0] + ' product page';
      overview.src = slug(i) + '/index.html' + (showColabPricing ? '#pricing' : '');
    }
    detail.append(overview);
    renderProductBar(i, overview);
    const shell = $('shell');
    const card = shell.querySelector('.primary');
    const mobileColab = colabReading ? matchMedia('(max-width: 760px)') : null;
    const heroCopy = colabReading ? detail.querySelector('.colabHero > div') : null;
    function alignCard() {
      const overviewTop = overview.offsetTop - detail.scrollTop;
      if (colabReading) {
        const fade = Math.min(1, Math.max(0, (detail.scrollTop / detail.clientHeight - .02) / .2));
        heroCopy.style.setProperty('--colab-hero-fade', fade);
        heroCopy.style.setProperty('--colab-hero-visibility', fade === 1 ? 'hidden' : 'visible');
        const heading = overview.contentDocument?.getElementById('overview-heading');
        const textOffset = heading?.getBoundingClientRect().top ?? 0;
        const progress = (detail.clientHeight - overviewTop) / (detail.clientHeight + textOffset);
        const mobileProgress = Math.min(1, Math.max(0, 1 - overviewTop / detail.clientHeight));
        document.body.style.setProperty('--colab-glass',
          mobileColab.matches ? mobileProgress : Math.min(1, Math.max(0, progress)));
        if (mobileColab.matches) {
          overview.contentDocument?.documentElement.style.setProperty('--overview-reveal', paused ? 1 : mobileProgress);
        }
      }
      const restingBottom = card.offsetTop + card.offsetHeight;
      const offset = Math.min(0, Math.max(0, overviewTop) - restingBottom);
      shell.style.setProperty('--product-card-offset', offset + 'px');
      document.body.classList.toggle('product-content-open', overviewTop <= 0);
    }
    if (colabReading) overview.addEventListener('load', () => {
      overview.contentDocument.documentElement.classList.add('studio-embedded');
      alignCard();
    }, {once: true});
    detail.onscroll = alignCard;
    productLayoutObserver = new ResizeObserver(alignCard);
    productLayoutObserver.observe(card);
    productLayoutObserver.observe(detail);
    alignCard();
    detail.querySelector('.viewStudy').onclick = () => {
      if (colabReading) {
        scrollToColabOverview(detail, overview, () => {
          const heading = overview.contentDocument?.getElementById('overview-heading');
          if (heading) {
            heading.tabIndex = -1;
            heading.focus({preventScroll: true});
          }
        });
      } else {
        overview.focus({preventScroll: true});
        detail.scrollTo({top: overview.offsetTop, behavior: reduced.matches ? 'instant' : 'smooth'});
      }
    };

  } else {
    renderProductBar(i);
    detail.replaceChildren();
  }
  detail.scrollTop = 0;
  if (reading) {
    productBarScroll = new AbortController();
    watchProductBarScroll(detail, detail.lastElementChild);
  }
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
setInterval(()=>{if(paused||expanded||document.hidden||$('phrase').hidden)return;const next=phrases[++phrase%phrases.length];let n=0;const id=setInterval(()=>{n+=2;$('phrase').textContent=next.slice(0,n)+next.slice(n).replace(/\S/g,()=>String.fromCharCode(65+Math.floor(Math.random()*26)));if(n>=next.length)clearInterval(id)},32)},6400);
window.addEventListener('hashchange',render);
motion();select(0);render();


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
