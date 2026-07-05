// ============================================================
// Mock data layer for SimRecruiter.
// Replace the bodies of these functions with real API calls
// (e.g. fetch('/api/jobs').then(r=>r.json())) when wiring your backend.
// Every function is a plain, framework-agnostic data provider.
// ============================================================

export function getReports() {
    return {
      riya:{
        id:'riya', name:'Riya Sharma', initials:'RS', role:'Senior React Engineer', email:'riya.sharma@techcorp.com', phone:'+91 98765 43210', applied:'Jun 12, 2026',
        screenedBy:'Nova (AI Agent)', duration:'12 min 04 sec', outcome:'ok', outcomeLabel:'Completed', outcomeSub:'All 5 questions answered · clean audio',
        score:8.6, verdict:'STRONG HIRE', confidence:92, resumeMatch:88, exp:'6 years', location:'Bengaluru',
        summary:'Riya is a strong senior React engineer with 6 years building large-scale SPAs. She articulated a clear component-architecture philosophy, demonstrated deep TypeScript fluency, and showed sharp performance-optimization instincts (memoization, code-splitting, profiling). Communication was excellent — structured, concise, and confident. She is a strong fit for the role and should advance directly to the technical round.',
        competencies:[
          {label:'Technical',score:8.7},{label:'Communication',score:9.0},{label:'Problem Solving',score:8.4},
          {label:'Behavioral',score:8.1},{label:'Culture Fit',score:8.6},{label:'Leadership',score:7.2},
        ],
        subScores:[
          {label:'Technical Depth',score:8.7},{label:'Communication',score:9.0},{label:'Problem Solving',score:8.4},
          {label:'Response Quality',score:8.5},{label:'Confidence',score:8.3},{label:'Collaboration',score:8.0},
          {label:'Leadership',score:7.2},{label:'Cultural Fit',score:8.6},
        ],
        strengths:['6 years hands-on with React + TypeScript at scale','Clear component-architecture reasoning','Strong performance-optimization instincts','Excellent, structured communication'],
        weaknesses:['Limited exposure to SSR / Next.js','Leadership examples were team-lead, not org-wide'],
        missing:['Next.js / SSR','GraphQL federation'],
        fit:[
          {label:'Experience',value:'6 years — exceeds 4–8 yr range'},
          {label:'Notice Period',value:'30 days — within limit'},
          {label:'Compensation',value:'₹42L expected — within band'},
          {label:'Availability',value:'Can start early August'},
          {label:'Location',value:'Bengaluru — open to hybrid'},
        ],
        flags:[],
        highlights:[
          {t:'02:14',text:'“I always start from the data flow, not the UI — that decides where state should live.”',tag:'Architecture'},
          {t:'06:40',text:'Walked through a real profiling session that cut a dashboard render from 900ms to 120ms.',tag:'Performance'},
          {t:'10:22',text:'Described mentoring 3 juniors through a TypeScript migration.',tag:'Leadership'},
        ],
        questions:[
          {topic:'React Architecture',q:'How do you structure large React applications?',answer:'Gave a mature answer: feature-based folder structure, colocated state, context only for cross-cutting concerns, and clear lift-state rules. Referenced real trade-offs.',quality:'Excellent',score:9},
          {topic:'Performance',q:'What are the most common React performance pitfalls?',answer:'Identified unnecessary re-renders, unstable references, and large bundles. Described using React Profiler and code-splitting with concrete numbers.',quality:'Excellent',score:9},
          {topic:'TypeScript',q:'How do you leverage TypeScript to improve quality?',answer:'Strong: discriminated unions, generics for reusable hooks, strict mode. Authored a complex conditional type example on the spot.',quality:'Strong',score:8},
          {topic:'Testing',q:'What is your approach to testing React components?',answer:'RTL for units, Playwright for E2E, testing behavior not implementation. Slightly light on visual-regression tooling.',quality:'Good',score:8},
          {topic:'Collaboration',q:'Tell me about working with designers and PMs.',answer:'Described a design-system collaboration and how she negotiates scope. Warm, collaborative tone.',quality:'Strong',score:8},
        ],
        timeline:[
          {label:'Applied',time:'Jun 12 · 09:04',state:'done'},{label:'Resume parsed',time:'Jun 12 · 09:05',state:'done'},
          {label:'Self-scheduled',time:'Jun 12 · 11:20',state:'done'},{label:'AI call started',time:'Jun 13 · 15:00',state:'done'},
          {label:'Call completed',time:'Jun 13 · 15:12',state:'done'},{label:'Report ready',time:'Jun 13 · 15:15',state:'now'},
        ],
        callSegs:[{c:'--primary',p:9},{c:'--st-interview',p:14},{c:'--primary',p:7},{c:'--st-interview',p:22},{c:'--primary',p:8},{c:'--st-interview',p:18},{c:'--primary',p:7},{c:'--st-interview',p:15}],
      },
      tanishqua:{
        id:'tanishqua', name:'Tanishqua Bansal', initials:'TB', role:'Junior Python Developer', email:'tanishqua.b@simform.com', phone:'+91 94265 61839', applied:'Jun 10, 2026',
        screenedBy:'Nova (AI Agent)', duration:'9 min 07 sec', outcome:'warn', outcomeLabel:'Partial — Disconnected', outcomeSub:'1 of 5 questions · dropped at 5:00',
        score:6.5, verdict:'HOLD', confidence:54, resumeMatch:71, exp:'2 years', location:'Ahmedabad',
        summary:'Tanishqua is a Python developer with 2 years of experience, primarily Django REST Framework. She answered the Python fundamentals question adequately, showing solid basics. The call disconnected before the full set completed, so a comprehensive assessment was not possible. Recommend rescheduling to complete screening.',
        competencies:[
          {label:'Technical',score:6.0},{label:'Communication',score:6.5},{label:'Problem Solving',score:5.5},
          {label:'Behavioral',score:6.0},{label:'Culture Fit',score:6.8},{label:'Leadership',score:4.5},
        ],
        subScores:[
          {label:'Technical Depth',score:6.0},{label:'Communication',score:6.5},{label:'Problem Solving',score:5.5},
          {label:'Response Quality',score:6.2},{label:'Confidence',score:5.8},{label:'Collaboration',score:6.0},
          {label:'Leadership',score:4.5},{label:'Cultural Fit',score:6.8},
        ],
        strengths:['2 years hands-on Python experience','Familiar with Django REST Framework','Answered fundamentals adequately','Open to relocation'],
        weaknesses:['Call disconnected — assessment incomplete','Only 1 of 5 questions completed','Depth on advanced topics untested'],
        missing:['Testing frameworks','Async Python','Notice period (undiscussed)'],
        fit:[
          {label:'Experience',value:'2 years — within 0–5 yr range'},
          {label:'Notice Period',value:'Not discussed — follow-up required'},
          {label:'Compensation',value:'Not discussed — follow-up required'},
          {label:'Availability',value:'Immediate to 30 days (est.)'},
          {label:'Location',value:'Ahmedabad — open to relocate'},
        ],
        flags:['Call disconnected at the 5:00 mark','Only 1 of 5 questions answered','Incomplete screening — requires reschedule'],
        highlights:[
          {t:'03:40',text:'Correctly explained list vs tuple mutability, missed hashability trade-offs.',tag:'Fundamentals'},
          {t:'05:00',text:'Call dropped — candidate connection lost.',tag:'Drop'},
        ],
        questions:[
          {topic:'Python Fundamentals',q:'Difference between a list and a tuple, and when to use each?',answer:'Correctly identified mutability and mentioned tuples for fixed data. Did not cover memory efficiency or hashability.',quality:'Adequate',score:6},
        ],
        timeline:[
          {label:'Applied',time:'Jun 10 · 10:18',state:'done'},{label:'Dispatched',time:'Jun 10 · 10:18',state:'done'},
          {label:'Call started',time:'Jun 10 · 10:20',state:'done'},{label:'Call dropped',time:'Jun 10 · 10:25',state:'now'},
          {label:'Report ready',time:'Jun 10 · 10:31',state:'done'},
        ],
        callSegs:[{c:'--primary',p:9},{c:'--st-interview',p:16},{c:'--primary',p:7},{c:'--st-interview',p:24},{c:'--primary',p:6},{c:'--st-interview',p:8},{c:'--st-rejected',p:30}],
      },
    };
  }

export function getJobs() {
    return [
      {id:1,title:'Senior React Engineer',dept:'Engineering',skill:'React',status:'Active',loc:'Bengaluru · Hybrid',type:'Full-time',exp:'4–8 yrs',notice:'30–90 days',applicants:54,screened:31,shortlisted:6,interviewer:'Priya Menon',posted:'Jun 8, 2026',
        desc:'Lead frontend development for our SaaS platform with React, TypeScript and a modern component system. Own architecture decisions and mentor mid-level engineers.',
        comps:['React','TypeScript','Performance','System Design','Testing'],
        questions:[{topic:'React Architecture',q:'How do you structure large React applications? Walk me through your component hierarchy approach.'},{topic:'Performance',q:'What are the most common React performance pitfalls you have encountered?'},{topic:'TypeScript',q:'How do you leverage TypeScript to improve code quality?'},{topic:'Testing',q:'What is your approach to testing React components?'},{topic:'Collaboration',q:'Tell me about working with designers and PMs on a shared design system.'}]},
      {id:2,title:'Junior Python Developer',dept:'Engineering',skill:'Python',status:'Active',loc:'Ahmedabad · On-site',type:'Full-time',exp:'0–5 yrs',notice:'30–60 days',applicants:98,screened:44,shortlisted:9,interviewer:'Gwen Fernandes',posted:'Jun 10, 2026',
        desc:'Entry-level Python role building backend services and APIs for our data platform team. Great mentorship and a clear growth path.',
        comps:['Python','REST APIs','Git','Testing','SQL'],
        questions:[{topic:'Python Fundamentals',q:'Explain the difference between a list and a tuple, and when you would use each.'},{topic:'REST APIs',q:'Have you built REST APIs in Python? Which framework did you use?'},{topic:'Git',q:'Describe your typical workflow on a feature branch.'},{topic:'Testing',q:'Have you written unit tests in Python? Which libraries?'},{topic:'Motivation',q:'What drew you to Python and what did you learn most recently?'}]},
      {id:3,title:'DevOps Engineer',dept:'Platform',skill:'Kubernetes',status:'Active',loc:'Remote · India',type:'Full-time',exp:'3–7 yrs',notice:'30–60 days',applicants:41,screened:22,shortlisted:4,interviewer:'Aditi Kapoor',posted:'Jun 14, 2026',
        desc:'Own our CI/CD pipeline and cloud infrastructure on Azure, ensuring reliability and developer velocity across teams.',
        comps:['Kubernetes','CI/CD','Azure','Terraform','Observability'],
        questions:[{topic:'Kubernetes',q:'How would you set up a production-ready Kubernetes cluster on Azure?'},{topic:'CI/CD',q:'Walk me through your ideal CI/CD pipeline using GitHub Actions.'},{topic:'Observability',q:'How do you approach monitoring and alerting for a distributed system?'},{topic:'Security',q:'How do you manage secrets across environments?'}]},
      {id:4,title:'Data Scientist',dept:'Data',skill:'ML',status:'Active',loc:'Bengaluru · Hybrid',type:'Full-time',exp:'3–6 yrs',notice:'30–60 days',applicants:37,screened:19,shortlisted:5,interviewer:'Priya Menon',posted:'Jun 9, 2026',
        desc:'Build and ship ML models that power product features. Work across the full lifecycle from experimentation to production.',
        comps:['Python','ML','Statistics','SQL','MLOps'],
        questions:[{topic:'Modeling',q:'Walk me through a model you built end-to-end.'},{topic:'Statistics',q:'How do you evaluate a classification model beyond accuracy?'},{topic:'MLOps',q:'How do you monitor a model in production?'}]},
      {id:5,title:'Product Designer',dept:'Design',skill:'Design',status:'Active',loc:'Remote · India',type:'Full-time',exp:'4–7 yrs',notice:'30 days',applicants:29,screened:14,shortlisted:3,interviewer:'Gwen Fernandes',posted:'Jun 7, 2026',
        desc:'Shape the end-to-end experience of our platform. Partner closely with PMs and engineers from discovery to delivery.',
        comps:['UX','UI','Prototyping','Research','Design Systems'],
        questions:[{topic:'Process',q:'Walk me through your design process on a recent project.'},{topic:'Research',q:'How do you incorporate user research into decisions?'},{topic:'Systems',q:'Tell me about a design system you have built or contributed to.'}]},
      {id:6,title:'QA Automation Engineer',dept:'Engineering',skill:'QA',status:'Active',loc:'Ahmedabad · On-site',type:'Full-time',exp:'2–5 yrs',notice:'30–45 days',applicants:33,screened:15,shortlisted:4,interviewer:'Aditi Kapoor',posted:'Jun 11, 2026',
        desc:'Build and maintain automated test suites across web and API layers to keep our releases fast and reliable.',
        comps:['Automation','Playwright','CI','API Testing','Bug Triage'],
        questions:[{topic:'Automation',q:'How do you decide what to automate versus test manually?'},{topic:'Frameworks',q:'Which automation frameworks have you used and why?'},{topic:'CI',q:'How do you integrate tests into CI pipelines?'}]},
      {id:7,title:'Engineering Manager',dept:'Engineering',skill:'Leadership',status:'Draft',loc:'Bengaluru · Hybrid',type:'Full-time',exp:'8+ yrs',notice:'60–90 days',applicants:0,screened:0,shortlisted:0,interviewer:'Aditi Kapoor',posted:'Draft',
        desc:'Lead a team of 8 engineers. Own delivery, growth, and technical direction for a core product area.',
        comps:['Leadership','People Mgmt','System Design','Delivery','Strategy'],
        questions:[{topic:'Leadership',q:'How do you support the growth of engineers on your team?'},{topic:'Delivery',q:'How do you balance delivery pressure with engineering quality?'}]},
    ];
  }

export function getCandidates() {
    const raw=[
      ['Riya Sharma','Senior React Engineer',1,'Reviewed',8.6,'STRONG HIRE','Jun 12','6 yrs','Bengaluru','Priya Menon',88,'Careers Page',['React','TypeScript','Node']],
      ['Arjun Nair','Senior React Engineer',1,'Awaiting Review',7.2,'HIRE','Jun 11','5 yrs','Pune','Priya Menon',81,'LinkedIn',['React','Redux','Jest']],
      ['Vikram Rao','Senior React Engineer',1,'Scheduled',null,null,'Jun 13','7 yrs','Mumbai','Priya Menon',79,'Referral',['React','GraphQL']],
      ['Neha Kulkarni','Senior React Engineer',1,'Completed',7.8,'HIRE','Jun 10','6 yrs','Bengaluru','Priya Menon',85,'Careers Page',['React','Next.js']],
      ['Tanishqua Bansal','Junior Python Developer',2,'Awaiting Review',6.5,'HOLD','Jun 10','2 yrs','Ahmedabad','Gwen Fernandes',71,'Careers Page',['Python','Django']],
      ['Mitang Shah','Junior Python Developer',2,'Partial',null,null,'Jun 10','1 yr','Surat','Gwen Fernandes',64,'Careers Page',['Python','Flask']],
      ['Aaksh Patel','Junior Python Developer',2,'No Answer',null,null,'Jun 10','2 yrs','Ahmedabad','Gwen Fernandes',68,'LinkedIn',['Python']],
      ['Devarsh Mehta','Junior Python Developer',2,'Scheduled',null,null,'Jun 09','1 yr','Vadodara','Gwen Fernandes',60,'Careers Page',['Python','SQL']],
      ['Dhruv Patel','Junior Python Developer',2,'Applied',null,null,'Jun 09','3 yrs','Ahmedabad','Gwen Fernandes',72,'Referral',['Python','FastAPI']],
      ['Ishita Verma','Junior Python Developer',2,'Completed',7.1,'HIRE','Jun 08','2 yrs','Jaipur','Gwen Fernandes',77,'Careers Page',['Python','Django','REST']],
      ['Snehal Joshi','DevOps Engineer',3,'Applied',null,null,'Jun 14','4 yrs','Pune','Aditi Kapoor',74,'LinkedIn',['Kubernetes','AWS']],
      ['Karan Mehta','DevOps Engineer',3,'Awaiting Review',3.8,'REJECT','Jun 13','3 yrs','Delhi','Aditi Kapoor',52,'Careers Page',['Docker','Jenkins']],
      ['Pooja Desai','DevOps Engineer',3,'Completed',7.4,'HIRE','Jun 12','5 yrs','Bengaluru','Aditi Kapoor',80,'Referral',['Kubernetes','Terraform']],
      ['Rahul Sinha','DevOps Engineer',3,'Scheduled',null,null,'Jun 12','4 yrs','Hyderabad','Aditi Kapoor',76,'LinkedIn',['Azure','CI/CD']],
      ['Sneha Iyer','Data Scientist',4,'Reviewed',8.1,'HIRE','Jun 09','5 yrs','Bengaluru','Priya Menon',87,'Careers Page',['Python','ML','PyTorch']],
      ['Aditya Kumar','Data Scientist',4,'Completed',6.9,'HOLD','Jun 09','3 yrs','Chennai','Priya Menon',73,'LinkedIn',['Python','Pandas']],
      ['Manisha Rao','Data Scientist',4,'Scheduled',null,null,'Jun 10','4 yrs','Pune','Priya Menon',78,'Referral',['ML','SQL']],
      ['Farhan Khan','Data Scientist',4,'Applied',null,null,'Jun 11','6 yrs','Mumbai','Priya Menon',82,'Careers Page',['ML','MLOps']],
      ['Meera Shah','Product Designer',5,'Reviewed',7.9,'HIRE','Jun 07','5 yrs','Remote','Gwen Fernandes',84,'Careers Page',['Figma','UX']],
      ['Kabir Anand','Product Designer',5,'Completed',7.3,'HIRE','Jun 08','4 yrs','Bengaluru','Gwen Fernandes',79,'LinkedIn',['UI','Prototyping']],
      ['Ananya Reddy','Product Designer',5,'Scheduled',null,null,'Jun 09','6 yrs','Hyderabad','Gwen Fernandes',81,'Referral',['UX','Research']],
      ['Rohan Gupta','QA Automation Engineer',6,'Completed',7.0,'HIRE','Jun 11','3 yrs','Noida','Aditi Kapoor',75,'Careers Page',['Playwright','Selenium']],
      ['Divya Menon','QA Automation Engineer',6,'Awaiting Review',6.2,'HOLD','Jun 10','2 yrs','Kochi','Aditi Kapoor',69,'LinkedIn',['Cypress','API']],
      ['Sameer Ali','QA Automation Engineer',6,'Scheduled',null,null,'Jun 12','4 yrs','Delhi','Aditi Kapoor',72,'Careers Page',['Automation','CI']],
      ['Priyanka Nair','QA Automation Engineer',6,'Applied',null,null,'Jun 13','3 yrs','Bengaluru','Aditi Kapoor',70,'Referral',['Playwright']],
      ['Gaurav Malhotra','QA Automation Engineer',6,'Rejected',4.1,'REJECT','Jun 07','2 yrs','Chandigarh','Aditi Kapoor',55,'Careers Page',['Manual QA']],
    ];
    return raw.map((r,i)=>({id:i+1,name:r[0],initials:r[0].split(' ').map(x=>x[0]).join('').slice(0,2),role:r[1],jobId:r[2],status:r[3],score:r[4],verdict:r[5],applied:r[6]+', 2026',exp:r[7],location:r[8],owner:r[9],resumeMatch:r[10],source:r[11],skills:r[12]}));
  }

export function getScheduledInterviews() {
    return [
      {name:'Sneha Iyer',role:'Data Scientist',initials:'SI',date:'Today',time:'11:30 AM',dur:'12 min'},
      {name:'Rohan Gupta',role:'QA Automation Engineer',initials:'RG',date:'Today',time:'12:15 PM',dur:'10 min'},
      {name:'Meera Shah',role:'Product Designer',initials:'MS',date:'Today',time:'02:00 PM',dur:'12 min'},
      {name:'Vikram Rao',role:'Senior React Engineer',initials:'VR',date:'Today',time:'03:45 PM',dur:'12 min'},
      {name:'Ananya Reddy',role:'Product Designer',initials:'AR',date:'Tomorrow',time:'10:00 AM',dur:'12 min'},
      {name:'Sameer Ali',role:'QA Automation Engineer',initials:'SA',date:'Tomorrow',time:'11:15 AM',dur:'10 min'},
    ];
  }

export function getCompletedInterviews() {
    return [
      {name:'Riya Sharma',role:'Senior React Engineer',initials:'RS',when:'Yesterday · 3:00 PM',dur:'12m 04s',outcome:'Completed',score:8.6,rid:'riya'},
      {name:'Neha Kulkarni',role:'Senior React Engineer',initials:'NK',when:'2 days ago',dur:'11m 40s',outcome:'Completed',score:7.8,rid:'riya'},
      {name:'Tanishqua Bansal',role:'Junior Python Developer',initials:'TB',when:'3 days ago',dur:'9m 07s',outcome:'Partial',score:6.5,rid:'tanishqua'},
      {name:'Mitang Shah',role:'Junior Python Developer',initials:'MS',when:'3 days ago',dur:'2m 10s',outcome:'Partial',score:null,rid:'tanishqua'},
      {name:'Aaksh Patel',role:'Junior Python Developer',initials:'AP',when:'3 days ago',dur:'0m 00s',outcome:'No Answer',score:null,rid:'tanishqua'},
      {name:'Karan Mehta',role:'DevOps Engineer',initials:'KM',when:'4 days ago',dur:'6m 55s',outcome:'Completed',score:3.8,rid:'tanishqua'},
      {name:'Pooja Desai',role:'DevOps Engineer',initials:'PD',when:'5 days ago',dur:'12m 30s',outcome:'Completed',score:7.4,rid:'riya'},
    ];
  }

export function getLiveTranscript() {
    return [
      {speaker:'agent',text:'Great, thanks for that. Let\'s move to system design — how would you structure state management in a large React app?',t:'04:02'},
      {speaker:'candidate',text:'Sure — I usually separate server state from UI state. Server state I keep in a query cache, UI state stays local or in lightweight context.',t:'04:14'},
      {speaker:'candidate',text:'For anything shared across distant components, I\'ll lift it up or use a small store, but I avoid global state unless it\'s truly cross-cutting.',t:'04:31'},
      {speaker:'agent',text:'Good. Can you give a concrete example of when you\'d reach for context versus a dedicated store?',t:'04:44'},
    ];
  }

export function getReviewQueue() {
    return [
      {id:'riya',name:'Riya Sharma',initials:'RS',role:'Senior React Engineer',score:8.6,verdict:'STRONG HIRE',resumeMatch:88,technical:8.7,communication:9.0,behavioral:8.1,confidence:92,applied:'Jun 12, 2026',topStrength:'Deep TypeScript + performance instincts',topConcern:'Limited Next.js/SSR exposure'},
      {id:'arjun',name:'Arjun Nair',initials:'AN',role:'Senior React Engineer',score:7.2,verdict:'HIRE',resumeMatch:81,technical:7.5,communication:7.6,behavioral:6.8,confidence:81,applied:'Jun 11, 2026',topStrength:'Solid Redux + testing discipline',topConcern:'Less system-design depth than peers'},
      {id:'tanishqua',name:'Tanishqua Bansal',initials:'TB',role:'Junior Python Developer',score:6.5,verdict:'HOLD',resumeMatch:71,technical:6.0,communication:6.5,behavioral:6.0,confidence:54,applied:'Jun 10, 2026',topStrength:'Solid Python fundamentals',topConcern:'Call disconnected — incomplete screening'},
      {id:'karan',name:'Karan Mehta',initials:'KM',role:'DevOps Engineer',score:3.8,verdict:'REJECT',resumeMatch:52,technical:3.5,communication:4.2,behavioral:3.9,confidence:76,applied:'Jun 13, 2026',topStrength:'Basic Docker familiarity',topConcern:'Could not explain CI/CD trade-offs'},
      {id:'divya',name:'Divya Menon',initials:'DM',role:'QA Automation Engineer',score:6.2,verdict:'HOLD',resumeMatch:69,technical:6.4,communication:6.0,behavioral:6.1,confidence:70,applied:'Jun 10, 2026',topStrength:'Good API-testing exposure',topConcern:'Thin on CI integration experience'},
    ];
  }

export function getPipelineStages() { return ['Applied','Resume Screening','AI Interview Scheduled','AI Interview Completed','Recruiter Review','Technical Round','HR Round','Offer','Hired','Rejected']; }

export function seedPipeline() {
    const S=getPipelineStages();
    const raw=[
      ['Dhruv Patel','Junior Python Developer',null,0],['Farhan Khan','Data Scientist',null,0],['Priyanka Nair','QA Automation Engineer',null,0],
      ['Snehal Joshi','DevOps Engineer',null,1],['Devarsh Mehta','Junior Python Developer',null,1],
      ['Vikram Rao','Senior React Engineer',null,2],['Manisha Rao','Data Scientist',null,2],['Sameer Ali','QA Automation Engineer',null,2],
      ['Neha Kulkarni','Senior React Engineer',7.8,3],['Ishita Verma','Junior Python Developer',7.1,3],['Rahul Sinha','DevOps Engineer',null,3],
      ['Riya Sharma','Senior React Engineer',8.6,4],['Arjun Nair','Senior React Engineer',7.2,4],['Tanishqua Bansal','Junior Python Developer',6.5,4],['Divya Menon','QA Automation Engineer',6.2,4],
      ['Sneha Iyer','Data Scientist',8.1,5],['Meera Shah','Product Designer',7.9,5],
      ['Kabir Anand','Product Designer',7.3,6],['Pooja Desai','DevOps Engineer',7.4,6],
      ['Rohan Gupta','QA Automation Engineer',7.0,7],
      ['Aditya Kumar','Data Scientist',6.9,8],
      ['Karan Mehta','DevOps Engineer',3.8,9],['Gaurav Malhotra','QA Automation Engineer',4.1,9],['Aaksh Patel','Junior Python Developer',null,9],
    ];
    return raw.map((r,i)=>({id:'pc'+i,name:r[0],initials:r[0].split(' ').map(x=>x[0]).join('').slice(0,2),role:r[1],score:r[2],stage:S[r[3]]}));
  }

export function getNotificationsRaw() {
    return [
      {id:1,type:'report',icon:'✨',title:'AI report generated',body:'Riya Sharma — Senior React Engineer scored 8.6 (Strong Hire)',time:'12 min ago',group:'Today'},
      {id:2,type:'interview',icon:'🎙️',title:'Interview completed',body:'Arjun Nair finished AI screening in 12m 04s',time:'2 hours ago',group:'Today'},
      {id:3,type:'applicant',icon:'👤',title:'12 new applicants',body:'Senior React Engineer received 12 new applications',time:'3 hours ago',group:'Today'},
      {id:4,type:'mention',icon:'💬',title:'Gwen mentioned you',body:'"Can you double check Tanishqua\'s partial call before we reschedule?"',time:'5 hours ago',group:'Today'},
      {id:5,type:'reminder',icon:'⏰',title:'Upcoming interview reminder',body:'Sneha Iyer\'s AI screening starts in 30 minutes',time:'6 hours ago',group:'Today'},
      {id:6,type:'shortlist',icon:'⭐',title:'Candidate shortlisted',body:'Meera Shah was shortlisted for Product Designer',time:'Yesterday',group:'Yesterday'},
      {id:7,type:'report',icon:'✨',title:'AI report generated',body:'Karan Mehta — DevOps Engineer scored 3.8 (Reject)',time:'Yesterday',group:'Yesterday'},
      {id:8,type:'interview',icon:'🎙️',title:'Call dropped',body:'Mitang Shah\'s call disconnected at 2m 10s',time:'Yesterday',group:'Yesterday'},
      {id:9,type:'applicant',icon:'👤',title:'New position published',body:'Data Scientist is now live on the careers page',time:'2 days ago',group:'Earlier'},
      {id:10,type:'mention',icon:'💬',title:'Aditi mentioned you',body:'"Let\'s sync on the DevOps pipeline candidates today."',time:'3 days ago',group:'Earlier'},
    ];
  }

