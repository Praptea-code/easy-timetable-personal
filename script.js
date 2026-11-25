const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const SHORT=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const CLASSES=[
 {d:1,s:"08:30",e:"10:30",type:"Workshop",code:"CU6051NI",title:"Artificial Intelligence",lec:"Mr. Roshan Shrestha",group:"AI2",block:"Skill",room:"Lab 08 - Roshan Shrestha"},
 {d:2,s:"06:30",e:"08:30",type:"Workshop",code:"CC6057NI",title:"Applied Machine Learning",lec:"Mr. Mahotsav Bhattarai",group:"AI2",block:"London",room:"SR 01 - Tower Bridge"},
 {d:3,s:"06:30",e:"08:30",type:"Workshop",code:"CT6008NI",title:"Big Data and Data Mining",lec:"Ms. Labbi Karmacharya",group:"AI2",block:"Skill",room:"Lab 10 - Jeevan Khatiwada"},
 {d:4,s:"08:00",e:"09:30",type:"Lecture",code:"CC6057NI",title:"Applied Machine Learning",lec:"Mr. Mahotsav Bhattarai",group:"AI1+AI2+AI3",block:"Alumni",room:"LT 05 - Amir Khadka"},
 {d:4,s:"09:30",e:"11:00",type:"Lecture",code:"CU6051NI",title:"Artificial Intelligence",lec:"Mr. Roshan Shrestha",group:"AI1+AI2+AI3",block:"Alumni",room:"LT 06 - Chhitesh Lal Shrestha"},
 {d:5,s:"06:30",e:"08:00",type:"Lecture",code:"CT6008NI",title:"Big Data and Data Mining",lec:"Ms. Labbi Karmacharya",group:"AI1+AI2+AI3+AI4+AI5+AI6",block:"Kumari",room:"Hall - 02"}
];
const tabsEl=document.getElementById("tabs"),panel=document.getElementById("panel");
const today=new Date().getDay();
let sel=today;

function mins(t){const[a,b]=t.split(":").map(Number);return a*60+b}
function fmt(t){let[h,m]=t.split(":").map(Number);const ap=h>=12?"PM":"AM";h=h%12||12;return h+":"+String(m).padStart(2,"0")+" "+ap}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}

function render(){
  tabsEl.innerHTML="";
  DAYS.forEach((n,i)=>{
    const b=document.createElement("button");
    b.className="tab"+(i===today?" today":"");
    b.textContent=SHORT[i];
    b.setAttribute("role","tab");
    b.setAttribute("aria-selected",i===sel);
    b.setAttribute("aria-label",n+(i===today?" (today)":""));
    b.onclick=()=>{sel=i;render()};
    tabsEl.appendChild(b);
  });
  const list=CLASSES.filter(c=>c.d===sel).sort((a,b)=>mins(a.s)-mins(b.s));
  const isToday=sel===today;
  const nowM=new Date().getHours()*60+new Date().getMinutes();
  let nextIdx=-1;
  if(isToday)nextIdx=list.findIndex(c=>mins(c.s)>nowM);
  let h=`<div class="dayline"><h2>${DAYS[sel]}${isToday?' <span class="badge">today</span>':''}</h2>`+
        (!isToday?`<button class="back" id="back">back to today</button>`:'')+`</div>`;
  if(!list.length){
    h+=`<div class="free"><b>No classes</b>${isToday?"Enjoy your day off!":"Nothing scheduled on "+DAYS[sel]+"."}</div>`;
  } else {
    list.forEach((c,i)=>{
      const live=isToday&&nowM>=mins(c.s)&&nowM<mins(c.e);
      const nxt=isToday&&i===nextIdx&&!list.some(x=>nowM>=mins(x.s)&&nowM<mins(x.e));
      h+=`<article class="card ${c.type==='Lecture'?'lec':''}${live?' now':''}">${live?'<span class="tag">happening now</span>':nxt?'<span class="tag">up next</span>':''}
        <div class="time"><span>${fmt(c.s)} – ${fmt(c.e)}</span><span class="type">${esc(c.type)}</span></div>
        <div class="title">${esc(c.title)}</div><div class="code">${esc(c.code)}</div>
        <dl class="meta"><dt>Lecturer</dt><dd>${esc(c.lec)}</dd><dt>Room</dt><dd>${esc(c.room)}</dd><dt>Block</dt><dd>${esc(c.block)}</dd><dt>Group</dt><dd>${esc(c.group)}</dd></dl></article>`;
    });
  }
  panel.innerHTML=h;
  const back=document.getElementById("back");
  if(back)back.onclick=()=>{sel=today;render()};
}

function tear(){
  const p=document.getElementById("paper"),w=p.offsetWidth,h=p.offsetHeight,pts=[];
  let seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
  const step=14,a=4;
  for(let x=0;x<=w;x+=step)pts.push([x,r()*a]);
  for(let y=0;y<=h;y+=step)pts.push([w-r()*a,y]);
  for(let x=w;x>=0;x-=step)pts.push([x,h-r()*a]);
  for(let y=h;y>=0;y-=step)pts.push([r()*a,y]);
  p.style.clipPath="polygon("+pts.map(q=>q[0].toFixed(1)+"px "+q[1].toFixed(1)+"px").join(",")+")";
}
new ResizeObserver(tear).observe(document.getElementById("paper"));
render();
setInterval(()=>{if(new Date().getDay()!==today)location.reload();else render()},60000);
