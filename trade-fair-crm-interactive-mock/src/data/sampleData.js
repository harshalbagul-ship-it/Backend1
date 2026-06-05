export const user = {
  name: 'Aadesh',
  initials: 'AS',
  email: 'aadesh@inifarms.com',
  role: 'Manager / Sales Manager',
  event: 'Fruit Attraction 2025 · Madrid'
};

export const customers = [
  { id:'CUST-001', name:'Lulu Qatar', country:'Qatar', contact:'Mr. Ahmed Khan', phone:'+974 5555 0123', email:'buyer@luluqatar.com', website:'luluqatar.com', linkedin:'LinkedIn / Company page', priority:'High', owner:'Aadesh', products:['Banana','Pomegranate'], status:'Hot lead', nextFollowup:'Today', notes:3, cards:1 },
  { id:'CUST-002', name:'Spinneys UAE', country:'UAE', contact:'Ms. Sara Ali', phone:'+971 50 111 4590', email:'fresh@spinneys.ae', website:'spinneys.com', linkedin:'LinkedIn / Company page', priority:'Medium', owner:'Binoy', products:['Grapes','Mango'], status:'Negotiation ongoing', nextFollowup:'Tomorrow', notes:2, cards:1 },
  { id:'CUST-003', name:'Soon Huat Malaysia', country:'Malaysia', contact:'Mr. Lim', phone:'+60 12 222 1100', email:'purchase@soonhuat.my', website:'soonhuat.my', linkedin:'LinkedIn / Company page', priority:'Medium', owner:'Krutik', products:['Banana'], status:'Sample requested', nextFollowup:'08 Jun', notes:1, cards:0 },
  { id:'CUST-004', name:'Grand Hyper Kuwait', country:'Kuwait', contact:'Procurement Team', phone:'+965 2222 0199', email:'procurement@grandhyper.kw', website:'grandhyper.com', linkedin:'LinkedIn / Company page', priority:'High', owner:'Aadesh', products:['Pomegranate','Arils'], status:'Meeting pending', nextFollowup:'Today', notes:0, cards:0 }
];

export const meetings = [
  { id:'MTG-001', customer:'Lulu Qatar', time:'11:00 AM', location:'Hall 4, B21', owner:'Aadesh', priority:'High', status:'Pending note', products:['Banana','Pomegranate'], purpose:'Buyer meeting', noteStatus:'Note required' },
  { id:'MTG-002', customer:'Spinneys UAE', time:'01:30 PM', location:'Hall 3, C09', owner:'Binoy', priority:'Medium', status:'Scheduled', products:['Grapes','Mango'], purpose:'Existing customer review', noteStatus:'No note yet' },
  { id:'MTG-003', customer:'Grand Hyper Kuwait', time:'03:00 PM', location:'INI booth', owner:'Aadesh', priority:'High', status:'Need support', products:['Arils','Pomegranate'], purpose:'New SKU discussion', noteStatus:'Request support' },
  { id:'MTG-004', customer:'Soon Huat Malaysia', time:'04:15 PM', location:'Hall 5, A11', owner:'Krutik', priority:'Medium', status:'Completed', products:['Banana'], purpose:'Follow-up meeting', noteStatus:'Note saved' }
];

export const notes = [
  { id:'NOTE-001', customer:'Lulu Qatar', manager:'Aadesh', type:'Meeting note', date:'Today', title:'Banana + pomegranate requirement', summary:'Buyer asked for weekly banana availability and premium pomegranate pricing. Follow-up quote to be drafted.', linkedCard:'VC-011', followup:'Quote draft pending' },
  { id:'NOTE-002', customer:'Spinneys UAE', manager:'Binoy', type:'Scanned note', date:'Today', title:'Retail packing discussion', summary:'Interested in retail-ready grapes and mango seasonal window. Card image attached.', linkedCard:'VC-012', followup:'Send product profile' },
  { id:'NOTE-003', customer:'Lulu Qatar', manager:'Aadesh', type:'Handwritten OCR', date:'Yesterday', title:'Previous year supply feedback', summary:'Good response on banana quality, wants stable pricing and better update before dispatch.', linkedCard:'-', followup:'Internal pricing check' }
];

export const followups = [
  { id:'FUP-001', customer:'Lulu Qatar', due:'Today', owner:'Aadesh', status:'Overdue', source:'MTG-001 + NOTE-001', action:'Draft quote message after pricing confirmation' },
  { id:'FUP-002', customer:'Spinneys UAE', due:'Tomorrow', owner:'Binoy', status:'Open', source:'NOTE-002', action:'Share retail packing photos and product range' },
  { id:'FUP-003', customer:'Grand Hyper Kuwait', due:'Today', owner:'Aadesh', status:'Internal', source:'MTG-003', action:'Ask Head to support high priority meeting' }
];

export const allocations = [
  { customer:'Lulu Qatar', assignedTo:'Aadesh', by:'Kalpesh', purpose:'Priority retail buyer meeting', due:'Today', status:'Active' },
  { customer:'Grand Hyper Kuwait', assignedTo:'Aadesh', by:'Kalpesh', purpose:'New arils opportunity', due:'Today', status:'Active' },
  { customer:'Soon Huat Malaysia', assignedTo:'Krutik', by:'Kalpesh', purpose:'Existing customer follow-up', due:'08 Jun', status:'Active' },
  { customer:'New Card - Al Noor Trading', assignedTo:'Unassigned', by:'System', purpose:'Visiting card review', due:'Now', status:'Unassigned' }
];

export const users = [
  { name:'Aadesh', email:'aadesh@inifarms.com', role:'Manager / Sales Manager', access:'Trade fair visitor' },
  { name:'Kalpesh', email:'kalpesh@inifarms.com', role:'Senior Manager / Head', access:'Full team dashboard + allocation' },
  { name:'Admin', email:'admin@inifarms.com', role:'Admin', access:'Customer master + user roles' },
  { name:'Caller', email:'caller@inifarms.com', role:'Manager / Sales Manager', access:'Pre-fair calling + lead update' }
];
