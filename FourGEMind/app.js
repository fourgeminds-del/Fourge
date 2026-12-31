const $=s=>document.querySelector(s)
const groups=['All Courses','Skill Development','IBM Program','Professional','Competitive Exams','Higher Education']
const categories=[...new Set(courses.map(c=>c[1]))]
const order=[0,1,4,5,10,23,13,...courses.map((_,i)=>i).filter(i=>![0,1,4,5,10,23,13].includes(i))]
const routes=['courses','skills','ibm','professional','exams','higher']
const slug=i=>i===33?'study-abroad':i===34?'mba':'course-'+i
let active=0,expanded=false,selected=null
const search=$('input'), modal=$('dialog'), panel=$('#panel')
function render(){
 $('#filters').innerHTML=groups.map((g,i)=>`<button data-group="${i}" aria-pressed="${i===active}">${g}</button>`).join('')
 const q=search.value.trim().toLowerCase()
 const list=order.filter(i=>{
 const [name,cat,desc,topics]=courses[i]
 const k=categories.indexOf(cat)
 return (!active||active===(k<6?1:k===6?3:k===7?2:k-4)) && [name,cat,desc,...topics].join(' ').toLowerCase().includes(q)
 })
 const limit=expanded||q?list.length:6
 $('#grid').innerHTML=list.slice(0,limit).map(i=>{
 const [title,cat]=courses[i]
 return `<a class="card" href="#${slug(i)}"><img loading="lazy" src="images/${i}.webp" alt=""><div><small>${cat}</small><h3>${title}</h3><strong>View program <span>↗</span></strong></div></a>`
 }).join('')||'<p>No courses found. Try another search or category.</p>'
 $('#more').hidden=list.length<=limit
}
function filter(i){
 active=i;expanded=false;search.value='';render()
}
search.oninput=render
$('#filters').onclick=e=>{if(e.target.dataset.group)filter(+e.target.dataset.group)}
$('#more').onclick=()=>{expanded=true;render()}
function show(html){
 panel.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('.close').focus()
}
function close(){
 modal.close()
 if(selected!==null||pages[location.hash.slice(1)])history.replaceState(null,'',location.href.split('#')[0])
 selected=null
}
$('.close').onclick=close
modal.oncancel=e=>{e.preventDefault();close()}
modal.onclick=e=>{if(e.target===modal)close()}
function contact(){
 show(`<h2 id="title">Contact Us</h2><p>Ask about a course or talk to an advisor.</p>
 <form><label>Full name<input required pattern=".*\\S.*" maxlength="90" autocomplete="name" placeholder="Your name"></label>
 <label>Email address<input required type="email" autocomplete="email" placeholder="you@example.com"></label>
 <label>Phone number<input type="tel" autocomplete="tel" required pattern="(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[+0-9 \\(\\)\\-]+" placeholder="+91 00000 00000"></label>
 <label>Program of interest<select><option>General enquiry</option>${courses.map(([t,c],i)=>`<option ${selected===i?'selected':''}>${t} · ${c}</option>`).join('')}</select></label>
 <label>Message (optional)<textarea rows="2" maxlength="1200" placeholder="How can we help?"></textarea></label>
 <button>Send request <span>→</span></button><small>Demo form. No details are sent or saved.</small></form>`)
 $('form').onsubmit=e=>{
 e.preventDefault()
 show(`<div class="success" role="status"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36"/><path d="M23 41l12 12 23-25"/></svg><h2 id="title">Request sent!</h2><p>This is a demo. To reach FourGEMind directly, email <a href="mailto:support@fourgemind.com">support@fourgemind.com</a>.</p><button id="done">Done</button></div>`)
 $('#done').onclick=close
 }
}
const pages={
 careers:['Careers','Interested in working with FourGEMind? Email support@fourgemind.com with your area of expertise and the role you are looking for.'],
 privacy:['Privacy Policy','This preview checks form entries in your browser. It does not submit them to a server, save them in browser storage or use analytics cookies. If you call or email us directly, you share your contact information with FourGEMind.'],
 terms:['Terms & Conditions','Course outlines are for information only. Confirm availability, fees, schedules and certification providers with FourGEMind before enrolling. This website does not accept payments or complete enrolment.']
}
function route(){
 const key=location.hash.slice(1)
 modal.close();selected=null
 const i=order.find(n=>slug(n)===key)
 const cta='<button data-contact>Contact Us <span>↗</span></button>'
 if(i!==undefined){
 selected=i
 const [title,cat,desc,topics]=courses[i]
 show(`<img class="cover" src="images/${i}.webp" alt=""><small>${cat}${i<32?' · Beginner & Intermediate':''}${cat==='IBM'?' · 20 hours':''}</small><h2 id="title">${title}</h2><p>${desc}</p><b>${i>=33?'Areas of guidance':'What you’ll learn'}</b><ul>${topics.map(t=>'<li>'+t+'</li>').join('')}</ul>${cta}`)
 }else if(pages[key]){
 const [title,body]=pages[key]
 show(`<h2 id="title">${title}</h2><p>${body}</p>${cta}`)
 }else if(routes.includes(key)){
 filter(routes.indexOf(key));$('#courses').scrollIntoView()
 }
}
function menu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 if(e.target.closest('#menu'))return menu(!$('nav').classList.contains('open'))
 menu(false)
 if(e.target.closest('[data-contact]'))contact()
 const link=e.target.closest('a')
 if(link&&link.hash&&link.hash===location.hash)route()
})
window.onhashchange=route
render();route()
