const productRoot=document.querySelector('product-content').shadowRoot;

function setupFaqHold(summary) {
  const details = summary.parentElement;
  const label = summary.querySelector('.faq-label');
  const duration = 750;
  let timer;
  let openedByHold = false;
  summary.style.setProperty('--hold-duration', duration + 'ms');

  function updateLabel() {
    label.textContent = details.open ? 'Close FAQs' : 'Hold for FAQs';
  }

  function cancelHold() {
    clearTimeout(timer);
    summary.classList.remove('holding');
  }

  summary.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    openedByHold = false;
    if (details.open) return;
    summary.setPointerCapture(event.pointerId);
    summary.classList.add('holding');
    timer = setTimeout(() => {
      cancelHold();
      openedByHold = true;
      details.open = true;
    }, duration);
  });

  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    summary.addEventListener(type, cancelHold);
  }
  window.addEventListener('blur', cancelHold);
  summary.addEventListener('contextmenu', event => event.preventDefault());
  summary.addEventListener('click', event => {
    // Leave native keyboard and assistive technology activation intact.
    if (event.detail && (!details.open || openedByHold)) event.preventDefault();
  });
  details.addEventListener('toggle', updateLabel);
  updateLabel();
}

setupFaqHold(productRoot.querySelector('.faq-hold'));

const factories = Object.assign({}, ...self.webpackChunk_N_E.map(chunk=>chunk[1]));
const jsx = (tag, props, key) => React.createElement(tag, key == null ? props : {...props,key});
const modules = {2265: React, 7437:{jsx,jsxs:jsx,Fragment:React.Fragment}};
function getModule(id) {
 if (modules[id]) return modules[id];
 const mod={exports:{}}; factories[id](mod,mod.exports,getModule);return modules[id]=mod.exports;
}
getModule.n=value=>()=>value;
getModule.d=(exports,getters)=>Object.defineProperties(exports,Object.fromEntries(Object.entries(getters).map(([k,get])=>[k,{get}])));
for(const [id,component,props] of [['chat-demo',2925,{editorial:true}],['preview-demo',2411,{}]]){
 const el=productRoot.getElementById(id);
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();ReactDOM.createRoot(el).render(jsx(getModule(component).default,props));}});
 observer.observe(el);
}
const {
  useState,
  useMemo
} = React;
const styles = getModule(6279);
const {
  e0: ArrowIcon,
  nQ: CheckIcon
} = getModule(3440);
const colabPlans = [{
  name: "PhD",
  price: "$12",
  period: "per month",
  description: "For doctoral researchers and academics managing research, writing, deadlines, and collaboration.",
  features: ["Research projects and milestones", "Notes, decisions, and files", "Overleaf access", "AI research assistance"],
  action: "Select PhD plan"
}, {
  name: "Professional",
  price: "$29",
  period: "per month",
  description: "For professionals, consultants, and project managers coordinating multiple projects.",
  features: ["Multiple active projects", "Client and guest collaboration", "Previews and contextual feedback", "Expanded AI and compute"],
  action: "Select Professional plan"
}, {
  name: "Corporate",
  price: "$35",
  period: "per user / month · 5 user minimum",
  description: "For organizations that need shared knowledge, greater capacity, identity, and team controls.",
  features: ["High-capacity projects and previews", "Pooled AI allowance", "Organization identity", "Team onboarding and controls"],
  action: "Contact sales"
}, {
  name: "Custom coLab",
  price: "Configured",
  period: "according to your requirements",
  description: "For specialized workflows, infrastructure, integrations, capacity, or support requirements.",
  features: ["Choose the capabilities you need", "Match users, storage, AI, and compute", "Specialized integrations", "Guided configuration"],
  action: "Request custom plan",
  featured: true
}];
"use client";
const questions = [{
  key: "work",
  label: "Which best describes your work?",
  options: [["research", "Research or academic work"], ["professional", "Independent professional"], ["team", "Product, creative, or project team"], ["organization", "Organization or company"]]
}, {
  key: "people",
  label: "How many people need the workspace?",
  options: [["one", "Just me"], ["small", "2–5 people"], ["large", "6 or more"]]
}, {
  key: "needs",
  label: "What kind of setup do you need?",
  options: [["standard", "Projects, knowledge, collaboration, and AI"], ["research", "Research tools and Overleaf"], ["special", "Specialized AI, compute, integrations, or infrastructure"]]
}];
function recommendation(answers) {
  if (answers.needs === "special") return ["Custom coLab", "A tailored setup can match specialized AI, compute, integration, infrastructure, and support requirements."];
  if (answers.people === "large" || answers.work === "organization") return ["Corporate", "Corporate adds organizational capacity, shared allowances, identity, onboarding, and team controls."];
  if (answers.work === "research" || answers.needs === "research") return ["PhD", "PhD includes research projects, knowledge storage, Overleaf, collaboration, and AI assistance."];
  return ["Professional", "Professional includes support for independent and small-team work across multiple projects, clients, previews, and AI-assisted workflows."];
}
function ColabPlanFinder() {
  const [answers, setAnswers] = useState({
    work: "",
    people: "",
    needs: ""
  });
  const complete = questions.every(question => answers[question.key]);
  const result = useMemo(() => recommendation(answers), [answers]);
  return /*#__PURE__*/React.createElement("div", {
    className: styles.planFinder
  }, /*#__PURE__*/React.createElement("div", {
    className: styles.finderIntro
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "Plan recommendation"), /*#__PURE__*/React.createElement("h3", null, "Select one answer in each category."), /*#__PURE__*/React.createElement("p", null, "The result identifies a starting package. The final configuration can change according to your requirements.")), /*#__PURE__*/React.createElement("div", {
    className: styles.finderQuestions
  }, questions.map((question, index) => /*#__PURE__*/React.createElement("fieldset", {
    key: question.key
  }, /*#__PURE__*/React.createElement("legend", null, /*#__PURE__*/React.createElement("span", null, String(index + 1).padStart(2, "0")), question.label), /*#__PURE__*/React.createElement("div", null, question.options.map(([value, label]) => /*#__PURE__*/React.createElement("label", {
    key: value,
    className: answers[question.key] === value ? styles.selectedOption : ""
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: question.key,
    value: value,
    checked: answers[question.key] === value,
    onChange: () => setAnswers(current => ({
      ...current,
      [question.key]: value
    }))
  }), /*#__PURE__*/React.createElement("span", null, label), answers[question.key] === value ? /*#__PURE__*/React.createElement(CheckIcon, null) : null)))))), /*#__PURE__*/React.createElement("div", {
    className: styles.finderResult,
    "aria-live": "polite"
  }, complete ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("small", null, "RECOMMENDED PLAN"), /*#__PURE__*/React.createElement("h3", null, result[0]), /*#__PURE__*/React.createElement("p", null, result[1]), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gradient",
    href: "https://colab.neurasense.io/signup",
    target: "_blank",
    rel: "noreferrer"
  }, "Select ", result[0], " ", /*#__PURE__*/React.createElement(ArrowIcon, null))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("small", null, "PLAN RECOMMENDATION"), /*#__PURE__*/React.createElement("h3", null, "Complete the three selections."), /*#__PURE__*/React.createElement("p", null, "No information is submitted from this form. Each answer can be changed."))));
}

/**
 * Preserved coLab pricing UI. This component is intentionally not connected
 * to the public coLab page while access is limited to requests and invitations.
 */
function Pricing() {
  return /*#__PURE__*/React.createElement("section", {
    className: `section ${styles.pricingSection}`,
    id: "pricing"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("details", {
    className: styles.pricingGuideDisclosure
  }, /*#__PURE__*/React.createElement("summary", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Plans and custom configurations"), /*#__PURE__*/React.createElement("span", null, "+")), /*#__PURE__*/React.createElement("div", {
    className: styles.pricingGuideContent
  }, /*#__PURE__*/React.createElement("p", {
    className: "lead max-w-2xl"
  }, "Registration collects information about the user, projects, collaborators, required capabilities, and expected AI use. coLab then recommends a package or prepares a custom configuration. These prices are provisional examples."), /*#__PURE__*/React.createElement("div", {
    className: styles.planSteps
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "1"), " Provide requirements"), /*#__PURE__*/React.createElement(ArrowIcon, null), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "2"), " Review the recommendation"), /*#__PURE__*/React.createElement(ArrowIcon, null), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "3"), " Activate selected capabilities")), /*#__PURE__*/React.createElement(ColabPlanFinder, null))), /*#__PURE__*/React.createElement("div", {
    className: styles.pricingGrid
  }, colabPlans.map(plan => /*#__PURE__*/React.createElement("article", {
    className: `card ${plan.featured ? "card-featured" : ""}`,
    key: plan.name
  }, /*#__PURE__*/React.createElement("div", {
    className: styles.planHead
  }, /*#__PURE__*/React.createElement("h3", null, plan.name), plan.featured ? /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, "Custom configuration") : null), /*#__PURE__*/React.createElement("p", {
    className: styles.price
  }, plan.price), /*#__PURE__*/React.createElement("small", null, plan.period), /*#__PURE__*/React.createElement("p", null, plan.description), /*#__PURE__*/React.createElement("ul", null, plan.features.map(feature => /*#__PURE__*/React.createElement("li", {
    key: feature
  }, /*#__PURE__*/React.createElement(CheckIcon, null), feature))), /*#__PURE__*/React.createElement("a", {
    className: plan.featured ? "btn btn-gradient" : "btn btn-bordered",
    href: "https://colab.neurasense.io/signup",
    target: "_blank",
    rel: "noreferrer"
  }, plan.action, /*#__PURE__*/React.createElement(ArrowIcon, null)))))));
}
const pricingHost=productRoot.getElementById('pricing-container');
// Let the studio detail pane own scrolling across the hero and the full product page.
const studioFrame = window.frameElement;
function fitStudioFrame() {
  if (studioFrame) studioFrame.style.height = Math.ceil(document.body.getBoundingClientRect().height) + 'px';
}
if (studioFrame) {
  // The frame grows with the entire product page. Size the intro to the outer scroll pane.
  const pane = studioFrame.parentElement;
  const sizeOverview = () => {
    document.documentElement.style.setProperty('--overview-height', pane.clientHeight + 'px');
  };
  sizeOverview();
  new ResizeObserver(sizeOverview).observe(pane);
  document.documentElement.style.overflowY = 'clip';
  new ResizeObserver(fitStudioFrame).observe(document.body);
  fitStudioFrame();
}
// Observe the windows themselves so their captions stay in the normal reading flow.
const desktopMotion = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
const entranceObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entranceObserver.unobserve(entry.target);
    entry.target.classList.remove('awaiting-entry');
    if (!desktopMotion.matches || studioFrame?.ownerDocument.body.classList.contains('paused')) continue;
    entry.target.classList.add('entered-view');
    Promise.allSettled(entry.target.getAnimations().map(animation => animation.finished))
      .then(() => entry.target.classList.remove('entered-view'));
  }
});

for (const id of ['communication', 'academic']) {
  const scene = productRoot.getElementById(id).querySelector('[class*="appScene"]');
  if (desktopMotion.matches && !studioFrame?.ownerDocument.body.classList.contains('paused')) {
    scene.classList.add('awaiting-entry');
  }
  entranceObserver.observe(scene);
}
const comparisonScroll = productRoot.getElementById('comparison-scroll');
const comparisonHint = productRoot.getElementById('comparison-hint');
function updateComparisonHint() {
  const overflows = comparisonScroll.scrollWidth > comparisonScroll.clientWidth + 1;
  comparisonHint.hidden = !overflows;
  if (overflows) {
    comparisonScroll.tabIndex = 0;
    comparisonScroll.setAttribute('aria-describedby', comparisonHint.id);
  } else {
    comparisonScroll.removeAttribute('tabindex');
    comparisonScroll.removeAttribute('aria-describedby');
  }
}
const comparisonObserver = new ResizeObserver(updateComparisonHint);
comparisonObserver.observe(comparisonScroll);
comparisonObserver.observe(comparisonScroll.querySelector('table'));
updateComparisonHint();

function targetSection(){
  const id=location.hash.slice(1);
  pricingHost.hidden=id!=='pricing';
  const target=id==='pricing'?pricingHost:productRoot.getElementById(id);
  fitStudioFrame();
  if(target)target.scrollIntoView();
}
ReactDOM.createRoot(pricingHost).render(React.createElement(Pricing));
window.addEventListener('hashchange',targetSection);
window.addEventListener('load',targetSection);
