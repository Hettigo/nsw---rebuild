// Small, illustrative product sequences. Each frame holds a complete readable state.
const studies = [
  {
    slug: 'nsqr', label: 'Dynamic code', stages: ['Print', 'Redirect', 'Measure'],
    frames: [
      ['Spring edition', 'Destination', '/spring', 'Printed campaign', 'One code on the printed edition.', 'Destination can be edited'],
      ['Summer edition', 'Destination', '/summer', 'Destination update', 'The printed code now opens the summer edition.', 'Print artwork stays in circulation'],
      ['Campaign activity', 'New scans', '128', 'Scan analytics', 'Review visits after the destination change.', 'Illustrative campaign data']
    ]
  },
  {
    slug: 'vault', label: 'Secure storage', stages: ['Select', 'Encrypt', 'Store'],
    frames: [
      ['research-notes.pdf', 'Local device', '2.4 MB', 'File selected', 'The document starts on the owner’s device.', 'Preparing local encryption'],
      ['Encrypting locally', 'File payload', '7A 2F', 'Client-side operation', 'File contents become ciphertext before transfer.', 'Encryption takes place on the device'],
      ['Encrypted file stored', 'Storage', 'Ciphertext', 'Remote storage', 'An encrypted manifest describes the stored file.', 'Policy governs access']
    ]
  },
  {
    slug: 'presence', label: 'Attendance register', stages: ['Open', 'Check in', 'Export'],
    frames: [
      ['Design seminar', 'Session opens', '09:00', 'Morning attendance', 'The organiser opens the session for its members.', 'Invited members only'],
      ['Roster updated', 'Checked in', '18 / 20', 'Session register', 'A new QR check-in appears beside the attendee.', 'Latest arrival · 09:07'],
      ['Session report', 'Export', 'CSV', 'Attendance records', 'Export the register for the selected session.', '20 registered members']
    ]
  },
  {
    slug: 'lipd-hub', label: 'Lipid research', stages: ['Review', 'Group', 'Refer'],
    frames: [
      ['Longitudinal record', 'Visits', '04', 'Illustrative record', 'Review measurements collected across visits.', 'Synthetic research example'],
      ['Pattern review', 'Evidence', 'Grouped', 'Review workspace', 'Keep related observations together for review.', 'Four linked visits'],
      ['Referral pathway', 'Review state', 'Prepared', 'Research workflow', 'Carry the reviewed evidence into the referral.', 'Prepared for specialist review']
    ]
  },
  {
    slug: 'aes', label: 'Essay assessment', stages: ['Read', 'Score', 'Respond'],
    frames: [
      ['Climate and cities', 'Submission', '842 words', 'Essay review', 'Read the submission in its original context.', 'Illustrative essay'],
      ['Rubric review', 'Structure', '81 / 100', 'Scoring dimensions', 'Review structure alongside ideas and evidence.', 'Illustrative evaluation'],
      ['Writer feedback', 'Revision', 'Evidence', 'Feedback summary', 'Connect the final claim to a specific example.', 'Suggested next revision']
    ]
  }
];
function studyPanel(data) {
  const wrap=document.createElement('section');
  wrap.className='study';
  wrap.innerHTML='<div class="studyHead"><strong></strong><span>Workflow study</span></div><div class="studyFrame"><small></small><h2></h2><div class="readout"><span></span><b></b></div><p></p><small class="note"></small></div><div class="steps"></div>';
  wrap.querySelector('strong').textContent=data.label;
  const controls=wrap.querySelector('.steps');
  function show(n){
    const [title,key,value,context,copy,note]=data.frames[n];
    const frame=wrap.querySelector('.studyFrame');
    frame.querySelector('small').textContent=context;
    frame.querySelector('h2').textContent=title;
    frame.querySelector('.readout span').textContent=key;
    frame.querySelector('b').textContent=value;
    frame.querySelector('p').textContent=copy;
    frame.querySelector('.note').textContent=note;
    [...controls.children].forEach((el,k)=>{el.classList.toggle('current',k===n);el.setAttribute('aria-pressed',String(k===n))});
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)frame.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280});
  }
  data.stages.forEach((step,n)=>{
    const el=document.createElement('button');
    el.textContent=step;
    el.onclick=()=>show(n);
    controls.append(el);
  });
  show(0);
  return wrap;
}

const workflow = document.querySelector('.workflow');
const study = studies.find(entry => entry.slug === workflow.dataset.product);
workflow.append(studyPanel(study));
