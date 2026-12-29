"use strict";
const KOKETSO_WHATSAPP = "27658829664";
const LOCK = Date.now()<Date.parse("2027-01-01T00:00:00+02:00");
const PRICE = LOCK?250:350;
const PRICE90 = LOCK?"R700":"R900";
let spotsOpen = true;
try{fetch("/api/spots",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(j&&typeof j.open==="boolean")spotsOpen=j.open;}).catch(()=>{});}catch(e){}
const REPLY_HOURS = "6am and 8pm";
const CLIENT_QUOTES = [
  {firstName:"Samukelisiwe",win:"Wearing the smaller jeans she bought in September.",quote:"Beginning of Sept I purposely bought smaller size jeans and today I am wearing the jeans 💃🏾",consent:true},
  {signedAs:"Ms Ndlovu",win:"Her size 40 skirt fits again.",quote:"I wore my size 40 skirt to church yesterday. It was tight, it fits well now.",consent:true},
  {firstName:"Donda",win:"Never leaving KamLife. She calls it life changing.",said:"on WhatsApp",consent:true},
  {firstName:"Puntsa",win:"Seeing her abs come through.",quote:"The abs are coming!",consent:true},
  {win:"Back in a dress she hadn't worn in two years.",said:"in a voice note",consent:true},
  {firstName:"Tshiamo",win:"Feels like a superhero since he joined.",quote:"I feel like a superhero ever since I joined.",consent:true},
];
const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029VbDsTWZJP20vhfLR6a0K";
const SOURCES = new Set(["IG", "TT", "STATUS", "CELEB", "SHARE"]);
const SRC = SOURCES.has(location.hash.slice(1).toUpperCase()) ? location.hash.slice(1).toUpperCase() : "LINK";
const Q = {
 goal:[["weight","Lose the weight"],["shape","Lose fat and get the shape"],["muscle","Build muscle and get strong"],["keep","Keep what I’ve lost, and tone"],["fitness","Get fit and feel good again"],["guidance","I’m not sure. Help me choose"]],
 now:[["0","Not yet"],["onoff","On and off"],["1-2","1–2 days a week"],["3-4","3–4 days a week"],["5+","5 days or more"]],
 med:[["none","Nothing. I’m over 18 and healthy"],["injury","An old injury you must work around"],["glp","Weight-loss medicine from my doctor, like Ozempic"],["managed","A condition I manage with my doctor, like blood pressure or diabetes, or I had a baby recently"],["refer","I’m pregnant, or I have a heart condition, recent surgery, an eating disorder history, or symptoms that worry me"],["unsure","I’m not sure what’s safe for me"],["minor","I’m under 18"]]
};
const STEPS = [
 {key:"who",title:"Who am I coaching?"},
 {key:"goal",title:"What do you want?",list:"goal"},
 {key:"now",title:"Do you train right now?",sub:"Gym or home, both count.",list:"now"},
 {key:"med",title:"Anything I must take care with?",sub:"Last one. If more than one fits, pick the most serious. This is a first check, not medical clearance.",list:"med"}
];
const REQUIRED=["goal","now","med"];
const HEALTH_LABELS = {none:"All good",injury:"Old injury, work around it",glp:"On weight-loss medicine from a doctor",managed:"A condition managed with a doctor"};
const SAYS={
 goal:()=>"Perfect 👌",
 now:a=>({weight:"Noted 👌 We start with the BASICS.",shape:"Good. Then we LIFT 🔥",muscle:"Good. HEAVY and consistent 🔥",keep:"That’s the hard part. We hold it TOGETHER 👌",fitness:"Noted 👌 Walking counts too.",guidance:"No stress. That’s my job 👌"}[a.goal]),
 med:a=>a.now==="0"?"No stress. We start LIGHT 👌":a.now==="onoff"?"That’s why you’ve got me 👌":"Good. Then we make it COUNT 🔥"
};
function routeAnswers(a,spotsOpen){
 if(["refer","unsure"].includes(a.med))return {outcome:"MEDICAL",grade:null};
 if(a.med==="minor")return {outcome:"GUARDIAN",grade:null};
 if(!REQUIRED.every(k=>Q[k].some(o=>o[0]===a[k])))return {outcome:"INCOMPLETE",grade:null};
 return {outcome:spotsOpen?"FIT_OPEN":"FIT_FULL",grade:a.now==="0"?"C":a.now==="onoff"?"B":"A"};
}
function firstName(raw){const word=String(raw).trim().split(/\s+/u)[0]||"";const safe=Array.from(word.replace(/[^\p{L}\p{M}'’-]/gu,"")).slice(0,40).join("");return safe?safe.charAt(0).toLocaleUpperCase("en-ZA")+safe.slice(1):"";}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function labelFor(key,value){return ((Q[key]||[]).find(o=>o[0]===value)||[])[1]||"";}
function messageFor(a,result){
 if(!["FIT_OPEN","FIT_FULL"].includes(result.outcome))return "";
 const full=result.outcome==="FIT_FULL";
 const tag=`${full?"P·":""}${result.grade}·${SRC}${["managed","glp"].includes(a.med)?" ·MED":a.med==="injury"?" ·INJ":""}`;
 return `Hi Coach 👋🏾 ${full?"Please add me to your PRIORITY LIST for the next intake 🙏🏾":"I want to start."}
🎯 I want: ${labelFor("goal",a.goal)}
🏋🏾 I train: ${labelFor("now",a.now)}
❤️ Health: ${HEALTH_LABELS[a.med]}${full?"":`
💳 I’ve seen the price: R${PRICE} a month or ${PRICE90} for 90 days`}
(${a.sex==="m"?"Man":"Woman"} ${tag})`;
}
function channelFollowHtml(raw=WHATSAPP_CHANNEL_URL){
 const url=typeof raw==="string"?raw.trim():"";
 if(!/^https:\/\/(?:www\.)?whatsapp\.com\/channel\/[A-Za-z0-9_-]+\/?$/.test(url))return "";
 return `<div class="plan-actions"><a id="followChannel" class="secondary" href="${escapeHtml(url)}" rel="noopener noreferrer">Follow the KamLife Channel ↗</a><p class="caption">Daily plates, training and client wins. Followers hear first when spots open. Following doesn’t message the coach.</p></div>`;
}
const WA_ICON='<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3.2C8.9 3.2 3.2 8.9 3.2 16c0 2.3.6 4.5 1.7 6.4L3.1 28.9l6.7-1.8c1.9 1 4 1.6 6.2 1.6 7.1 0 12.8-5.7 12.8-12.8S23.1 3.2 16 3.2zm0 23.3c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.1 1.1-3.9-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7 0-5.9 4.8-10.6 10.7-10.6S26.6 10 26.6 16 21.9 26.5 16 26.5zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.5 4.9.8.3 1.4.5 1.8.7.8.2 1.5.2 2 .1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
function startBtn(id,label,small){return `<button class="v-btn" id="${id}" type="button"><span>${label}<small>${small}</small></span><i>${WA_ICON}</i></button>`;}
function resultHtml(r){return `<figure class="v-res${r.stack?" stack":""}"><img src="${r.img}" width="720" height="1280" loading="lazy" decoding="async" alt="KamLife client, before and after"><figcaption class="v-res-cap"><span>Before</span><span>After</span></figcaption></figure>`;}
function landingSectionsHtml(){
 const faqs=[["What do you need from me?","Train on the days we agree. Send honest updates and meal photos, the good and the bad. Be willing to adjust food and weekends, not just training."],["How soon will I see results?","Most people feel it first: more energy, clothes fitting differently. How fast your body changes depends on where you start and how consistent you are. We check your progress every month, with photos or a tape measure, whichever you’re comfortable with."],["How do I pay?","By EFT to KamLife (Pty) Ltd, on the pay page I send you. If you’re outside South Africa, you can pay by card there. I’ll never DM you first asking for money."],["I’m using a GLP-1. Can you coach me?","Yes. Your doctor handles the medicine and I never touch it. I handle your strength training, your food, your steps and your sleep, so you work on your shape while the weight comes down."],["I run or do Hyrox. Must I stop?","No, keep it. We build your strength training and your food around it."],["What if it’s not for me?","Tell me within 7 days of paying and I’ll refund you in full. No awkward questions."]];
 const fit=[["You already train, or you’re ready to start properly.","You want a free plan to try on your own."],["You run, do Hyrox or use a GLP-1, and you want the shape too.","You want a quick fix before an event."],["You’ll send your meals and steps, the good and the bad.","You don’t want anyone checking in on you."]];
 const gets=["Your programme, built for your gym or your home.","Food built from what you already eat. Real South African food.","Me adjusting it every week, from your check-ins, meals and steps.","Message me any time. I reply myself, 6am to 8pm."];
 const how=[["You tell me where you are.","Your goal, your gym or home, and what you really eat."],["I build it around you.","Your training on a link, and how to eat with the food you already buy."],["You send me your day.","Meals, steps and sessions, straight on WhatsApp."],["I reply and adjust.","Me, not a bot. We change what’s not working, every week."]];
 const plates=[["pap","Pap, steak and wors","KEEP the pap. Add some greens 👌"],["sunday","Sunday plate","Enjoy it. One plate, not two 👌"],["lunchbox","Work lunchbox","Packed from home. No takeaways today 🔥"],["fish","Tinned fish and eggs","PROTEIN. And it’s cheap 🔥"],["kota","A kota","Not every day. Have it, then the next meal is CLEAN 👌"],["beans","Pap and beans","Less pap, more of the beans 👌"],["tuna","Tuna and eggs","Perfect. Same again tomorrow 👌"],["eggs","Eggs and avo on bread","Breakfast DONE 👌"]];
 const talk=[`<div class="her pic"><img src="/start/plates/beans.webp" width="720" height="900" alt=""><b>Lunch 🍽️</b></div>`,`<p class="me">Good 👌 Less pap, MORE of the beans.</p>`,`<p class="her">Gym day. What am I doing?</p>`,`<p class="me">Legs. It’s on your link, day 1. Go HEAVY 🔥</p>`,`<p class="her">Leg day done ✅ 9 200 steps</p>`,`<p class="me">800 to go. Go HEAVIER next week 🔥</p>`];
 return `<section class="sec res-sec" aria-labelledby="resultsTitle"><div class="wrap res-head"><div><h2 id="resultsTitle">They did it on the basics.</h2><p class="lead">Real KamLife clients. Different bodies, different starting points.</p></div></div><div class="v-results">${RESULTS.map(resultHtml).join("")}</div></section>`
 +testimonialsHtml(CLIENT_QUOTES)
 +coachHtml()
 +`<section class="sec who" aria-labelledby="whoTitle"><div class="wrap"><h2 id="whoTitle">Losing weight got easier. Getting the shape didn’t.</h2><p class="lead">All over South Africa people are running, doing Hyrox, or using a GLP-1. The scale goes down, and the body in the mirror still isn’t the one they wanted. That part is what KamLife is for.</p><ol class="who-l">${[["Lose it.","The fat comes down while you eat normal South African food, without starving."],["Shape it.","Strength training that builds your shoulders, back, glutes and legs."],["Keep it.","Habits that fit your real life, so you can carry on with them."]].map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ol></div></section>`
 +`<section class="sec food" aria-labelledby="foodTitle"><div class="wrap"><h2 id="foodTitle">Keep your pap.</h2><p class="lead">You don’t need salmon and quinoa. These are real plates, from real kitchens. We fix how much, and what goes with it.</p></div><ul class="plates" tabindex="0" aria-label="Real plates, swipe sideways">${plates.map(([f,n,say])=>`<li><img src="/start/plates/${f}.webp" width="720" height="900" loading="lazy" decoding="async" alt="${n}"><h3>${n}</h3><p>${say}</p></li>`).join("")}</ul><div class="wrap"><p class="never">No banned foods. No calorie counting.</p></div></section>`
 +`<section class="sec v-what" aria-labelledby="whatTitle"><div class="wrap chatrow"><div><h2 id="whatTitle">Your coach lives in your WhatsApp.</h2><p class="lead">Personal coaching for people who want to lose the fat, get the shape, and keep both.</p><ol class="how">${how.map(([h,t])=>`<li><h3>${h}</h3><p>${t}</p></li>`).join("")}</ol><p class="never">Nothing to download. No groups. No banned foods.</p></div><figure class="phone"><div class="phone-in"><div class="phone-top"><i class="kl" aria-hidden="true">K<b>L</b></i><div><b>KamLife</b><span>online</span></div></div><div class="talk">${talk.join("")}</div></div><figcaption>An example of a normal day</figcaption></figure></div></section>`
 +`<section class="sec price v-price" aria-labelledby="priceTitle"><div class="wrap"><h2 id="priceTitle">What you get.</h2><ul class="v-gets">${gets.map(g=>`<li>${g}</li>`).join("")}</ul><p class="v-amount"><b>R${PRICE}</b> a month</p><ul class="terms">${LOCK?"<li><strong>Join by 31 December to keep R250 a month, locked for life.</strong> From January, new clients pay R350.</li>":""}<li>Or ${PRICE90} for your first 90 days.</li><li>Month to month. Cancel anytime.</li><li>Not for you? Full refund within 7 days.</li><li>Pay by EFT. Outside South Africa, pay by card.</li></ul>${startBtn("begin2","Start on WhatsApp","Four taps, then we talk")}</div></section>`
 +`<section class="sec white" aria-labelledby="fitTitle"><div class="wrap"><h2 id="fitTitle">Is this for you?</h2><div class="fit-cols"><div><h3>Yes, if</h3><ul>${fit.map(f=>`<li>${f[0]}</li>`).join("")}</ul></div><div class="no"><h3>Not yet, if</h3><ul>${fit.map(f=>`<li>${f[1]}</li>`).join("")}</ul></div></div></div></section>`
 +`<section class="sec white v-faq" aria-labelledby="faqTitle"><div class="wrap"><h2 id="faqTitle">Good to know.</h2><div class="faqs">${faqs.map(([q,ans])=>`<details><summary>${q}</summary><p>${ans}</p></details>`).join("")}</div></div></section>`
 +`<section class="turn" aria-labelledby="turnTitle"><div class="wrap"><h2 id="turnTitle">Your turn.</h2>${startBtn("begin3","Start on WhatsApp","Gym or home. Real South African food.")}<p class="later">Not ready yet? <a class="lx-channel-btn" href="${escapeHtml(WHATSAPP_CHANNEL_URL)}" rel="noopener noreferrer">Follow the KamLife Channel</a></p></div></section>`
 +`<div class="v-sticky" id="vSticky" hidden>${startBtn("begin4","Start on WhatsApp",(LOCK?"Join by 31 Dec, keep R250 for life":`R${PRICE} a month, cancel anytime`))}</div>`;
}
function whoBtns(){return `<div class="who-b">${[["f","Woman"],["m","Man"]].map(([k,l])=>`<button type="button" data-sex="${k}">${l}</button>`).join("")}</div>`;}
function coachHtml(){
 const basics=["Walk, every day.","Strength train, at the gym or at home.","Eat whole food, fruit included.","Drink your water.","Sleep properly."];
 return `<section class="sec v-coach" aria-labelledby="coachTitle"><div class="wrap coach-g"><img src="/start/coach.webp" width="900" height="1037" loading="lazy" decoding="async" alt="Koketso, the KamLife coach"><div><h2 id="coachTitle">Meet your coach.</h2><blockquote><p>“South Africa has a weight problem. But now losing weight has become easier, and people still don’t get the shape they want. Or they get it and can’t keep it.</p><p>So I took it back to the basics. They changed my body and they changed my clients’ bodies.”</p></blockquote><ul class="v-basics">${basics.map(b=>`<li>${b}</li>`).join("")}</ul><p>Simple isn’t easy on your own. That’s my job: I keep you on the basics around your real life and your real food.</p><p class="sign">Koketso, founder of KamLife</p></div></div></section>`;
}
function testimonialsHtml(quotes=CLIENT_QUOTES){
 const ok=q=>q&&q.consent===true&&typeof q.win==="string"&&q.win.trim();
 const approved=Array.isArray(quotes)?quotes.filter(ok).slice(0,6):[];
 if(!approved.length)return '<section id="testimonials" class="testimonials" hidden aria-label="Client wins"></section>';
 const who=q=>typeof q.signedAs==="string"&&q.signedAs.trim()?escapeHtml(q.signedAs.trim().slice(0,40)):q.firstName&&firstName(q.firstName)?escapeHtml(firstName(q.firstName)):"KamLife client";
 return `<section id="testimonials" class="sec white" aria-labelledby="testimonialsTitle"><div class="wrap"><h2 id="testimonialsTitle">What they told me.</h2><ul class="v-wins">${approved.map(q=>`<li class="v-win"><h3>${escapeHtml(q.win.trim())}</h3>${typeof q.quote==="string"&&q.quote.trim()?`<blockquote>${escapeHtml(q.quote.trim())}</blockquote><p class="who">${who(q)}</p>`:`<p class="who">${who(q)}, ${escapeHtml(q.said||"on WhatsApp")}</p>`}</li>`).join("")}</ul></div></section>`;
}
const WA_LINK=m=>`https://api.whatsapp.com/send?phone=${KOKETSO_WHATSAPP}&text=${encodeURIComponent(m)}`;
function fallbackHtml(){return `<section class="fallback" id="fallback" aria-label="If WhatsApp did not open"><p>WhatsApp didn’t open? Message me on</p><span class="phone">065 882 9664</span><button class="secondary" type="button" id="copyMessage">Copy my message</button><p class="copy-status" id="copyStatus" role="status"></p><div id="manualCopy"></div></section>`;}
function renderOutcome(result,a){
 let badge="",title="",body="",extra="";
 switch(result.outcome){
 case "FIT_OPEN":title=a.med==="none"?"Perfect. Now talk to me.":"Let’s talk about your health first.";body=a.med==="none"?"Tap the button. WhatsApp opens with your message already written. You just press send.":"Tap the button and tell me more on WhatsApp. I only build your training once we’ve gone through it.";extra=`${["managed","glp","injury"].includes(a.med)?'<p class="sub">Coaching may need guidance from your clinician. This page hasn’t cleared you to change your training or eating.</p>':""}`;break;
 case "FIT_FULL":badge="You're ready";title="This intake is full.";body="I only take a small group each intake so every person actually gets coached, not ignored. Join the priority list and you’re first in line when the next intake opens.";extra=`<div class="card"><h3>While you wait</h3><p><strong>Send a photo of every meal to yourself for a week.</strong> Just look at them on Sunday. Most people see the problem straight away, and you'll start your intake already ahead.</p></div>${channelFollowHtml()}`;break;
 case "MEDICAL":badge="Your health first";title="Thank you for telling me.";body="What you’ve shared needs guidance from your doctor or treating professional before this general fitness coaching. This is about finding the right support for you, not judging your commitment.";extra="<p>Once your doctor gives you guidance about training and changing your eating, come back and we can discuss whether this coaching is appropriate for you.</p>";break;
 case "GUARDIAN":badge="A parent or guardian first";title="Let’s involve your parent or guardian.";body="This quick intake is for adults. Coaching for someone under 18 needs a separate conversation with a parent or guardian involved.";extra="<p>Please ask your parent or guardian to help you find suitable support. This page won’t sign you up or ask for payment.</p>";break;
 default:return "";
 }
 let html=`${badge?`<span class="badge">${badge}</span>`:""}<h1>${title}</h1><p>${body}</p>${extra}`;
 const note=["managed","glp"].includes(a.med)?`<p class="med-note"><strong>Keep your doctor in the loop.</strong> I coach your training, food habits, water, sleep and steps. Your doctor stays in charge of your condition and any medication, and I never change either.</p>`:"";
 if(["FIT_OPEN","FIT_FULL"].includes(result.outcome)){const msg=messageFor(a,result),open=result.outcome==="FIT_OPEN";html=`${badge?`<span class="badge">${badge}</span>`:""}<h1>${title}</h1><p>${body}</p><a id="whatsappLink" class="whatsapp" href="${escapeHtml(WA_LINK(msg))}" rel="noopener noreferrer"><span>${open?"Message me on WhatsApp":"Join the priority list on WhatsApp"}<small>${open?"I reply myself, 6am to 8pm":"You’re first in line when it opens"}</small></span>${WA_ICON}</a>${open?`<p class="deal-p"><b>R${PRICE}</b> a month, or ${PRICE90} for 90 days.${LOCK?" Join by 31 December and R250 is locked for life.":""}</p>`:""}<p class="pv">What you’ll send me</p><div class="bubble-you" id="msgView">${escapeHtml(msg).replace(/\n/g,"<br>")}</div>${fallbackHtml()}${extra}${note}`;}
 return html+'<button class="restart" type="button" id="restart">Start again</button>';
}
const COUNTED_OUTCOMES=["FIT_OPEN","FIT_FULL"];
let landingCounted=false;
const HERO = [["r1.webp",900],["r5.webp",1040]];
const RESULTS = ["r7.webp","r4.jpg","r6.webp","r8.webp","r2.webp","r3.webp"].map(f=>({img:"/start/results/"+f,stack:f==="r7.webp"}));
function setupLanding(root){
 const $=s=>root.querySelector(s),quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,save=!!(navigator.connection&&navigator.connection.saveData),seen="IntersectionObserver" in window;
 const hero=$(".hero");
 const sticky=$("#vSticky");
 if(!seen){sticky.hidden=false;return;}
 if(!quiet){const ph=$(".phone");ph.classList.add("play");const to=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;to.disconnect();[...ph.querySelectorAll(".talk>*")].forEach((l,i)=>setTimeout(()=>l.classList.add("in"),250+i*850));},{threshold:.35});to.observe(ph);}
 const near=new Set([hero]),so=new IntersectionObserver(es=>{for(const e of es)near[e.isIntersecting?"add":"delete"](e.target);sticky.hidden=near.size>0;});[hero,$(".v-price"),$(".turn")].forEach(x=>so.observe(x));
}
function count(step,outcome=""){try{if(step==="landing"){if(landingCounted)return;landingCounted=true;}if(navigator.doNotTrack==="1"||navigator.globalPrivacyControl===true)return;const safe=COUNTED_OUTCOMES.includes(outcome)?outcome:outcome?"OTHER":"";navigator.sendBeacon&&navigator.sendBeacon("/api/funnel",JSON.stringify({step,outcome:safe,src:SRC}));}catch{}}
let answers={},screen="landing",trail=[],advanceTimer=null;
const panel=document.getElementById("screen"),back=document.getElementById("back");
function visit(next){trail.push(screen);screen=next;try{history.pushState({kl:trail.length},"");}catch(e){}draw();}
function stepBack(){clearTimeout(advanceTimer);screen=trail.pop()||"landing";draw();}
window.addEventListener("popstate",()=>{if(screen!=="landing")stepBack();});
function draw(){clearTimeout(advanceTimer);document.body.dataset.screen=screen;document.querySelector(".footer").hidden=STEPS.some(q=>q.key===screen);panel.className="screen"+(screen==="landing"?" landing":"");back.hidden=screen==="landing";document.getElementById("progress").hidden=screen==="landing";const qi=STEPS.findIndex(q=>q.key===screen);const countNow=screen==="landing"?0:screen==="outcome"?STEPS.length:qi+.5;document.getElementById("progress").setAttribute("aria-valuenow",String(Math.floor(countNow)));document.getElementById("progressFill").style.width=`${countNow/STEPS.length*100}%`;document.getElementById("stepLabel").textContent=qi<0?"":`${qi+1} of ${STEPS.length}`;
 if(screen==="landing"){panel.innerHTML=`<section class="hero v-hero"><div class="stage two">${HERO.map(([f,w],k)=>`<figure style="--r:${w/1600}"><img src="/start/results/${f}" width="${w}" height="1600" ${k?"":'fetchpriority="high" '}decoding="async" alt="KamLife client, before and after"><figcaption><span>Before</span><span>After</span></figcaption></figure>`).join("")}</div><div class="hero-top"><a class="wordmark" href="/" aria-label="KamLife home">Kam<span>Life</span></a></div><div class="hero-foot"><h1><span>Lose the fat.</span> <span>Keep the shape.</span></h1><p>I’m Koketso. I coach you personally on WhatsApp: your training, and the South African food you already eat. Best if you already train, or you’re ready to start.</p><div class="hero-go"><p class="go-l">${WA_ICON}<span><b>Start on WhatsApp</b>Who am I coaching?</span></p>${whoBtns()}</div></div></section>`+landingSectionsHtml();for(const id of ["begin2","begin3","begin4"]){const b=document.getElementById(id);if(b)b.onclick=()=>visit("who");}panel.querySelectorAll("[data-sex]").forEach(b=>b.onclick=()=>{answers.sex=b.dataset.sex;count("q1");visit("goal");});const lc=panel.querySelector(".lx-channel-btn");if(lc)lc.onclick=()=>count("channel");count("landing");setupLanding(panel);}
 else if(qi>=0){drawStep(STEPS[qi],qi);count(`q${qi+1}`);}
else if(screen==="outcome"){const result=routeAnswers(answers,spotsOpen);if(result.outcome==="INCOMPLETE"){screen="who";draw();return;}panel.innerHTML=renderOutcome(result,answers);document.getElementById("restart").onclick=()=>{answers={};trail=[];screen="landing";draw();};const follow=document.getElementById("followChannel");if(follow)follow.addEventListener("click",()=>count("channel",result.outcome));const link=document.getElementById("whatsappLink");if(link){link.addEventListener("click",()=>count("contact",result.outcome));document.getElementById("copyMessage").onclick=async()=>{try{if(!(navigator.clipboard&&navigator.clipboard.writeText))throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(messageFor(answers,result));document.getElementById("copyStatus").textContent="Copied. Paste it into your WhatsApp chat.";}catch{document.getElementById("copyStatus").textContent="Press and hold the message below, then copy it.";const box=document.createElement("textarea");box.className="message-copy";box.readOnly=true;box.setAttribute("aria-label","Your message to copy");box.value=messageFor(answers,result);document.getElementById("manualCopy").replaceChildren(box);box.focus();box.select();}};}count("outcome",result.outcome);}
 panel.focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"});}
function next(qi){clearTimeout(advanceTimer);advanceTimer=setTimeout(()=>{const early=screen==="med"&&["refer","unsure","minor"].includes(answers.med);visit(early||qi===STEPS.length-1?"outcome":STEPS[qi+1].key);},280);}
function drawStep(q,qi){
 const say=SAYS[q.key]&&SAYS[q.key](answers);
 const body=q.key==="who"?whoBtns():`<div class="options">${Q[q.list].map(([v,l])=>`<button class="answer${answers[q.key]===v?" chosen":""}" type="button" data-answer="${v}" aria-pressed="${answers[q.key]===v}">${escapeHtml(l)}</button>`).join("")}</div>`;
 panel.innerHTML=`${say?`<p class="say"><i class="kl" aria-hidden="true">K<b>L</b></i><span>${escapeHtml(say)}</span></p>`:""}<h1>${escapeHtml(q.title)}</h1>${q.sub?`<p class="sub">${escapeHtml(q.sub)}</p>`:""}${body}`;
 const all=x=>[...panel.querySelectorAll(x)];
 all("[data-sex]").forEach(b=>b.onclick=()=>{answers.sex=b.dataset.sex;next(qi);b.classList.add("hit");});
 all("[data-answer]").forEach(b=>b.onclick=()=>{answers[q.key]=b.dataset.answer;all("[data-answer]").forEach(x=>{x.setAttribute("aria-pressed",String(x===b));x.classList.toggle("chosen",x===b);});next(qi);});
}
back.onclick=()=>{if(history.state&&history.state.kl){history.back();}else stepBack();};
draw();
