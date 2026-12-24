const $=s=>[...document.querySelectorAll(s)];
const answers={about:"Tanmay Pawar, second-year B.Tech Cyber Security student at Sanjivani University.",skills:"Python, C++, Java, SQL, web basics, Linux, and cybersecurity fundamentals.",goal:"To become a skilled cybersecurity professional.",learning:"DSA, networking, Linux, ethical hacking, digital forensics and Japanese.",help:"Topics: about, skills, goal, learning"};
const run=c=>out.textContent=""+(answers[c]||"Please type about, skills, goal or learning.");
out.style.whiteSpace="pre-line";
$("[data-c]").forEach(b=>b.onclick=()=>run(b.dataset.c));
cmd.onkeydown=e=>{if(e.key==="Enter"){run(cmd.value.trim().toLowerCase());cmd.value=""}};
$("[data-f]").forEach(b=>b.onclick=()=>{$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("[data-cat]").forEach(a=>a.hidden=b.dataset.f!=="all"&&a.dataset.cat!==b.dataset.f)});
$(".copy").forEach(b=>b.onclick=()=>navigator.clipboard.writeText(b.dataset.t).then(()=>b.textContent="Copied").catch(()=>b.textContent="Copy failed"));
addEventListener("scroll",()=>{bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+"%";let id="";$("section").forEach(s=>{if(s.getBoundingClientRect().top<200)id=s.id});$("nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+id))});
