
/* ================================================================
   EDIT ALL DEMO CONTENT IN THIS OBJECT. The page content is rendered
   from these values; do not edit the HTML layout unless changing design.
   This is a local visual prototype only, not a real university system.
   ================================================================ */
const PORTAL_DATA = {
  site: {
    brandMark: '', brandTitle: 'Carnegie Mellon University', loginBrandTitle: 'Carnegie Mellon University',
    brandSubtitle: '',
    topLinks: [{label:'Home', page:'home'}, {label:'Help', href:'#help'}, {label:'Contact', href:'#contact'}],
    footerTitle: 'Student Information Online — The HUB',
    footerDisclaimer: ' ',
    footerRight: '© 2026 Carnegie Mellon University'
  },
  login: {
    eyebrow: '', heading: '', description: '', bullets: [],
    title: 'Web Login', subtext: '',
    demoId: '', demoPassword: '', invalidMessage: 'Invalid Student ID or password.',
    usernameLabel: 'Student ID', usernamePlaceholder: '',
    passwordLabel: 'Password', passwordPlaceholder: '',
    button: 'Login',
    notice: '<strong>Important:</strong> Keep your login credentials private—never share your password or verification codes with others.',
    fine: '',
    helpLinks: ['About', 'Change Password', 'Forgot Password?', 'Forgot Student ID?'],
    securityWarning: ' '
  },
  navigation: [
    {id:'overview', label:'Overview'}, {id:'academics', label:'Academics'},
    {id:'registration', label:'Registration'}, {id:'finances', label:'Student Account'},
    {id:'records', label:'Records & Forms'}
  ],
  profile: { name:'Chun Wei Ng', studentId:'842917504', accountLabel:'Spring 2027' },
  overview: {
    title:'Student Overview', welcomeText:'Here is your student services summary.',
    cards: [
      {title:'Academic Standing', value:'N/A', note:'Spring 2027'},
      {title:'Current QPA / GPA', value:'0.0', note:' '},
      {title:'Registration', value:'Enrolled', note:' '}
    ],
    quickLinks: [
      {label:'View Grades', page:'academics'}, {label:'Course Registration', page:'registration'},
      {label:'Payment Account', page:'finances'}, {label:'Transcript & Forms', page:'records'}
    ],
    noticeTitle:'Important Notice', noticeText:'To ensure a smooth start to your upcoming classes, please arrange your accommodation prior to arriving in the United States, complete any remaining enrollment steps, and review your course schedule before orientation begins', noticeBadge:'Pre-Arrival Prepartion',
    announcementsTitle:'Updates', announcements:[
      {date:'Dec 7, 2026', message:'International Student Orientation Attendance is Compulsory ', status:'Information', tone:'normal'},
      {date:'Dec 1, 2026', message:'Please Complete OIE International Student Check-In', status:'Pending', tone:'pending'},
      {date:'Nov 20, 2026', message:'Spring 2027 Course Schedule is Now Available', status:'Information', tone:'normal'}
    ]
  },
  academics: {
    title:'Academic Records', description:'Course and grade information.',
    term:'Fall 2026', tableTitle:'Spring 2027',
    courses:[
      {code:'49-760', title:'Foundation of Software Management', units:12, grade:'N/A'},
      {code:'49-750', title:'Integrated Thinking for Innovation', units:6, grade:'N/A'},
      {code:'49-751', title:'Product Management', units:6, grade:'N/A'},
      {code:'49-755', title:'Problem Discovery & Definition', units:6, grade:'N/A'},
      {code:'49-772', title:'Software Engineering Management', units:6, grade:'N/A'},
      {code:'Elective', title:'Business Management', units:6, grade:'N/A'}
    ], disclaimer:""
  },
  registration: {
    title:'Course Registration', description:'Review your course curriculum and registration status.',
    term:'Spring 2027', tableTitle:'Spring 2027',
    courses:[
      {code:'49-760',title:'Foundations of Software Management',units:'12.0',sec:'A',days:'M',time:'10:00AM – 11:50AM',building:'RMCIP 201',instructor:'Foroughifar, M.',meeting:'Mon · 10:00 AM',status:'Registered',tone:'normal'},
      {code:'49-750',title:'Integrated Thinking for Innovation',units:'6.0',sec:'A',days:'T',time:'01:30PM – 03:20PM',building:'RMCIP 201',instructor:'Boatwright, P.',meeting:'Tues · 1:30 PM',status:'Registered',tone:'normal'},
      {code:'49-751',title:'Product Management',units:'6.0',sec:'A',days:'W',time:'01:30PM – 03:20PM',building:'GHC 4215',instructor:'Derdenger, T.',meeting:'Wed · 1:30 PM',status:'Registered',tone:'normal'},
      {code:'49-755',title:'Problem Discovery & Definition',units:'6.0',sec:'A',days:'R',time:'10:00AM – 11:50AM',building:'RMCIP 104',instructor:'Galak, J.',meeting:'Thur · 10:00 AM',status:'Registered',tone:'normal'},
      {code:'49-772',title:'Software Engineering Management',units:'6.0',sec:'A',days:'R',time:'03:00PM – 04:50PM',building:'SH 212',instructor:'Gong, E.',meeting:'Thur · 3:00 PM',status:'Registered',tone:'normal'},
      {code:'49-751',title:'Business Management',units:'6.0',sec:'B',days:'F',time:'03:00PM – 04:50PM',building:'HBH 1002',instructor:'Aven, B.',meeting:'Fri · 3:00 PM',status:'Registered',tone:'normal'}
    ]
  },
  finances: {
    title:'Student Account', description:'Account payment summary.', currency:'',
    balance:'$0.00', paymentsPosted:'$19,250.00', financialAid:'Not Received',
    balanceNote:'Unpaid Balance', paymentsNote:'Transaction total', aidNote:'Aid status',
    activityTitle:'Recent Account Activity', transactions:[
      {date:'Dec 04, 2026', description:'Payment Received (Online)', charges:'', payments:'$6,000.00', status:'Recorded'},
{date:'Nov 20, 2026', description:'Student Activity / Campus Fee', charges:'($700.00)', payments:'',status:'Posted'},
{date:'Oct 10, 2026', description:'Payment Received (Online)', charges:'', payments:'$6,250.00',status:'Recorded'},
{date:'Oct 06, 2026', description:'Payment Received (Online)', charges:'', payments:'$7,000.00',status:'Recorded'},
{date:'Oct 01, 2026', description:'Tuition Charge', charges:'($18,550.00)', payments:'',status:'Posted'}
    ]
  },
  myinfo: {
    title:'My Info', subtitle:'View and Update My Info', printLabel:'Print This Page',
    name:'Chun Wei Ng',
    menu:['Personal Information','Pronunciation & Pronouns','Student Identity','Family & Friends','Campus Address','Off Campus Residence','Permanent Address','Campus Mailbox','Student ID & Card ID','Social Security Number','Survey Responses'],
    fields:[
      ['Name','Chun Wei Ng'],['Preferred Name','Chun Wei'],['Gender','Male'],['Birth Date','15 Oct 1985'],
      ['Directory Release','No'],['Mobile Phone','---'],['Mobile Provider','---'],['CMU Alert','---'],
      ['Email','chunwei259@gmail.com'],['US Citizen','No'],['F1/J1 Student Status','F1'],
      ['Fraternity','---'],['Athletics','---'],['VA Benefits','No']
    ]
  },
  records: {
    title:'Records & Forms', description:'Student record services and document requests.',
    services:[
      {label:'Request a transcript', response:'Transcript request'},
      {label:'Enrollment verification', response:'Enrollment verification'},
      {label:'Update personal information', response:'Personal information'},
      {label:'Student forms', response:'Student forms'}
    ], defaultMessage:' ',
    responseSuffix:'Please disable Ads Blocker or VPN to access this page'
  },
  enrollment: {
    title:'Enrollment Status', semesterPrompt:'Show Enrollment Status for semester:',
    selectedSemester:'Spring 2027',
    semesters:[
      {term:'Spring 2027', enrollmentStatus:'Enrolled', registered:'Yes', unitsCarried:'0.0', maximumUnits:'44.0', classLevel:'Graduate', expectedGraduation:'December 2027', degree:'Master of Science (MS)', college:'Integrated Innovation Institute', department:'School of Business', major:'Information Systems'},
      {term:'Summer 2027', enrollmentStatus:'Not Available', registered:'No', unitsCarried:'0.0', maximumUnits:'44.0', classLevel:'Graduate', expectedGraduation:'December 2027', degree:'Master of Science (MS)', college:'Integrated Innovation Institute', department:'School of Business', major:'Information Systems'}
    ],
    semesterHeading:'Semester Info', academicHeading:'Academic Info',
    verificationTitle:'Important: Prepare for Your Arrival & Classes',
    verificationText:'To ensure a smooth start to your upcoming classes, please arrange your accommodation prior to arriving in the United States, complete any remaining enrollment steps, and review your course schedule before orientation begins',
    verificationNote:'Additionally, please review and update your personal information to ensure your contact details and emergency contacts are accurate',
    verificationLink:'Update Personal Information',
    printLabel:'Print This Page'
  },
  portalNav: [
    {label:'Overview', page:'overview', children:[]},
    {label:'Academic Info', page:'enrollment', children:[{label:'Enrollment Status',page:'enrollment'},{label:'Academic Records',page:'academics'}]},
    {label:'Course Schedule', page:'registration', children:[{label:'Course Registration',page:'registration'},{label:'Timetable',page:'timetable'}]},
    {label:'Finances',page:'finances',children:[{label:'Student Account',page:'finances'}]},
    {label:'My Info',page:'myinfo',children:[{label:'Personal Information',page:'myinfo'},{label:'Records & Forms',page:'records'}]},
    {label:'Campus Life',page:'campuslife',children:[]},
    {label:'Contacts',page:'contacts',children:[]}
  ],
  logout: { label:'Logout', returnToLogin:true }
};

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = value => `${esc(PORTAL_DATA.finances.currency)}${esc(value)}`;

function renderLoginAndShell(){
 const s=PORTAL_DATA.site,l=PORTAL_DATA.login;
 if($('brandTitle')){$('brandTitle').textContent=s.loginBrandTitle;$('loginTitle').textContent=l.title;$('usernameLabel').textContent=l.usernameLabel;$('passwordLabel').textContent=l.passwordLabel;$('loginButton').textContent=l.button;$('loginNotice').innerHTML=l.notice;$('loginWarning').innerHTML=l.securityWarning||'';$('loginHelpLinks').innerHTML=(l.helpLinks||[]).map((x,i)=>`<a href="#login-help-${i}">${esc(x)}</a>`).join(' | ');}
 if($('portalUniversity')){$('portalUniversity').textContent=s.brandTitle;$('portalUserName').textContent=PORTAL_DATA.profile.name;$('navItems').innerHTML=PORTAL_DATA.portalNav.map(x=>`<div class="portal-menu-item"><button data-page="${esc(x.page)}">${esc(x.label)}</button>${x.children.length?`<div class="portal-dropdown">${x.children.map(y=>`<a href="#" data-page="${esc(y.page)}">${esc(y.label)}</a>`).join('')}</div>`:''}</div>`).join('');}
 if($('footerLeft')){$('footerLeft').innerHTML=`<strong>${esc(s.footerTitle)}</strong>`;$('footerRight').textContent=s.footerRight;}
}
function renderOverview(){
  const d=PORTAL_DATA.overview, p=PORTAL_DATA.profile;
  const cards=d.cards.map(c=>`<article class="card"><h3>${esc(c.title)}</h3><div class="metric">${esc(c.value)}</div><div class="muted">${esc(c.note)}</div></article>`).join('');
  const links=d.quickLinks.map(x=>`<a class="quick-link" href="#" data-page="${esc(x.page)}">${esc(x.label)} <span aria-hidden="true">→</span></a>`).join('');
  const announcements=d.announcements.map(a=>`<tr><td>${esc(a.date)}</td><td>${esc(a.message)}</td><td><span class="status ${a.tone==='pending'?'pending':''}">${esc(a.status)}</span></td></tr>`).join('');
  $('overview').innerHTML=`<div class="dashboard-head"><div><h1 class="page-title">${esc(d.title)}</h1><p class="lead">Welcome back, <strong>${esc(p.name)}</strong>. ${esc(d.welcomeText)}</p></div><div class="user-chip">${esc(p.accountLabel)} · ${esc(p.studentId)}</div></div><div class="grid">${cards}<article class="card wide"><h3>Quick Links</h3><div class="quick-list">${links}<a class="quick-link" href="#" data-page="enrollment">Enrollment Status <span aria-hidden="true">→</span></a></div></article><article class="card"><h3>${esc(d.noticeTitle)}</h3><p class="muted">${esc(d.noticeText)}</p><span class="status pending">${esc(d.noticeBadge)}</span></article><article class="card full"><h3>${esc(d.announcementsTitle)}</h3><table><thead><tr><th>Date</th><th>Announcement</th><th>Status</th></tr></thead><tbody>${announcements}</tbody></table></article></div>`;
}

function renderEnrollment(){
 const d=PORTAL_DATA.enrollment;
 const opts=d.semesters.map(s=>`<option value="${esc(s.term)}" ${s.term===d.selectedSemester?'selected':''}>${esc(s.term)}</option>`).join('');
 $('enrollment').innerHTML=`<div class="portal-title-line"><h1>${esc(d.title)}</h1><button class="portal-print" id="printPage">${esc(d.printLabel)} <span aria-hidden="true">▣</span></button></div>
 <div class="portal-two-column"><div class="enrollment-box"><div class="semester-toolbar"><label for="semesterSelect">${esc(d.semesterPrompt)}</label><select id="semesterSelect">${opts}</select></div><div id="enrollmentDetails"></div></div>
 <aside class="enrollment-sidebar"><h3>${esc(d.verificationTitle)}</h3><p>${esc(d.verificationText)}</p><p>${esc(d.verificationNote)}</p><a href="#" data-page="records">» ${esc(d.verificationLink)}</a></aside></div>`;
 renderEnrollmentDetails();
}
function renderEnrollmentDetails(){
 const d=PORTAL_DATA.enrollment;
 const s=d.semesters.find(x=>x.term===d.selectedSemester)||d.semesters[0];
 const rows=(items)=>items.map(([label,val])=>`<div class="detail-row"><div class="detail-label">${esc(label)}</div><div class="detail-value">${esc(val)}</div></div>`).join('');
 $('enrollmentDetails').innerHTML=`<div class="enrollment-details"><h2>${esc(d.semesterHeading)}</h2>${rows([['Semester',s.term],['Enrollment Status',s.enrollmentStatus],['Registered',s.registered],['Units Carried',s.unitsCarried],['Maximum Units',s.maximumUnits],['Class Level',s.classLevel],['Expected Graduation',s.expectedGraduation]])}<h2>${esc(d.academicHeading)}</h2>${rows([['Degree',s.degree],['College',s.college],['Department',s.department],['Major',s.major]])}<p class="demo-record-note">Please request for official academic or enrollment record through My Info.</p></div>`;
}
function renderAcademics(){
 const d=PORTAL_DATA.academics;
 $('academics').innerHTML=`<h1 class="page-title">${esc(d.title)}</h1><p class="lead">${esc(d.description)}</p><div class="card"><h3>${esc(d.tableTitle||d.term)}</h3><table><thead><tr><th>Course</th><th>Course Title</th><th>Units</th><th>Grade</th></tr></thead><tbody>${d.courses.map(c=>`<tr><td>${esc(c.code)}</td><td>${esc(c.title)}</td><td>${esc(c.units)}</td><td>${esc(c.grade)}</td></tr>`).join('')}</tbody></table><p class="muted">${esc(d.disclaimer)}</p></div>`;
}
function renderRegistration(){
 const d=PORTAL_DATA.registration;
 const titles=['Foundation of Software Management','Integrated Thinking for Innovation','Product Management','Problem Discovery & Definition','Software Engineering Managementn','Business Management'];
 const rows=d.courses.map((c,i)=>`<tr><td><strong>${esc(c.code)}</strong></td><td>${esc(titles[i])}</td><td>${i===0?12:6}</td><td>In-Person</td><td><span class="status ${c.tone==='pending'?'pending':''}">${esc(c.status)}</span></td></tr>`).join('');
 $('registration').innerHTML=`<h1 class="page-title">${esc(d.title)}</h1><p class="lead">${esc(d.description)}</p><div class="card"><h3>${esc(d.tableTitle||d.term)}</h3><table><colgroup><col style="width:12%"><col style="width:49%"><col style="width:8%"><col style="width:13%"><col style="width:18%"></colgroup><thead><tr><th>Course</th><th>Title</th><th>Units</th><th>Delivery Mode</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderTimetable(){
 const d=PORTAL_DATA.registration;
 const days=[['M','Mon'],['T','Tues'],['W','Wed'],['R','Thur'],['F','Fri']];
 const parseTime=value=>{const m=value.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);return m?(Number(m[1])%12)*60+Number(m[2])+(m[3].toUpperCase()==='PM'?720:0):null;};
 const firstMinute=9*60,lastMinute=17*60,minutesPerHour=64;
 const hourLabel=t=>{const h=t/60;return h===12?'Noon':`${h>12?h-12:h} ${h>=12?'PM':'AM'}`;};
 const hourLines=Array.from({length:9},(_,i)=>`<div class="timetable-hour-label" style="top:${i*minutesPerHour}px">${hourLabel(firstMinute+i*60)}</div>`).join('');
 const dayColumns=days.map(([code,label])=>{
   const blocks=d.courses.filter(c=>c.days===code).map(c=>{
     const parts=c.time.split(/\s*[–—-]\s*/);
     const start=parseTime(parts[0]),end=parseTime(parts[1]||'');
     if(start===null||end===null||end<=start)return '';
     const top=(start-firstMinute)/60*minutesPerHour;
     const height=(end-start)/60*minutesPerHour;
     const color=c.title==='Business Management'?'green':({'49-760':'blue','49-750':'purple','49-751':'magenta','49-755':'orange','49-772':'pink'}[c.code]||'blue');
     return `<div class="timetable-course timetable-${color} timetable-positioned" style="top:${top}px;height:${height}px" title="${esc(c.title)} · ${esc(c.time)}"><strong>${esc(c.code)} · Sec ${esc(c.sec)}</strong><span>${esc(c.title)}</span><span>${esc(c.time)}</span><span>${esc(c.building)}</span><span>${esc(c.instructor)}</span></div>`;
   }).join('');
   return `<div class="timetable-day"><div class="timetable-day-heading">${esc(label)}</div><div class="timetable-day-track">${blocks}</div></div>`;
 }).join('');
 const schedule=`<div class="timetable-precise"><div class="timetable-time-column"><div class="timetable-time-heading"></div><div class="timetable-time-track">${hourLines}</div></div>${dayColumns}</div>`;
 const planned=[
  ['Foundations of Software Management','48760 : 12.0 units','A : 10:00AM to 11:50AM M','blue'],
  ['Integrated Thinking for Innovation','49750 : 6.0 units','A : 01:30PM to 03:20PM T','purple'],
  ['Product Management','49751 : 6.0 units','A :: 01:30PM to 03:20PM W','magenta'],
  ['Problem Discovery & Definition','49755 : 6.0 units','A : 10:00AM to 11:50AM R','orange'],
  ['Software Engineering Management','49772 : 6.0 units','A : 03:00PM to 04:50PM R','pink'],
  ['Business Management','49751 : 6.0 units','B : 03:00PM to 04:50PM F','green']
 ];
 const cards=planned.map(([title,number,section,color])=>`<div class="planned-card planned-${color}" ${title==='Business Management'?'data-course-code="49751" data-section="B"':''}><button type="button" class="planned-close" aria-label="Close ${esc(title)}" title="Close">&times;</button><strong>${esc(title)}</strong><span>${esc(number)}</span><span>${esc(section)}</span></div>`).join('');
 $('timetable').innerHTML=`<h1 class="page-title">Timetable</h1><p class="lead">Weekly class timetable</p><div class="timetable-layout"><div class="card"><h3>Class Schedule - ${esc(d.term)}</h3><div class="timetable-wrap">${schedule}</div></div><details class="planned-sidebar" open><summary>Planned Schedule</summary><div class="planned-sidebar-body"><h3>Add course to planned schedule</h3><p><a href="#" data-planned-link="search">Search for a course to add</a>, or type the course number below and click 'Add'</p><form id="plannedAddForm" class="planned-add-row"><input id="plannedCourseInput" type="text" aria-label="Course number" placeholder="Course number" required><button type="submit">Add</button></form><p id="plannedFeedback" class="planned-feedback" aria-live="polite"></p><h3 class="planned-program-title">Master of Science in Software Management</h3><div id="plannedCourseCards">${cards}</div><div class="planned-bottom"><h3>Course Delivery Modes</h3><p>Course delivery modalities can be viewed in SIO in a number of ways.</p><a href="#" data-planned-link="learn">» Learn More</a></div></div></details></div>`;
}
function renderFinances(){
 const d=PORTAL_DATA.finances;
 $('finances').innerHTML=`<h1 class="page-title">${esc(d.title)}</h1><p class="lead">${esc(d.description)}</p><div class="grid">
 <article class="card"><h3>Account Balance</h3><div class="metric">${money(d.balance)}</div><div class="muted">${esc(d.balanceNote)}</div></article>
 <article class="card"><h3>Payments Received</h3><div class="metric" style="color: #15803D;">${money(d.paymentsPosted)}</div><div class="muted">${esc(d.paymentsNote)}</div></article>
 <article class="card"><h3>Financial Aid</h3><div class="metric">${esc(d.financialAid)}</div><div class="muted">${esc(d.aidNote)}</div></article>
 <article class="card full"><h3>${esc(d.activityTitle)}</h3><table><thead><tr><th>Date</th><th>Description</th><th>Charges</th><th>Payments</th><th>Status</th></tr></thead><tbody>${d.transactions.map(t=>`<tr><td>${esc(t.date)}</td><td>${esc(t.description)}</td><td>${money(t.charges)}</td><td>${money(t.payments)}</td><td><span class="status">${esc(t.status)}</span></td></tr>`).join('')}</tbody></table></article></div>`;
}
function renderMyInfo(){
  const d=PORTAL_DATA.myinfo;
  const menu=d.menu.map((name,i)=>`<button type="button" data-myinfo-menu="${i}" class="${i===0?'active':''}" ${i===0?'aria-current="page"':''}>${esc(name)}</button>`).join('');
  $('myinfo').innerHTML=`<div class="portal-title-line"><div><h1 class="page-title">${esc(d.title)}</h1><p class="lead" style="margin:0">${esc(d.subtitle)}</p></div><button class="portal-print" id="printMyInfo">${esc(d.printLabel)} <span aria-hidden="true">▣</span></button></div><div class="myinfo-layout"><aside class="myinfo-sidebar"><div class="myinfo-profile"><div class="myinfo-avatar" aria-label="Profile photo placeholder"><svg width="55" height="60" viewBox="0 0 55 60" aria-hidden="true"><circle cx="27.5" cy="19" r="13" fill="#b7bec7"/><path d="M3 59c0-18 10-26 24.5-26S52 41 52 59" fill="#b7bec7"/></svg></div><strong>${esc(d.name)}</strong></div><nav class="myinfo-menu" aria-label="My Info sections">${menu}</nav></aside><div class="myinfo-panel" id="myinfoContent"></div></div>`;
  renderMyInfoContent(0);
}
function renderMyInfoContent(index){
  const d=PORTAL_DATA.myinfo;
  document.querySelectorAll('[data-myinfo-menu]').forEach(b=>{const active=Number(b.dataset.myinfoMenu)===index;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  if(index!==0){$('myinfoContent').innerHTML=`<h2>${esc(d.menu[index])}</h2><div class="myinfo-access-notice" role="status">Please disable Ads Blocker or VPN to access this page</div>`;return;}
  const fields=d.fields.map(([label,value])=>`<div class="myinfo-field"><div class="myinfo-field-label">${esc(label)}</div><div class="myinfo-field-value">${esc(value)}</div></div>`).join('');
  $('myinfoContent').innerHTML=`<h2>Personal Information</h2><div class="myinfo-details">${fields}</div><button type="button" class="myinfo-edit" id="editMyInfo">Edit My Info</button>`;
}

function renderRecords(){
 const d=PORTAL_DATA.records;
 $('records').innerHTML=`<h1 class="page-title">${esc(d.title)}</h1><p class="lead">${esc(d.description)}</p><div class="card"><div class="quick-list">${d.services.map((s,i)=>`<a class="quick-link" href="#" data-demo-index="${i}">${esc(s.label)} <span>→</span></a>`).join('')}</div><p class="muted" id="recordMessage" aria-live="polite">${esc(d.defaultMessage)}</p></div>`;
}

function renderContacts(){
 const people=[
  ['Academic Advisor','Stephen Pajewski','Senior Academic Advisor & Program Manager','sp4g@andrew.cmu.edu','412-268-3512','Tepper Quad, Floor 2','4765 Forbes Ave'],
  ['HUB Liaison','Carey Zehnder','Assistant Director, The HUB','thehub@andrew.cmu.edu','412-268-8186','Warner Hall, Lower Level','5000 Forbes Ave'],
  ['College Leadership','Oliver Hahl','Senior Associate Dean for Education','tepper-dean@andrew.cmu.edu','412-268-5959','Tepper Quad, Suite 5100','4765 Forbes Ave'],
  ['OIE Advisor','Office of International Education','International Student Advising Team','oie@andrew.cmu.edu','412-268-5231','Cyert Hall, 1st Floor Atrium','5000 Forbes Ave']
 ];
 const rows=people.map((p,i)=>`<tr><td><strong>${esc(p[0])}</strong></td><td><strong>${esc(p[1])}</strong><div><em>${esc(p[2])}</em></div></td><td><strong>Email:</strong> <a href="mailto:${esc(p[3])}">${esc(p[3])}</a><div><strong>Phone:</strong> ${esc(p[4])}</div>${i===1?'<div><em>Schedule Appointment via ScheduleOnce</em></div>':''}</td><td>${esc(p[5])}<div>${esc(p[6])}</div></td></tr>`).join('');
 const resources=[
  ['The HUB (Enrollment, Billing & Financial Aid)','412-268-8186','thehub@andrew.cmu.edu','Warner Hall, Lower Level'],
  ['Computing Services Help Center','412-268-4357 (HELP)','it-help@cmu.edu','Cyert Hall, Room 119'],
  ['University Health Services (UHS)','412-268-2157','', '1060 Morewood Avenue'],
  ['Counseling and Psychological Services (CaPS)','412-268-2922 (24/7 Support)','','1060 Morewood Avenue, 2nd Floor'],
  ['University Police (Emergency & Escort)','412-268-2323','','4551 Filmore Street']
 ];
 const cards=resources.map((r,i)=>`<div class="contacts-resource"><h3>${esc(r[0])}</h3><p><strong>${i===4?'Emergency':'Phone'}:</strong> ${esc(r[1])}${i===4?' &nbsp; | &nbsp; <strong>Non-Emergency:</strong> 412-268-6232':''}${r[2]?` &nbsp; | &nbsp; <strong>Email:</strong> <a href="mailto:${esc(r[2])}">${esc(r[2])}</a>`:''}${i===2?' &nbsp; | &nbsp; <strong>Website:</strong> <a href="https://www.cmu.edu/health-services" target="_blank" rel="noopener noreferrer">cmu.edu/health-services</a>':''}</p><p><strong>Location:</strong> ${esc(r[3])}</p></div>`).join('');
 $('contacts').innerHTML=`<h1 class="page-title">Important Contacts</h1><div class="contacts-card"><h2>Your University Contacts</h2><table class="contacts-table"><thead><tr><th>Role</th><th>Name</th><th>Contact Information</th><th>Location</th></tr></thead><tbody>${rows}</tbody></table></div><div class="contacts-card"><h2>Campus Resources &amp; Emergency Services</h2><div class="contacts-resources">${cards}</div></div>`;
}
function renderAll(){renderLoginAndShell();const pages={overview:renderOverview,enrollment:renderEnrollment,academics:renderAcademics,registration:renderRegistration,timetable:renderTimetable,finances:renderFinances,myinfo:renderMyInfo,records:renderRecords,contacts:renderContacts};for(const [id,fn] of Object.entries(pages))if($(id))fn();}

const PAGE_FILES={overview:'overview.html',enrollment:'enrollment-status.html',academics:'academic-records.html',registration:'course-registration.html',timetable:'timetable.html',finances:'finances.html',myinfo:'my-info.html',records:'my-info.html',campuslife:'campus-life.html',contacts:'contacts.html'};
const INITIAL_PAGE=document.body.dataset.page||'overview';
const loginForm=$('loginForm');
if(loginForm)loginForm.addEventListener('submit',event=>{event.preventDefault();if(!$('username').value.trim()||!$('password').value)return;window.location.href='overview.html';});
function showPage(page){
 const target=PAGE_FILES[page];if(!target)return;
 const current=PAGE_FILES[INITIAL_PAGE];
 if(target!==current){window.location.href=target+(page==='records'?'#'+page:'');return;}
 document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active',s.id===page));
 document.querySelectorAll('.portal-menu button[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
}
function showAccessRestricted(){
 $('accessDialogBackdrop').classList.remove('hidden');
 $('accessDialogClose').focus();
}
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&$('accessDialogBackdrop'))$('accessDialogBackdrop').classList.add('hidden');});
document.addEventListener('click',event=>{
 if(event.target.closest('#accessDialogClose')){$('accessDialogBackdrop').classList.add('hidden');return;}
 const myInfoTab=event.target.closest('[data-myinfo-menu]');if(myInfoTab){const index=Number(myInfoTab.dataset.myinfoMenu);renderMyInfoContent(index);if(index>0)showAccessRestricted();return;}
 const plannedClose=event.target.closest('.planned-close');if(plannedClose){event.preventDefault();return;}
 const campusLink=event.target.closest('#campuslife a[href^="#"]');if(campusLink){event.preventDefault();showAccessRestricted();}
 const pageLink=event.target.closest('[data-page]');if(pageLink){event.preventDefault();const page=pageLink.dataset.page;if(page==='home')window.location.href='index.html';else showPage(page);}
 if(event.target.closest('#printPage')){window.print();}
 const demoAction=event.target.closest('[data-demo-action]');if(demoAction){event.preventDefault();alert('Pop-up blocker detected. Please disable your pop-up blocker to continue.');}
 const service=event.target.closest('[data-demo-index]');if(service){event.preventDefault();showAccessRestricted();}
 if(event.target.closest('#logoutBtn')){event.preventDefault();window.location.href='index.html';}
});
document.addEventListener('submit',event=>{
 if(event.target.id!=='plannedAddForm')return;
 event.preventDefault();
 const input=$('plannedCourseInput');const number=input.value.trim();if(!number)return;
 const matching=PORTAL_DATA.registration.courses.find(c=>c.code.toLowerCase()===number.toLowerCase());
 if(!matching){$('plannedFeedback').textContent='Course not found in this demo schedule.';return;}
 const exists=Array.from($('plannedCourseCards').querySelectorAll('.planned-card')).some(c=>c.dataset.courseCode===matching.code && c.dataset.section===matching.sec);
 if(exists){$('plannedFeedback').textContent='This course is already in the planned list.';return;}
 const card=document.createElement('div');card.className='planned-card planned-green';card.dataset.courseCode=matching.code;card.dataset.section=matching.sec;
 const heading=document.createElement('strong');heading.textContent=matching.title;
 const detail=document.createElement('span');detail.textContent=matching.code+' :: '+matching.units+' units';
 const section=document.createElement('span');section.textContent=matching.sec+' :: '+matching.time+' '+matching.days;
 const close=document.createElement('button');close.type='button';close.className='planned-close';close.textContent='×';close.setAttribute('aria-label','Close '+matching.title);close.title='Close';
 card.append(close,heading,detail,section);$('plannedCourseCards').append(card);
 $('plannedFeedback').textContent='Course added to this local demo planned list.';input.value='';
});
document.addEventListener('click',event=>{
 const link=event.target.closest('[data-planned-link]');if(!link)return;
 event.preventDefault();
 $('plannedFeedback').textContent=' ';
});
document.addEventListener('change',event=>{if(event.target.id==='semesterSelect'){PORTAL_DATA.enrollment.selectedSemester=event.target.value;renderEnrollmentDetails();}});
renderAll();if(!loginForm){document.body.classList.add('portal-logged-in');const hash=location.hash.slice(1);showPage((hash&&PAGE_FILES[hash]===PAGE_FILES[INITIAL_PAGE])?hash:INITIAL_PAGE);}
