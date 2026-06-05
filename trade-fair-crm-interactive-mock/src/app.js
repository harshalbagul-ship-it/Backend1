import './styles.css';
import { user, customers as seedCustomers, meetings as seedMeetings, notes as seedNotes, followups as seedFollowups, allocations as seedAllocations, users as seedUsers } from './data/sampleData.js';

const screens = [
  ['login','01','Login'], ['home','02','Sales Home'], ['meetings','03','Meetings'], ['note','04','Add Note'],
  ['scan','05','Scanned Notes'], ['customer','06','Customer Profile'], ['followups','07','Follow-ups'],
  ['head','08','Head Dashboard'], ['allocation','09','Allocation'], ['admin','10','Admin']
];

const state = {
  role: 'Manager',
  selectedCustomerId: 'CUST-001',
  selectedMeetingId: 'MTG-001',
  meetingFilter: 'All',
  scanFilter: 'Pending',
  followupFilter: 'All',
  headFilter: 'All',
  allocationFilter: 'All',
  adminTab: 'Quality',
  search: '',
  toast: '',
  modal: null,
  customers: structuredClone(seedCustomers),
  meetings: structuredClone(seedMeetings),
  notes: structuredClone(seedNotes),
  followups: structuredClone(seedFollowups),
  allocations: structuredClone(seedAllocations),
  users: structuredClone(seedUsers),
  scanned: [
    { id:'SCAN-001', title:'Visiting Card - Al Noor Trading', customer:'Unmatched', type:'Visiting card', status:'Pending review', confidence:'82%', summary:'Possible buyer for banana and pomegranate. Contact card needs customer mapping.', image:'Card preview' },
    { id:'SCAN-002', title:'Handwritten note - Lulu Qatar', customer:'Lulu Qatar', type:'Handwritten OCR', status:'Match found', confidence:'91%', summary:'Buyer asked for weekly banana availability and stable pomegranate price.', image:'Notebook photo' },
    { id:'SCAN-003', title:'Booth photo - Grand Hyper Kuwait', customer:'Grand Hyper Kuwait', type:'Photo note', status:'Attached', confidence:'-', summary:'Photo captured after arils discussion. Linked to new SKU meeting.', image:'Booth image' }
  ],
  activity: [
    { customer:'Lulu Qatar', time:'Today 11:45', action:'Meeting note added by Aadesh' },
    { customer:'Lulu Qatar', time:'Today 12:10', action:'Follow-up created for quote draft' },
    { customer:'Grand Hyper Kuwait', time:'Today 03:05', action:'Support request raised to Head' },
    { customer:'Spinneys UAE', time:'Yesterday', action:'Retail packing note attached by Binoy' }
  ]
};

const $ = (s) => document.querySelector(s);
const page = () => (location.hash || '#login').replace('#','').split('?')[0];
const go = (id) => { location.hash = id; render(); };
const showToast = (message) => { state.toast = message; render(); setTimeout(()=>{ state.toast=''; render(); }, 1800); };
const getCustomer = (nameOrId = state.selectedCustomerId) => state.customers.find(c => c.id === nameOrId || c.name === nameOrId) || state.customers[0];
const getMeeting = (id = state.selectedMeetingId) => state.meetings.find(m => m.id === id) || state.meetings[0];
const tags = (arr = []) => arr.map(x=>`<span class="pill">${x}</span>`).join('');
const safe = (v='') => String(v).replace(/[&<>]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[s]));
const btn = (text, cls='', attrs='') => `<button class="btn ${cls}" ${attrs}>${text}</button>`;
const actionBtn = (text, action, cls='') => btn(text, cls, `data-action="${action}"`);
const goBtn = (text, target, cls='') => btn(text, cls, `data-go="${target}"`);
const tabBtn = (text, key, value, active) => `<button class="tab ${active===value?'active':''}" data-set="${key}" data-value="${value}">${text}</button>`;

function phone(label, content, topMarkup='', navActive=''){
  return `<div class="phone-wrap"><p class="page-label">${label}</p><main class="phone">${topMarkup}${content}${bottomNav(navActive)}</main></div>`;
}
function top(title, sub='', compact=false){
  return `<header class="top ${compact?'compact':''}"><div class="top-row"><div><p class="eyebrow">${compact?'Trade Fair CRM':'Good Morning'}</p><h1>${title}</h1><p class="event">${sub || user.event}</p></div><div class="avatar">${user.initials}</div></div>${compact?'':`<div class="search-card"><input value="${safe(state.search)}" data-action="search" placeholder="⌕ Search customer, meeting or note" /></div>`}</header>`;
}
function bottomNav(active){
  const items = [['home','⌂','Home'],['meetings','◷','Meetings'],['scan','◎','Scan'],['followups','☷','Tasks'],['head','◇','More']];
  return `<nav class="nav">${items.map(i=>`<div class="${active===i[0]?'active':''}" data-go="${i[0]}"><b>${i[1]}</b>${i[2]}</div>`).join('')}</nav>`;
}
function section(title, action=''){return `<div class="section-title"><h2>${title}</h2><span>${action}</span></div>`;}
function card({title, meta='', badge='', body='', actions=''}){
  const badgeClass = badge==='Overdue' || badge==='Fix' ? 'red' : badge==='Review' || badge==='Pending review' ? 'warm' : '';
  return `<article class="card"><div class="card-head"><div><h3>${title}</h3><p>${meta}</p></div>${badge?`<span class="badge ${badgeClass}">${badge}</span>`:''}</div>${body?`<div class="card-body">${body}</div>`:''}${actions?`<div class="card-body action-row">${actions}</div>`:''}</article>`;
}
function emptyCard(text){ return `<div class="card pad"><p>${text}</p></div>`; }

function login(){
  return phone('01 - Login', `<section class="login-content">
    <div class="logo-card"><div class="logo-leaf">IF</div></div>
    <h1>INI Farms</h1><p class="subtitle">Trade Fair Sales CRM</p>
    <div class="field">Email address</div><div class="field">Password</div>
    ${actionBtn('Login','mock-login','primary')}${actionBtn('Sign in with Google','google-login')}
    <p class="login-note">Access is assigned based on registered company email.<br>No manual role selection on login.</p>
  </section>`, '', '');
}

function home(){
  const mine = state.customers.filter(c=>c.owner==='Aadesh');
  const next = getCustomer('CUST-001');
  return phone('02 - Salesperson Home', `<section class="content">
    ${section('Today’s Desk','View all')}
    <div class="metrics"><div class="metric" data-go="meetings"><strong>05</strong><small>Meetings today</small></div><div class="metric urgent" data-go="followups"><strong>03</strong><small>Overdue follow-ups</small></div><div class="metric" data-set="headFilter" data-value="Hot"><strong>06</strong><small>Hot leads</small></div><div class="metric" data-go="scan"><strong>02</strong><small>Notes to attach</small></div></div>
    <div class="actions">${goBtn('＋ Add Note','note','primary')}${goBtn('📷 Scan Note','scan','primary')}${goBtn('Schedule Meeting','meetings')}${goBtn('Add Customer','customer')}</div>
    ${section('Next Meeting','11:00 AM')}
    ${card({title:`<span class="customer-link" data-customer="${next.id}">${next.name}</span>`, meta:'Hall 4, B21 · Buyer meeting<br/>Owner: Aadesh · Priority: High', badge:'Hot', body:tags(['Banana','Pomegranate','Retail Buyer']), actions:`${goBtn('Open meeting','meetings','small')}${goBtn('Add note','note','primary small')}${goBtn('Open profile','customer','small')}`})}
    ${section('My Allocated Customers','Quick open')}
    <div class="mini-list">${mine.map(c=>`<button data-customer="${c.id}" class="mini-card"><strong>${c.name}</strong><span>${c.country} · ${c.status}</span></button>`).join('')}</div>
    <section class="card pad"><h3>Today’s Focus</h3><div class="row"><span><i class="dot"></i>Banana price sheet updated</span><b>Live</b></div><div class="row"><span><i class="dot warm-dot"></i>3 notes need sorting</span><b>Pending</b></div><div class="row"><span><i class="dot"></i>2 follow-ups due today</span><b>Due</b></div></section>
  </section>`, top(user.name), 'home');
}

function meetingsScreen(){
  let list = state.meetings;
  if(state.meetingFilter !== 'All') list = list.filter(m=>m.status===state.meetingFilter || m.owner===state.meetingFilter);
  return phone('03 - Meetings / Schedule', `<section class="content compact-top">
    ${section('Today’s Schedule','Nearest slots')}
    <div class="tabs">${['All','Pending note','Scheduled','Need support','Completed','Aadesh'].map(v=>tabBtn(v,'meetingFilter',v,state.meetingFilter)).join('')}</div>
    ${list.map(m=>card({title:`<span class="customer-link" data-customer="${getCustomer(m.customer).id}">${m.customer}</span>`, meta:`${m.time} · ${m.location}<br>${m.purpose} · Owner: ${m.owner}`, badge:m.status, body:tags(m.products), actions:`${actionBtn('Mark complete','complete-meeting','small','')}<button class="btn primary small" data-meeting="${m.id}" data-go="note">Add Note</button><button class="btn small" data-meeting="${m.id}" data-go="scan">Scan / Attach</button><button class="btn small" data-customer="${getCustomer(m.customer).id}">Open Customer</button>${actionBtn('Request behalf','request-behalf','small')}`})).join('') || emptyCard('No meetings matching this filter.')}
    <section class="card pad"><h3>Meeting completion rule</h3><p>When a meeting is marked complete, note update is mandatory. Notes can be typed, dictated, scanned or attached from gallery.</p></section>
  </section>`, top('Meetings', 'Today · Fruit Attraction 2025', true), 'meetings');
}

function addNote(){
  const m = getMeeting();
  const c = getCustomer(m.customer);
  return phone('04 - Add Meeting Note', `<section class="content compact-top">
    ${section('Meeting Note','Draft')}
    <div class="select-line" data-action="open-customer-picker"><span>Customer: ${c.name}</span><b>Change</b></div>
    <div class="form-label">Meeting reference</div><div class="select-line" data-action="open-meeting-picker"><span>${m.id} · ${m.time} · ${m.location}</span><b>⌄</b></div>
    <div class="toolbar">${goBtn('Scan handwritten','scan','small')}${actionBtn('Take photo','take-photo','small')}${goBtn('Attach card','scan','small')}${actionBtn('AI structure','ai-structure','small')}</div>
    <div class="form-label">Note details</div><textarea class="textarea input-note" placeholder="Type meeting notes here...">Buyer discussed banana weekly supply, pomegranate availability and requested price confirmation after internal costing check.</textarea>
    <div class="form-label">Product interest</div><div class="card-body no-border">${tags([...new Set([...c.products,'Arils','Mango'])])}</div>
    <div class="form-label">Negotiation stage</div><div class="select-line"><span>Negotiation ongoing</span><b>⌄</b></div>
    <div class="form-label">Internal comment</div><textarea class="textarea input-comment small-area">Need Head input before quote if volume is confirmed.</textarea>
    <div class="wide-actions">${actionBtn('Save Draft','save-draft')}${actionBtn('Save Note','save-note','primary')}</div>
    ${actionBtn('Create follow-up task','create-followup','dark')}
  </section>`, top('Add Note','Linked to customer + meeting', true), 'meetings');
}

function scanHub(){
  let scans = state.scanned;
  if(state.scanFilter !== 'All') scans = scans.filter(s=>s.status===state.scanFilter || s.customer===state.scanFilter);
  return phone('05 - Scanned Notes Hub', `<section class="content compact-top">
    ${section('Capture Desk','Customer-linked')}
    <div class="actions">${actionBtn('📷 Camera','camera','primary')}${actionBtn('Upload Gallery','gallery','primary')}${actionBtn('Scan Card','scan-card')}${actionBtn('Personal Note','personal-note')}</div>
    ${section('My Allocated Customers','Quick attach')}
    ${state.customers.filter(c=>c.owner==='Aadesh').map(c=>card({title:`<span class="customer-link" data-customer="${c.id}">${c.name}</span>`, meta:`${c.country} · ${c.priority} priority<br>${c.status}`, badge:`${c.notes} notes`, body:tags(c.products), actions:`<button class="btn small" data-customer="${c.id}" data-go="note">Add note</button>${actionBtn('Upload image','upload-image','small')}${actionBtn('Attach card','attach-card','small')}<button class="btn primary small" data-customer="${c.id}">Open profile</button>`})).join('')}
    ${section('Review Inbox','OCR / AI')}
    <div class="tabs">${['All','Pending review','Match found','Attached','Lulu Qatar'].map(v=>tabBtn(v,'scanFilter',v,state.scanFilter)).join('')}</div>
    ${scans.map(s=>card({title:s.title, meta:`${s.type} · ${s.customer}<br>OCR confidence: ${s.confidence}`, badge:s.status, body:`<p>${s.summary}</p>`, actions:`${actionBtn('Preview','preview-scan','small')}<button class="btn small" data-scan="${s.id}" data-action="link-scan">Link customer</button>${s.customer==='Unmatched'?actionBtn('Create lead','create-lead','primary small'):`<button class="btn primary small" data-customer="${getCustomer(s.customer).id}">Open customer</button>`}`})).join('') || emptyCard('No scans for this filter.')}
  </section>`, top('Scanned Notes','Notes, images and visiting cards', true), 'scan');
}

function customerProfile(){
  const c = getCustomer();
  const customerNotes = state.notes.filter(n=>n.customer===c.name);
  const customerScans = state.scanned.filter(s=>s.customer===c.name);
  const customerFollowups = state.followups.filter(f=>f.customer===c.name);
  return phone('06 - Customer Profile', `<section class="content compact-top">
    <article class="card pad"><h3>${c.name}</h3><p>${c.country} · ${c.status} · Owner: ${c.owner}</p><div class="card-body no-border">${tags(c.products)}</div></article>
    ${section('Contact Details','Permission controlled')}
    <div class="card pad"><div class="row"><span>Contact person</span><strong>${c.contact}</strong></div><div class="row"><span>Phone / Mobile</span><strong>${c.phone || 'Missing'}</strong></div><div class="row"><span>Email</span><strong>${c.email}</strong></div><div class="row"><span>Website</span><strong>${c.website}</strong></div><div class="row"><span>LinkedIn / Social</span><strong>${c.linkedin}</strong></div></div>
    ${section('Linked Notes','Meeting + scanned')}
    ${customerNotes.map(n=>card({title:n.title, meta:`${n.type} · ${n.date} · Manager: ${n.manager}<br>${n.summary}`, badge:n.linkedCard==='-'?'Note':'Card linked', actions:`${actionBtn('Open note','open-note','small')}${actionBtn('Create follow-up','create-followup','small')}`})).join('') || emptyCard('No notes attached yet.')}
    ${section('Visiting Cards / Images','Linked assets')}
    ${customerScans.map(s=>card({title:s.title, meta:`${s.type} · ${s.status}<br>${s.summary}`, badge:s.image, actions:`${actionBtn('Preview','preview-scan','small')}${actionBtn('Detach','detach-scan','small')}`})).join('') || emptyCard('No cards/images attached yet.')}
    ${section('Open Follow-ups','Next action')}
    ${customerFollowups.map(f=>card({title:f.action, meta:`Due: ${f.due} · Owner: ${f.owner}<br>Source: ${f.source}`, badge:f.status, actions:`${actionBtn('Update status','update-followup','small')}`})).join('') || emptyCard('No open follow-ups.')}
    <div class="actions"><button class="btn primary" data-customer="${c.id}" data-go="note">Add Meeting Note</button><button class="btn primary" data-customer="${c.id}" data-go="scan">Upload Image / Card</button>${actionBtn('View Activity','view-activity')}${goBtn('Draft Message','followups')}</div>
  </section>`, top(c.name,'Customer master + activity history', true), 'home');
}

function followupsScreen(){
  let list = state.followups;
  if(state.followupFilter !== 'All') list = list.filter(f=>f.status===state.followupFilter || f.owner===state.followupFilter);
  const counts = {
    overdue: state.followups.filter(f=>f.status==='Overdue').length,
    today: state.followups.filter(f=>f.due==='Today').length,
    open: state.followups.length,
    drafts: 4
  };
  return phone('07 - Follow-ups', `<section class="content compact-top">
    ${section('Follow-up Queue','Customer-linked')}
    <div class="metrics"><div class="metric urgent"><strong>${String(counts.overdue).padStart(2,'0')}</strong><small>Overdue</small></div><div class="metric"><strong>${String(counts.today).padStart(2,'0')}</strong><small>Due today</small></div><div class="metric"><strong>${String(counts.open).padStart(2,'0')}</strong><small>Open tasks</small></div><div class="metric"><strong>${String(counts.drafts).padStart(2,'0')}</strong><small>Drafts pending</small></div></div>
    <div class="tabs">${['All','Overdue','Open','Internal','Aadesh'].map(v=>tabBtn(v,'followupFilter',v,state.followupFilter)).join('')}</div>
    ${list.map(f=>card({title:`<span class="customer-link" data-customer="${getCustomer(f.customer).id}">${f.customer}</span>`, meta:`Due: ${f.due} · Owner: ${f.owner}<br>${f.action}<br>Source: ${f.source}`, badge:f.status, actions:`<button class="btn small" data-customer="${getCustomer(f.customer).id}">Open customer</button>${actionBtn('Draft message','draft-message','primary small')}${actionBtn('Mark done','mark-followup-done','small')}`})).join('') || emptyCard('No follow-ups for this filter.')}
    <section class="card pad"><h3>Quick update</h3><textarea class="textarea small-area" placeholder="Add follow-up update / internal coordination comment..."></textarea>${actionBtn('Save update','save-update','primary')}</section>
  </section>`, top('Follow-ups','Tasks, reminders and drafts', true), 'followups');
}

function headDashboard(){
  let list = state.customers;
  if(state.headFilter !== 'All') list = list.filter(c=>c.owner===state.headFilter || c.status.includes(state.headFilter) || c.priority===state.headFilter);
  return phone('08 - Head Dashboard', `<section class="content compact-top">
    ${section('Control Centre','Senior Manager / Head')}
    <div class="metrics"><div class="metric"><strong>${state.customers.length}</strong><small>Total customers</small></div><div class="metric urgent"><strong>09</strong><small>Pending notes</small></div><div class="metric"><strong>${state.customers.filter(c=>c.status.includes('Hot')).length}</strong><small>Hot leads</small></div><div class="metric"><strong>${state.followups.filter(f=>f.status==='Overdue').length}</strong><small>Overdue follow-ups</small></div></div>
    <div class="tabs">${['All','Aadesh','Binoy','Krutik','High','Hot'].map(v=>tabBtn(v,'headFilter',v,state.headFilter)).join('')}</div>
    ${section('Full Customer List','Filter by manager')}
    <div class="table-card"><div class="table-row header"><span>Customer</span><span>Owner</span><span>Status</span></div>${list.map(c=>`<div class="table-row"><strong class="customer-link" data-customer="${c.id}">${c.name}</strong><span>${c.owner}</span><span>${c.status}</span></div>`).join('')}</div>
    ${section('Notes by Manager','Latest updates')}
    ${state.notes.map(n=>card({title:`<span class="customer-link" data-customer="${getCustomer(n.customer).id}">${n.customer}</span>`, meta:`Manager: ${n.manager} · ${n.type}<br>${n.summary}`, badge:n.followup, actions:`<button class="btn small" data-customer="${getCustomer(n.customer).id}">Open activity</button>${actionBtn('Request update','request-update','primary small')}`})).join('')}
    ${section('Activity History','Customer-wise')}
    <div class="card pad">${state.activity.map(a=>`<div class="row"><span>${a.customer}<br><small>${a.action}</small></span><strong>${a.time}</strong></div>`).join('')}</div>
    <div class="actions">${goBtn('Allocation','allocation','primary')}${actionBtn('Team movement','team-movement')}${actionBtn('Pipeline','pipeline')}${actionBtn('Export view','export-view')}</div>
  </section>`, top('Head Dashboard','All customers, team notes and activity', true), 'head');
}

function allocationScreen(){
  let list = state.allocations;
  if(state.allocationFilter !== 'All') list = list.filter(a=>a.status===state.allocationFilter || a.assignedTo===state.allocationFilter);
  return phone('09 - Allocation Screen', `<section class="content compact-top">
    ${section('Customer Allocation','Unassigned / Team')}
    <div class="tabs">${['All','Unassigned','Active','Aadesh','Krutik'].map(v=>tabBtn(v,'allocationFilter',v,state.allocationFilter)).join('')}</div>
    ${list.map(a=>card({title:a.customer, meta:`Assigned to: ${a.assignedTo}<br>Purpose: ${a.purpose} · Due: ${a.due}`, badge:a.status, actions:`${a.customer.startsWith('New Card')?goBtn('View card','scan','small'):`<button class="btn small" data-customer="${getCustomer(a.customer).id}">Open profile</button>`}${actionBtn('View card','view-card','small')}${actionBtn('Assign / Reassign','assign','primary small')}`})).join('') || emptyCard('No allocations for this filter.')}
    <section class="card pad"><h3>Allocation rule</h3><p>After allocation, the customer appears in the Manager / Sales Manager “My Allocated Customers” list for direct note upload and meeting tracking.</p></section>
  </section>`, top('Allocation','Assign customers to team', true), 'head');
}

function adminDashboard(){
  const missingPhone = state.customers.filter(c=>!c.phone || c.phone==='-');
  const tab = state.adminTab;
  return phone('10 - Admin Dashboard', `<section class="content compact-top">
    ${section('Admin Control','Master data')}
    <div class="actions">${actionBtn('Upload Excel / CSV','upload-master','primary')}${actionBtn('Download Template','download-template')}${actionBtn('User Access','user-access','primary')}${actionBtn('Review Duplicates','review-duplicates')}</div>
    <div class="tabs">${['Quality','Roles','Integrations'].map(v=>tabBtn(v,'adminTab',v,tab)).join('')}</div>
    ${tab==='Quality' ? adminQuality(missingPhone) : tab==='Roles' ? adminRoles() : adminIntegrations()}
  </section>`, top('Admin Dashboard','Customer master and access control', true), 'head');
}
function adminQuality(missingPhone){
  return `${section('Data Quality Queue','Needs review')}
    ${card({title:'Missing phone numbers', meta:`${missingPhone.length || 12} customers have no phone/mobile number in customer master`, badge:'Fix', actions:actionBtn('Open queue','open-missing','small')})}
    ${card({title:'Duplicate customer names', meta:'Lulu UAE / LULU HYPERMARKET LLC needs standardisation', badge:'Review', actions:actionBtn('Merge / map','merge-duplicates','small')})}
    <div class="table-card"><div class="table-row header"><span>Issue</span><span>Owner</span><span>Status</span></div><div class="table-row"><strong>Phone missing</strong><span>Admin</span><span>Open</span></div><div class="table-row"><strong>Name duplicate</strong><span>Admin</span><span>Review</span></div></div>`;
}
function adminRoles(){
  return `${section('Role Routing','Email based')}
    <div class="table-card"><div class="table-row header"><span>User</span><span>Role</span><span>Access</span></div>${state.users.map(u=>`<div class="table-row"><strong>${u.name}</strong><span>${u.role.split(' / ')[0]}</span><span>${u.access}</span></div>`).join('')}</div>
    ${actionBtn('Add user role','add-user-role','primary')}`;
}
function adminIntegrations(){
  return `${section('Integrations','Status')}
    <div class="card pad"><div class="row"><span>Google login</span><strong>Planned</strong></div><div class="row"><span>OCR / AI review</span><strong>Planned</strong></div><div class="row"><span>Gmail draft only</span><strong>Planned</strong></div><div class="row"><span>Calendar sync</span><strong>Planned</strong></div></div>
    ${actionBtn('Copy integration checklist','copy-checklist','primary')}`;
}

const renderers = { login, home, meetings:meetingsScreen, note:addNote, scan:scanHub, customer:customerProfile, followups:followupsScreen, head:headDashboard, allocation:allocationScreen, admin:adminDashboard };

function shell(content, active){
  return `<div class="app-shell"><aside class="sidebar"><div class="brand"><div class="brand-mark">IF</div><div><h1>INI Farms CRM</h1><p>Trade fair lead tracking app</p></div></div><div class="hint"><b>Interactive mock:</b> buttons, tabs, customer links and sample save actions now work with local sample data. Supabase is still not connected.</div><div class="role-strip"><span class="role-chip ${state.role==='Manager'?'active':''}" data-role="Manager">Manager</span><span class="role-chip ${state.role==='Head'?'active':''}" data-role="Head">Head</span><span class="role-chip ${state.role==='Admin'?'active':''}" data-role="Admin">Admin</span></div><hr style="border:0;border-top:1px solid #EEF2F0;margin:16px 0"><div class="nav-list">${screens.map(s=>`<button class="nav-btn ${active===s[0]?'active':''}" data-go="${s[0]}"><span>${s[1]} · ${s[2]}</span><small>›</small></button>`).join('')}</div></aside><section class="workspace">${content}<aside class="side-note"><h2>Build status</h2><p><b>Stage:</b> interactive front-end mock.</p><p>Now you can test inside-page tabs, customer profile links, note save mock, follow-up actions, Head filters, allocation filters and Admin tabs.</p><p><b>Next:</b> Supabase tables, login role routing and file upload.</p></aside></section></div>${state.toast?`<div class="toast">${state.toast}</div>`:''}${state.modal?modalMarkup():''}`;
}
function modalMarkup(){
  return `<div class="modal-backdrop" data-action="close-modal"><div class="modal" onclick="event.stopPropagation()"><h2>${state.modal.title}</h2><p>${state.modal.body}</p><div class="wide-actions">${actionBtn('Close','close-modal')}${state.modal.confirm?actionBtn(state.modal.confirm,state.modal.action,'primary'):''}</div></div></div>`;
}

function render(){
  const active = page();
  const screen = renderers[active] ? active : 'login';
  $('#app').innerHTML = shell(renderers[screen](), screen);
  bindEvents();
}
function bindEvents(){
  document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',(e)=>{
    const meeting = e.currentTarget.dataset.meeting;
    const customer = e.currentTarget.dataset.customer;
    if(meeting) state.selectedMeetingId = meeting;
    if(customer) state.selectedCustomerId = customer;
    go(e.currentTarget.dataset.go);
  }));
  document.querySelectorAll('[data-customer]').forEach(el=>el.addEventListener('click',(e)=>{
    state.selectedCustomerId = e.currentTarget.dataset.customer;
    go('customer');
  }));
  document.querySelectorAll('[data-role]').forEach(el=>el.addEventListener('click',(e)=>{
    state.role = e.currentTarget.dataset.role;
    go(state.role==='Head'?'head':state.role==='Admin'?'admin':'home');
  }));
  document.querySelectorAll('[data-set]').forEach(el=>el.addEventListener('click',(e)=>{
    state[e.currentTarget.dataset.set] = e.currentTarget.dataset.value;
    render();
  }));
  document.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',handleAction));
  document.querySelectorAll('input[data-action="search"]').forEach(el=>el.addEventListener('input',(e)=>{ state.search=e.target.value; }));
}
function handleAction(e){
  const action = e.currentTarget.dataset.action;
  const scanId = e.currentTarget.dataset.scan;
  const actions = {
    'mock-login':()=>go(state.role==='Head'?'head':state.role==='Admin'?'admin':'home'),
    'google-login':()=>showToast('Google login will route by registered company email in Supabase Auth.'),
    'complete-meeting':()=>{ getMeeting().status='Completed'; showToast('Meeting marked complete. Note is required before final close.'); },
    'request-behalf':()=>showToast('Support request sent to Head / teammate in mock mode.'),
    'take-photo':()=>showToast('Camera capture will be connected in file upload stage.'),
    'ai-structure':()=>showToast('AI structure preview applied to note draft.'),
    'save-draft':()=>showToast('Note saved as draft in local mock data.'),
    'save-note':()=>saveNote(),
    'create-followup':()=>createFollowup(),
    'camera':()=>showToast('Camera capture simulated. File upload will come with Supabase Storage.'),
    'gallery':()=>showToast('Gallery upload simulated.'),
    'scan-card':()=>showToast('Visiting card scan added to review inbox.'),
    'personal-note':()=>showToast('Personal note saved to sort later.'),
    'upload-image':()=>showToast('Image attached to selected customer in mock flow.'),
    'attach-card':()=>showToast('Visiting card attached to selected customer in mock flow.'),
    'preview-scan':()=>{ state.modal={title:'Preview attachment', body:'This is where the scanned note / visiting card image preview will open. In Supabase stage, this will read from Storage.'}; render(); },
    'link-scan':()=>linkScan(scanId),
    'create-lead':()=>createLead(),
    'detach-scan':()=>showToast('Attachment detached in mock mode.'),
    'open-note':()=>{ state.modal={title:'Meeting note details', body:'Full note details, attachments and follow-up history will be shown here.'}; render(); },
    'view-activity':()=>{ state.modal={title:'Customer activity history', body:state.activity.map(a=>`${a.time}: ${a.customer} - ${a.action}`).join('\n')}; render(); },
    'draft-message':()=>{ state.modal={title:'Draft customer message', body:'Dear Customer, thank you for meeting us at Fruit Attraction. We will share the required details shortly. This will later create Gmail draft only, not auto-send.'}; render(); },
    'mark-followup-done':()=>showToast('Follow-up marked done in mock mode.'),
    'update-followup':()=>showToast('Follow-up status updated.'),
    'save-update':()=>showToast('Update saved to activity history.'),
    'request-update':()=>showToast('Update request sent to manager.'),
    'team-movement':()=>showToast('Team movement filter will open here.'),
    'pipeline':()=>showToast('Pipeline view will open here.'),
    'export-view':()=>showToast('Export view prepared for Head dashboard.'),
    'view-card':()=>go('scan'),
    'assign':()=>{ state.modal={title:'Assign / Reassign', body:'Select Manager / Sales Manager and due date. This will update Allocations table later.', confirm:'Assign to Aadesh', action:'confirm-assign'}; render(); },
    'confirm-assign':()=>{ state.modal=null; showToast('Customer assigned to Aadesh in mock mode.'); },
    'upload-master':()=>showToast('Excel/CSV upload will connect to Admin import later.'),
    'download-template':()=>showToast('Template file is included in docs folder.'),
    'user-access':()=>{ state.adminTab='Roles'; render(); },
    'review-duplicates':()=>showToast('Duplicate review queue opened in mock mode.'),
    'open-missing':()=>showToast('Missing phone number queue opened.'),
    'merge-duplicates':()=>showToast('Duplicate mapping saved in mock mode.'),
    'add-user-role':()=>showToast('User role add form will open here.'),
    'copy-checklist':()=>showToast('Integration checklist copied in mock mode.'),
    'close-modal':()=>{ state.modal=null; render(); },
    'open-customer-picker':()=>showToast('Customer picker will open here. For now use customer profile links.'),
    'open-meeting-picker':()=>showToast('Meeting picker will open here.')
  };
  (actions[action] || (()=>showToast(`${action} clicked`)))();
}
function saveNote(){
  const m = getMeeting();
  const c = getCustomer(m.customer);
  state.notes.unshift({ id:`NOTE-${String(state.notes.length+1).padStart(3,'0')}`, customer:c.name, manager:user.name, type:'Meeting note', date:'Now', title:'New trade fair note', summary:'Saved from Add Meeting Note screen in interactive mock.', linkedCard:'-', followup:'Review pending' });
  c.notes += 1;
  state.activity.unshift({ customer:c.name, time:'Now', action:`New note added by ${user.name}` });
  showToast('Note saved and linked to customer profile.');
}
function createFollowup(){
  const c = getCustomer(getMeeting().customer);
  state.followups.unshift({ id:`FUP-${String(state.followups.length+1).padStart(3,'0')}`, customer:c.name, due:'Tomorrow', owner:user.name, status:'Open', source:'New note', action:'Follow-up created from note screen' });
  state.activity.unshift({ customer:c.name, time:'Now', action:'Follow-up created from note' });
  showToast('Follow-up created and linked to customer.');
}
function linkScan(scanId){
  const scan = state.scanned.find(s=>s.id===scanId) || state.scanned[0];
  const c = getCustomer();
  scan.customer = c.name;
  scan.status = 'Attached';
  c.cards += 1;
  state.activity.unshift({ customer:c.name, time:'Now', action:`${scan.title} linked to customer profile` });
  showToast(`Scan linked to ${c.name}.`);
}
function createLead(){
  if(state.customers.find(c=>c.name==='Al Noor Trading')) return showToast('Al Noor Trading already exists.');
  const c = { id:'CUST-005', name:'Al Noor Trading', country:'UAE', contact:'From visiting card', phone:'-', email:'-', website:'-', linkedin:'-', priority:'Medium', owner:'Unassigned', products:['Banana','Pomegranate'], status:'New lead', nextFollowup:'Review', notes:0, cards:1 };
  state.customers.push(c);
  state.allocations.push({ customer:c.name, assignedTo:'Unassigned', by:'System', purpose:'New lead from visiting card', due:'Now', status:'Unassigned' });
  state.scanned.find(s=>s.id==='SCAN-001').customer = c.name;
  state.scanned.find(s=>s.id==='SCAN-001').status = 'Attached';
  state.selectedCustomerId = c.id;
  showToast('New lead created from visiting card.');
}

window.addEventListener('hashchange', render);
render();
