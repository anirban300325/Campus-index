const students = [
  {name:"Aarav Sharma",id:"BPC2026001",dept:"CST",year:"2nd Year",email:"aarav.sharma@bpc.edu",status:"Active"},
  {name:"Priya Das",id:"BPC2026002",dept:"IT",year:"2nd Year",email:"priya.das@bpc.edu",status:"Active"},
  {name:"Rahul Roy",id:"BPC2026003",dept:"CST",year:"3rd Year",email:"rahul.roy@bpc.edu",status:"Active"},
  {name:"Sneha Ghosh",id:"BPC2026004",dept:"ETCE",year:"1st Year",email:"sneha.ghosh@bpc.edu",status:"Pending"},
  {name:"Arjun Sen",id:"BPC2026005",dept:"IT",year:"3rd Year",email:"arjun.sen@bpc.edu",status:"Active"}
];
const notices = [
  {icon:"▣",title:"Semester examination schedule published",desc:"Check the examination section for the updated timetable.",date:"Today · 10:30 AM"},
  {icon:"◷",title:"Attendance submission deadline",desc:"Faculty members should update attendance records by Friday.",date:"Yesterday · 2:15 PM"},
  {icon:"✦",title:"Campus event registration open",desc:"Registration is now open for the annual technical fest.",date:"24 Nov 2026"}
];
const roles = {
  admin:{name:"Anirban Mondal",label:"Administrator",initials:"AM",greeting:"Good evening, Anirban",text:"Here’s what’s happening across your campus today.",action:"＋ Add new student",stats:[["Total students","1,248","↑ 12% this semester","♙","blue"],["Faculty members","86","Across 8 departments","♧","green"],["Average attendance","87.6%","↑ 4.2% this week","◷","orange"],["Active courses","32","Across all semesters","▤","purple"]]},
  faculty:{name:"Faculty Member",label:"Faculty",initials:"FM",greeting:"Welcome back, Faculty",text:"Here’s your teaching and attendance overview.",action:"＋ Mark attendance",stats:[["My students","124","Across assigned classes","♙","blue"],["Classes today","4","2 completed · 2 upcoming","▦","green"],["Attendance pending","2","Classes need submission","◷","orange"],["Results to review","18","Pending marks review","▤","purple"]]},
  student:{name:"Student User",label:"Student",initials:"SU",greeting:"Hello, Student",text:"Keep track of your attendance, results and campus updates.",action:"View my results",stats:[["My attendance","87.6%","Good standing","◷","blue"],["Current SGPA","8.4","Latest semester","▤","green"],["Enrolled courses","6","Current semester","▣","orange"],["New notices","3","Unread announcements","◉","purple"]]}
};
function initials(name){return name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase()}
function renderStats(role){document.getElementById("statsGrid").innerHTML=roles[role].stats.map(s=>`<div class="stat-card"><div class="stat-top"><span>${s[0]}</span><div class="stat-icon ${s[4]}">${s[3]}</div></div><strong>${s[1]}</strong><div class="stat-foot">${s[2]}</div></div>`).join("")}
function renderStudents(){const q=(document.getElementById("studentSearch")?.value||"").toLowerCase();const rows=students.filter(s=>(s.name+s.id+s.dept).toLowerCase().includes(q));const html=rows.map(s=>`<tr><td><div class="student-cell"><div class="student-avatar">${initials(s.name)}</div>${s.name}</div></td><td>${s.id}</td><td>${s.dept}</td><td>${s.year}</td><td>${s.email}</td><td><span class="status ${s.status==="Pending"?"pending":""}">${s.status}</span></td></tr>`).join("");const target=document.getElementById("studentRows");if(target)target.innerHTML=html||'<tr><td colspan="6">No matching students found.</td></tr>'}
function renderRecent(){document.getElementById("recentStudents").innerHTML=students.slice(0,4).map(s=>`<tr><td><div class="student-cell"><div class="student-avatar">${initials(s.name)}</div>${s.name}</div></td><td>${s.id}</td><td>${s.dept}</td><td>${s.year}</td><td><span class="status ${s.status==="Pending"?"pending":""}">${s.status}</span></td></tr>`).join("")}
function renderNotices(){const markup=notices.map(n=>`<div class="notice-item"><div class="notice-icon">${n.icon}</div><div><strong>${n.title}</strong><p>${n.desc}</p><small>${n.date}</small></div></div>`).join("");document.getElementById("noticePreview").innerHTML=markup;document.getElementById("allNotices").innerHTML=markup}
function setRole(role){const r=roles[role];document.getElementById("topName").textContent=r.name;document.getElementById("topRole").textContent=r.label;document.getElementById("topAvatar").textContent=r.initials;document.getElementById("welcomeTitle").innerHTML=r.greeting+' <span>✦</span>';document.getElementById("welcomeText").textContent=r.text;document.getElementById("primaryAction").textContent=r.action;renderStats(role);showToast(`${r.label} dashboard loaded`)}
function navigate(page){document.querySelectorAll(".page-view").forEach(p=>p.classList.add("hidden"));document.getElementById(page+"Page").classList.remove("hidden");document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));document.getElementById("breadcrumbPage").textContent=page.charAt(0).toUpperCase()+page.slice(1);document.getElementById("sidebar").classList.remove("open")}
document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
// Demo-only credentials. Replace with server-side authentication before deployment.
const demoAccounts = {
  admin: {login:"admin@campusflow.edu", password:"Admin@123"},
  faculty: {login:"faculty@campusflow.edu", password:"Faculty@123"},
  student: {login:"student@campusflow.edu", password:"Student@123"}
};
let activeRole = null;
function authenticate(event){
  event.preventDefault();
  const role=document.getElementById("loginRole").value;
  const login=document.getElementById("loginId").value.trim().toLowerCase();
  const password=document.getElementById("loginPassword").value;
  const account=demoAccounts[role];
  const error=document.getElementById("loginError");
  if(login!==account.login || password!==account.password){
    error.textContent="Incorrect email/ID or password for the selected account.";
    error.classList.add("show");
    return;
  }
  error.classList.remove("show");
  activeRole=role;
  document.getElementById("loginScreen").style.display="none";
  document.getElementById("appShell").classList.add("authenticated");
  document.getElementById("signedInRole").textContent=roles[role].label.toUpperCase()+" PORTAL";
  setRole(role);
  navigate("overview");
  if(document.getElementById("rememberMe").checked) sessionStorage.setItem("campusflowRole",role);
}
document.getElementById("loginForm").addEventListener("submit",authenticate);
document.getElementById("togglePassword").addEventListener("click",()=>{
  const field=document.getElementById("loginPassword");
  const visible=field.type==="password";
  field.type=visible?"text":"password";
  document.getElementById("togglePassword").textContent=visible?"Hide":"Show";
  document.getElementById("togglePassword").setAttribute("aria-label",visible?"Hide password":"Show password");
});
document.getElementById("loginRole").addEventListener("change",()=>{
  document.getElementById("loginError").classList.remove("show");
});

function primaryAction(){const role=document.getElementById("roleSelect").value;if(role==="student")navigate("results");else if(role==="faculty")navigate("attendance");else showToast("Student registration form can be connected here.")}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
function toggleSidebar(){document.getElementById("sidebar").classList.toggle("open")}
function logout(){
  activeRole=null;
  sessionStorage.removeItem("campusflowRole");
  document.getElementById("appShell").classList.remove("authenticated");
  document.getElementById("loginScreen").style.display="grid";
  document.getElementById("loginForm").reset();
  document.getElementById("loginPassword").type="password";
  document.getElementById("togglePassword").textContent="Show";
  document.getElementById("loginError").classList.remove("show");
}
document.getElementById("todayLabel").textContent=new Intl.DateTimeFormat("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date()).toUpperCase();
renderStats("admin");renderStudents();renderRecent();renderNotices();
