"use strict";
const KOKETSO_WHATSAPP = "27658829664";
const LOCK = Date.now()<Date.parse("2027-01-01T00:00:00+02:00");
const PRICE = LOCK?250:350;
const PRICE90 = LOCK?"R700":"R900";
let spotsOpen = true;
try{fetch("/api/spots",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(j&&typeof j.open==="boolean")spotsOpen=j.open;}).catch(()=>{});}catch(e){}
const REPLY_HOURS = "6am and 8pm";
const CLIENT_QUOTES = [
  {win:"Back in a dress she hadn't worn in two years.",said:"in a voice note",consent:true},
  {firstName:"Samukelisiwe",win:"Wearing the smaller jeans she bought in September.",quote:"Beginning of Sept I purposely bought smaller size jeans and today I am wearing the jeans 💃🏾",consent:true},
  {signedAs:"Ms Ndlovu",win:"Her size 40 skirt fits again.",quote:"I wore my size 40 skirt to church yesterday. It was tight, it fits well now.",consent:true},
  {firstName:"Donda",win:"Never leaving KamLife. She calls it life changing.",said:"on WhatsApp",consent:true},
  {firstName:"Puntsa",win:"Seeing her abs come through.",quote:"The abs are coming!",consent:true},
  {firstName:"Tshiamo",win:"Feels like a superhero since he joined.",quote:"I feel like a superhero ever since I joined.",consent:true},
];
const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029VbDsTWZJP20vhfLR6a0K";
const OPEN_TO_STARTERS = true;
const SOURCES = new Set(["IG", "TT", "STATUS", "CELEB", "SHARE"]);
const SRC = SOURCES.has(location.hash.slice(1).toUpperCase()) ? location.hash.slice(1).toUpperCase() : "LINK";
const Q = {
 goal:[["weight","Lose the weight"],["shape","Lose fat and get the shape"],["muscle","Build muscle and get strong"],["keep","Keep what I’ve lost, and tone"],["fitness","Get fit and feel good again"],["guidance","I’m not sure. Help me choose"]],
 focus:[["stomach","Stomach"],["glutes","Glutes"],["legs","Legs"],["back","Back"],["shoulders","Shoulders"],["arms","Arms"],["chest","Chest"]],
 kit:[["gym","At a gym","/plan/t/f/legpress_a.webp"],["db","Home, with dumbbells","/plan/t/f/split_b.webp"],["multi","Home, with a multi-gym","/plan/t/m/pulldown_b.webp"],["none","Home, no equipment","/plan/plate/s/kitchen.webp"]],
 now:[["0","I don’t"],["onoff","On and off"],["1-2","1–2 days"],["3-4","3–4 days"],["5+","5 or more"]],
 can:[["2","2 days"],["3","3 days"],["4","4 or more"]],
 need:[["food","I don’t know what to eat, or how much"],["weekends","Weekends, braais and eating out"],["stuck","I train, but my body doesn’t change"],["restart","I start strong, then I stop"],["time","Work, taxis, kids. No time"],["unsure","I honestly don’t know"]],
 eat:[["pap","Pap or rice, meat and gravy"],["cook","Home-cooked, meat and veg"],["buy","Kota, takeaways or work food"],["late","I barely eat until evening"]],
 move:[["sit","I sit most of the day"],["some","A bit of both"],["feet","I’m on my feet all day"]],
 med:[["none","Nothing. I’m over 18 and healthy"],["injury","An old injury you must work around"],["glp","Weight-loss medicine from my doctor, like Ozempic"],["managed","A condition I manage with my doctor, like blood pressure or diabetes, or I had a baby recently"],["refer","I’m pregnant, or I have a heart condition, recent surgery, an eating disorder history, or symptoms that worry me"],["unsure","I’m not sure what’s safe for me"],["minor","I’m under 18"]],
 commit:[["ready","Yes, I’m in"],["support","Yes, but push me"],["trainonly","I only want a programme"],["no","Not right now"]],
 start:[["now","This week"],["payday","Next payday"],["looking","I’m just looking"]]
};
const STEPS = [
 {key:"who",title:"Who am I coaching?"},
 {key:"goal",title:"What do you want?",list:"goal"},
 {key:"focus",title:"Show me where.",sub:"Tap one or two places you want to change most."},
 {key:"kit",title:"Where will you train?"},
 {key:"days",title:"Your week, honestly.",rows:[["now","Right now I train"],["can","I can really do"]]},
 {key:"need",title:"What keeps pulling you back?",sub:"Tap one or two.",list:"need",max:2},
 {key:"day",title:"A normal day for you.",rows:[["eat","My food"],["move","My days"]]},
 {key:"med",title:"Anything I must take care with?",sub:"If more than one fits, pick the most serious. This is a first check, not medical clearance.",list:"med"},
 {key:"deal",title:"This is how I coach.",rows:[["commit","Can you do that?"],["start","When do we start?"]]}
];
const ZONE={stomach:["/plan/plate/s/spread.webp","Stomach is food, steps and training together."],glutes:["/plan/t/f/hipthrust_b.webp","Hip thrusts, split squats, leg press."],legs:["/plan/t/f/legpress_b.webp","Leg press, curls and extensions."],back:["/plan/t/f/pulldown_b.webp","Pulldowns and rows."],shoulders:["/plan/t/f/shoulderpress_b.webp","Presses and raises."],arms:["/plan/t/f/curlcable_b.webp","Curls and pushdowns."],chest:["/plan/t/m/chestpress_b.webp","One press, one fly, twice a week."],all:["/plan/plate/s/gym.webp","Every muscle, every week."]};
const zoneAt=a=>{const f=a.focus||[];return f[f.length-1]||"";};
function zonePic(a){const z=zoneAt(a),u=(ZONE[z]||ZONE.all)[0],id=(/\/plan\/t\/f\/([a-z]+)_b/.exec(u)||[])[1];return id&&a.sex==="m"?photoOf("m",id)+"_b.webp":u;}
function zoneSay(a){const z=zoneAt(a);return z?ZONE[z][1]:"Tap one and I’ll show you how we get there.";}
const REQUIRED=["goal","commit","start","med"];
const HEALTH_LABELS = {none:"All good",injury:"Old injury, work around it",glp:"On weight-loss medicine from a doctor",managed:"A condition managed with a doctor"};
const SAYS={
 goal:()=>"Perfect 👌",
 focus:a=>({weight:"Noted 👌 We start with the BASICS.",shape:"Good. Then we LIFT 🔥",muscle:"Good. HEAVY and consistent 🔥",keep:"That’s the hard part. We hold it TOGETHER 👌",fitness:"Noted 👌 Walking counts too.",guidance:"No stress. That’s my job 👌"}[a.goal]),
 kit:a=>{const f=a.focus||[];return f[0]==="all"?"All of it. I like that 🔥":f.includes("stomach")?"Noted 👌 Stomach is food, steps AND training.":"Noted 👌 It gets EXTRA sets.";},
 days:a=>({gym:"Gym 👌 I’ll use the machines you have.",db:"Dumbbells are ENOUGH 👌",multi:"Good machine to have 👌",none:"No equipment, NO problem 👌"}[a.kit]),
 need:a=>`${a.can==="4"?"4":a.can} days is PLENTY 👌`,
 day:a=>({food:"You’ll eat food you ALREADY buy 👌",weekends:"The braai STAYS. We plan for it 👌",stuck:"Then we CHANGE something 👌",restart:"That’s why you’ve got me 👌",time:"We fit it around your life 👌",unsure:"No stress. We’ll find it 👌"}[(a.need||[])[0]]),
 med:a=>({pap:"KEEP the pap. We fix the portion 👌",cook:"Good. We build on that 👌",buy:"Then we work WITH it 👌"}[a.eat]||"Noted 👌 Almost done."),
 deal:a=>a.med==="none"?"Perfect 👌 Last one.":"Thank you for telling me. We’ll talk about it first 👌"
};
function routeAnswers(a,spotsOpen){
 if(a.now)a={...a,train:trainOf(a)};
 if(["refer","unsure"].includes(a.med))return {outcome:"MEDICAL",grade:null};
 if(a.med==="minor")return {outcome:"GUARDIAN",grade:null};
 if(!REQUIRED.every(k=>Q[k].some(o=>o[0]===a[k])))return {outcome:"INCOMPLETE",grade:null};
 const notYetConsistent=a.train==="none"||(a.train==="onoff"&&a.commit==="support");
 if(notYetConsistent&&!OPEN_TO_STARTERS)return {outcome:"STARTER",grade:null};
 if(a.commit==="no")return {outcome:"NOT_READY",grade:null};
 if(notYetConsistent)return {outcome:spotsOpen?"FIT_OPEN":"FIT_FULL",grade:"C"};
 const grade=a.commit==="trainonly"?"T":a.commit==="ready"&&["gym","home"].includes(a.train)?"A":"B";
 return {outcome:spotsOpen?"FIT_OPEN":"FIT_FULL",grade};
}
function firstName(raw){const word=String(raw).trim().split(/\s+/u)[0]||"";const safe=Array.from(word.replace(/[^\p{L}\p{M}'’-]/gu,"")).slice(0,40).join("");return safe?safe.charAt(0).toLocaleUpperCase("en-ZA")+safe.slice(1):"";}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function labelFor(key,value){return (Q[key]||[]).find(o=>o[0]===value)?.[1]||"";}
const listOf=(key,v)=>(Array.isArray(v)?v:v?[v]:[]).map(x=>x==="all"?"All over":labelFor(key,x)).filter(Boolean).join("; ");
const trainOf=a=>a.now==="0"?"none":a.now==="onoff"?"onoff":a.kit==="gym"?"gym":"home";
const AGES=[["18-24","18–24"],["25-34","25–34"],["35-44","35–44"],["45-54","45–54"],["55+","55+"]];
function aboutLine(a){const n=firstName(a.name||"");if(!n)return "";const who=[a.sex==="f"?"woman":a.sex==="m"?"man":"",a.age||""].filter(Boolean).join(", ");const place=String(a.place||"").replace(/[\r\n]+/g," ").trim().slice(0,40);return `I'm ${n}${who?` (${who})`:""}${place?`, based in ${place}`:""}.`;}
function programmeCode(a){try{return root().KAMLIFE_BUILD.encode(buildCfg(a,false)).slice(1);}catch{return "";}}
const root=()=>typeof window==="undefined"?globalThis:window;
const FOCUS_CODE={glutes:"g",legs:"g",back:"b",shoulders:"b",arms:"a"};
function buildCfg(a,keep=true){const f=(a.focus||[]).map(x=>FOCUS_CODE[x]).find(Boolean)||"";return {sex:a.sex==="m"?"m":"f",days:Number(a.can)||3,eq:{gym:"g",db:"d",multi:"m",none:""}[a.kit]||"",focus:f,keep};}
function messageFor(a,result){
 if(!["FIT_OPEN","FIT_FULL"].includes(result.outcome)&&!result.door)return "";
 const full=result.outcome==="FIT_FULL",code=programmeCode(a);
 const tag=`${full?"P·":""}${result.grade}·${SRC}${["managed","glp"].includes(a.med)?" ·MED":a.med==="injury"?" ·INJ":""}`;
 const now={"0":"not training yet",onoff:"on and off now"}[a.now]||`${String(a.now||"").replace("-","–")} days now`;
 const who=aboutLine(a);
 return `Hi Coach 👋🏾 ${who?who+" ":""}${full?"Please add me to your PRIORITY LIST for the next intake 🙏🏾":"I did the KamLife check."}
🎯 I want: ${labelFor("goal",a.goal)}
🔥 Focus: ${listOf("focus",a.focus).replace(/; /g," and ")||"All over"}
🏋🏾 Training: ${labelFor("kit",a.kit)}, ${now}, can do ${labelFor("can",a.can)}
🧱 Pulls me back: ${listOf("need",a.need)}
🍽️ Food: ${labelFor("eat",a.eat)}
👟 My day: ${labelFor("move",a.move)}
❤️ Health: ${HEALTH_LABELS[a.med]}
✅ Coaching: ${labelFor("commit",a.commit)}. Start: ${labelFor("start",a.start)}${full?"":`
💳 Price: seen it (R${PRICE}/month or ${PRICE90} for 90 days)`}
(${tag}${code?` ${code}`:""})`;
}
function starterMessage(){
 return `KamLife · My free 14-day starter

1. Three training sessions a week, with a rest day between. Start with a short, comfortable home or gym session using movements you know. The aim is showing up, not exhausting yourself.

2. Walk a little more every day. Start from what you do now and build gradually. Comfortable walking counts.

3. The plate rule: roughly half vegetables, a quarter protein and a quarter starch. Think spinach or cabbage; eggs, chicken or beans; pap, rice or potato. A flexible guide, not a calorie target.

Goal: do 6 sessions in 14 days, then come back to this link and answer for your current routine. No backfill or proof photos needed.
${typeof location.origin==="string"?location.origin+"/start":"/start"}

If you have an injury or a health condition, check with your treating professional before using or changing this routine. Stop if exercise causes pain or concerning symptoms. Your existing medical or nutrition advice comes first.

This is a starter, not a promise of enrolment. Current health, readiness and spots still apply.`;
}
function channelFollowHtml(raw=WHATSAPP_CHANNEL_URL){
 const url=typeof raw==="string"?raw.trim():"";
 if(!/^https:\/\/(?:www\.)?whatsapp\.com\/channel\/[A-Za-z0-9_-]+\/?$/.test(url))return "";
 return `<div class="plan-actions"><a id="followChannel" class="secondary" href="${escapeHtml(url)}" rel="noopener noreferrer">Follow the KamLife Channel ↗</a><p class="caption">Daily plates, training and client wins. Followers hear first when spots open. Following doesn’t message the coach.</p></div>`;
}
const WA_ICON='<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3.2C8.9 3.2 3.2 8.9 3.2 16c0 2.3.6 4.5 1.7 6.4L3.1 28.9l6.7-1.8c1.9 1 4 1.6 6.2 1.6 7.1 0 12.8-5.7 12.8-12.8S23.1 3.2 16 3.2zm0 23.3c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.1 1.1-3.9-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7 0-5.9 4.8-10.6 10.7-10.6S26.6 10 26.6 16 21.9 26.5 16 26.5zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.5 4.9.8.3 1.4.5 1.8.7.8.2 1.5.2 2 .1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
function startBtn(id,label,small){return `<button class="v-btn" id="${id}" type="button"><span>${label}<small>${small}</small></span><i>${WA_ICON}</i></button>`;}
function resultHtml(r){return `<figure class="v-res"><div class="v-res-frame">${r.video?`<video data-src="${r.video}" poster="${r.poster}" muted loop playsinline preload="none" width="540" height="960" aria-label="KamLife client, before and after"></video>`:`<img src="${r.img}" width="720" height="1280" loading="lazy" decoding="async" alt="KamLife client, before and after">`}</div><figcaption class="v-res-cap">${r.seq?"<span>Before, then after</span>":"<span>Before</span><span>After</span>"}</figcaption></figure>`;}
const FOOD="/plan/plate/f/",REAL={f:["chestpress","curlcable","hipthrust","lateralcable","legcurl","legext","legpress","pulldown","pushdown","rdl","rowclose","rowwide","shoulderpress","split"],m:["chestpress","curlcable","lateralcable","pecdeck","pulldown","pushdown","rowclose","rowwide"]};
const photoOf=(sx,id)=>{const x=[sx,sx==="m"?"f":"m"].find(k=>REAL[k].includes(id));return x?`/plan/t/${x}/${id}`:"";};
const PLATES=[
 {n:"Pap and chicken",say:"Half that pap, MORE spinach. Keep the chicken 👌",i:{pap:[[35,36,54],[27,33,31]],chicken:[[69,55,44],[64,34,45]],spinach:[[36,73,20],[47,65,54]]}},
 {n:"The braai",say:"Meat and salad first. One roll, not three 🔥",i:{wors:[[28,34,42],[24,34,26]],steak:[[66,32,42],[62,32,46]],"bread/1":[[24,66,32],[78,64,28]],"bread/2":[[49,73,32],0],"bread/3":[[74,64,32],0],salad:[0,[42,66,50]]}},
 {n:"Seven colours",say:"Eat it. One starch, not three. Fill up on the veg 👌",i:{rice:[[27,33,38],[25,33,29]],potato:[[25,64,30],0],stew:[[70,32,42],[68,32,42]],samp:[[49,20,28],0],butternut:[[52,69,24],[31,66,34]],spinach:[[74,64,22],[76,62,36]],beetroot:[[62,79,18],[54,72,30]]}},
 {n:"A kota",say:"Have it. Water, not cooldrink. Then the next meal is CLEAN 👌",i:{tk_kota:[[42,42,62],[42,42,62]],tk_cola:[[95,36,27],0],tk_water:[0,[95,36,27]]}},
 {n:"Fried chicken",say:"Keep the chicken. Peri-peri, and salad where the chips were 👌",i:{tk_fried:[[44,44,66],0],tk_cola:[[95,36,27],0],tk_peri:[0,[34,42,50]],salad:[0,[64,56,46]],tk_water:[0,[95,36,27]]}}];
const UP=["Push","Hold it","Slowly back"],PULL=["Pull","Squeeze","Slowly back"],DOWN=["Down, slowly","Stay tight","PUSH"];
const REPS={f:[["legpress","Leg press","Thighs and glutes",DOWN,"Feet shoulder-width. Push through your HEELS."],["hipthrust","Hip thrust","Glutes",UP,"Chin down. Squeeze at the top."],["pulldown","Lat pulldown","Back",PULL,"Pull your ELBOWS down, not your hands."],["shoulderpress","Shoulder press","Shoulders",UP,"Tummy tight. Don’t lean back."],["split","Split squat","Glutes, gym or home",DOWN,"Drop straight down. Front heel stays flat."]],
m:[["chestpress","Chest press","Chest",UP,"Shoulders back and down before you push."],["pulldown","Lat pulldown","Back",PULL,"Pull your ELBOWS down, not your hands."],["rowwide","Wide row","Upper back",PULL,"Chest tall. Don’t swing."],["lateralcable","Cable lateral raise","Shoulders",["Lift","Hold it","Slowly back"],"Lead with your elbow. Go lighter than you think."],["pushdown","Triceps pushdown","Arms",UP,"Elbows stay next to your ribs."]]};
function landingSectionsHtml(){
 const faqs=[["What do you need from me?","Train on the days we agree. Send honest updates and meal photos, the good and the bad. Be willing to adjust food and weekends, not just training."],["How soon will I see results?","Most people feel it first: more energy, clothes fitting differently. How fast your body changes depends on where you start and how consistent you are. We check your progress every month, with photos or a tape measure, whichever you’re comfortable with."],["How do I pay?","By EFT to KamLife (Pty) Ltd, on the pay page I send you. If you’re outside South Africa, you can pay by card there. I’ll never DM you first asking for money."],["I’m using a GLP-1. Can you coach me?","Yes. Your doctor handles the medicine and I never touch it. I handle your strength training, your food, your steps and your sleep, so you work on your shape while the weight comes down."],["I run or do Hyrox. Must I stop?","No, keep it. We build your strength training and your food around it."],["What if it’s not for me?","Tell me within 7 days of paying and I’ll refund you in full. No awkward questions."]];
 const fit=[["You already train, or you’re ready to start properly.","You want a free plan to try on your own."],["You run, do Hyrox or use a GLP-1, and you want the shape too.","You want a quick fix before an event."],["You’ll send your meals and steps, the good and the bad.","You don’t want anyone checking in on you."]];
 const gets=["Your programme, built for your gym or your home.","Food built from what you already eat. Real South African food.","Me adjusting it every week, from your check-ins, meals and steps.","Message me any time. I reply myself, 6am to 8pm."];
 const how=[["You tell me where you are.","Your goal, your gym or home, and what you really eat."],["I build it around you.","Your training on a link, and how to eat with the food you already buy."],["You send me your day.","Meals, steps and sessions, straight on WhatsApp."],["I reply and adjust.","Me, not a bot. We change what’s not working, every week."]];
 const talk=[`<p class="her">Lunch 🍽️ Pap, chicken and spinach</p>`,`<p class="me">Perfect 👌 Half that pap, MORE spinach. Keep the chicken.</p>`,`<p class="her">Gym day. What am I doing?</p>`,`<button class="me link" type="button" id="toShow"><img src="/plan/t/f/legpress_b.webp" width="1100" height="1245" loading="lazy" decoding="async" alt=""><b>Your programme, day 1</b><small>Tap to see every move</small></button>`,`<p class="her">Leg day done ✅ 9 200 steps</p>`,`<p class="me">800 to go. Go HEAVIER next week 🔥</p>`];
 return `<section class="sec res-sec" aria-labelledby="resultsTitle"><div class="wrap res-head"><div><h2 id="resultsTitle">They did it on the basics.</h2><p class="lead">Real KamLife clients. Different bodies, different starting points.</p></div><div class="res-nav"><button type="button" data-go="-1" aria-label="Previous clients">←</button><button type="button" data-go="1" aria-label="More clients">→</button></div></div><div class="v-results" tabindex="0" role="region" aria-label="Client before and after photos, swipe sideways">${RESULTS.map(resultHtml).join("")}</div></section>`
 +`<section class="eat" id="eat" aria-labelledby="eatTitle"><div class="wrap"><h2 id="eatTitle">What’s on your plate?</h2><p class="lead">Tap what you eat. I’ll show you what I change, and what I leave alone.</p><div class="dishes" role="group" aria-label="Pick your food">${PLATES.map((p,k)=>`<button type="button" data-dish="${k}" aria-pressed="${!k}">${p.n}</button>`).join("")}</div><div class="table"><div class="plate" id="plate" role="img"><img class="base" src="${FOOD}plate.webp" width="980" height="817" alt=""><div id="plateIn"></div></div></div><div class="fix"><p class="bub" id="plateSay" aria-live="polite"></p><div class="ways" role="group" aria-label="Compare the plates"><button type="button" data-way="0">Your plate</button><button type="button" data-way="1">After me</button></div></div><p class="never">Pap stays. The braai stays. No banned foods.</p></div></section>`
 +`<section class="reps" id="show" aria-labelledby="showTitle"><div class="wrap"><h2 id="showTitle">Do three reps with me.</h2><p class="lead">Your training opens like this. Tap Start and move with it.</p></div><div class="rigx"><div class="shot" id="shot"><img id="shA" width="1100" height="1245" alt=""><img id="shB" width="1100" height="1245" alt="" aria-hidden="true"><div class="cue" id="cue" aria-live="polite"></div></div><div class="side"><div class="mvs" id="mvs"></div><p class="tip" id="tip"></p><button type="button" class="go3" id="go3">Start</button><div class="pick" role="group" aria-label="Who is training">${[["f","Woman"],["m","Man"]].map(([k,l],n)=>`<button type="button" data-who="${k}" aria-pressed="${!n}">${l}</button>`).join("")}</div></div></div></section>`
 +`<section class="sec v-what" aria-labelledby="whatTitle"><div class="wrap chatrow"><div><h2 id="whatTitle">Your coach lives in your WhatsApp.</h2><ol class="how">${how.map(([h,t])=>`<li><h3>${h}</h3><p>${t}</p></li>`).join("")}</ol><p class="never">Nothing to download. No groups. One-on-one.</p></div><figure class="phone"><div class="phone-in"><div class="phone-top"><i class="kl" aria-hidden="true">K<b>L</b></i><div><b>KamLife</b><span>online</span></div></div><div class="talk">${talk.join("")}</div></div><figcaption>An example of a normal day</figcaption></figure></div></section>`
 +testimonialsHtml(CLIENT_QUOTES)
 +`<section class="sec price v-price" aria-labelledby="priceTitle"><div class="wrap"><h2 id="priceTitle">What you get.</h2><ul class="v-gets">${gets.map(g=>`<li>${g}</li>`).join("")}</ul><p class="v-amount"><b>R${PRICE}</b> a month</p><ul class="terms">${LOCK?"<li><strong>Join by 31 December to keep R250 a month, locked for life.</strong> From January, new clients pay R350.</li>":""}<li>Or ${PRICE90} for your first 90 days.</li><li>Month to month. Cancel anytime.</li><li>Not for you? Full refund within 7 days.</li><li>Pay by EFT. Outside South Africa, pay by card.</li></ul>${startBtn("begin2","Start on WhatsApp","About a minute, then we talk")}</div></section>`
 +coachHtml()
 +`<section class="sec v-faq" aria-labelledby="faqTitle"><div class="wrap"><h2 id="faqTitle">Is this for you?</h2><div class="fit-cols"><div><h3>Yes, if</h3><ul>${fit.map(f=>`<li>${f[0]}</li>`).join("")}</ul></div><div class="no"><h3>Not yet, if</h3><ul>${fit.map(f=>`<li>${f[1]}</li>`).join("")}</ul></div></div><div class="faqs">${faqs.map(([q,ans])=>`<details><summary>${q}</summary><p>${ans}</p></details>`).join("")}</div></div></section>`
 +`<section class="turn" aria-labelledby="turnTitle"><div class="stage"><div class="inside"><h2 id="turnTitle">Your turn.</h2></div></div>${startBtn("begin3","Start on WhatsApp","Gym or home. Real South African food.")}<p class="later">Not ready yet? <a class="lx-channel-btn" href="${escapeHtml(WHATSAPP_CHANNEL_URL)}" rel="noopener noreferrer">Follow the KamLife Channel</a></p></section>`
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
 return `<section id="testimonials" class="sec wins" aria-labelledby="testimonialsTitle"><div class="wrap"><h2 id="testimonialsTitle">What they told me.</h2><div class="winl">${approved.map((q,k)=>`<details name="win"${k===1?" open":""}><summary>${escapeHtml(q.win.trim())}</summary>${typeof q.quote==="string"&&q.quote.trim()?`<blockquote>${escapeHtml(q.quote.trim())}</blockquote><p class="who">${who(q)}</p>`:`<p class="who">${who(q)}, ${escapeHtml(q.said||"on WhatsApp")}</p>`}</details>`).join("")}</div></div></section>`;
}
function fallbackHtml(){return `<section class="fallback" id="fallback" hidden aria-label="If WhatsApp did not open"><h3>WhatsApp didn't open?</h3><p>Tap ••• at the top and choose “Open in browser”, then try again. Copy your message first if you're switching browsers.</p><button class="secondary" type="button" id="copyMessage">Copy my message</button><span class="phone">065 882 9664</span><p class="copy-status" id="copyStatus" role="status"></p><div id="manualCopy"></div></section>`;}
function sessionHtml(a){
 let day;try{day=root().KAMLIFE_BUILD.build(buildCfg(a),new Date()).days;}catch{return "";}
 if(!day||!day.length)return "";
 const it=day[0].items,sx=a.sex==="m"?"m":"f",more=it.length-3,has=m=>photoOf(sx,m.man),first=it.find(has)||it[0],top=[first,...it.filter(m=>m!==first).slice(0,2)],u=has(first);
 return `<section class="sess" aria-label="Your first session"><div class="sess-film"><img src="${u?u+"_b":"/plan/plate/s/gym"}.webp" width="1100" height="1245" alt="${escapeHtml(first.name)}"><p><b>${escapeHtml(first.name)}</b>${first.sets} sets of 10–12</p></div><ol>${top.slice(1).map(m=>`<li>${has(m)?`<img src="${has(m)}_s.webp" width="240" height="287" alt="">`:""}<p><b>${escapeHtml(m.name)}</b>${m.sets} sets of 10–12</p><span>${escapeHtml(m.muscle)}</span></li>`).join("")}</ol><p class="sess-more">${more>0?`${more} more moves today, and `:""}${day.length-1} more ${day.length===2?"day":"days"}. You get the rest from me.</p>${["0","onoff"].includes(a.now)?`<p class="easy">Haven’t trained in a while? No stress. We start LIGHT, and any move that’s too hard gets an easier one 👌</p>`:""}</section>`;
}
function youHtml(a){return `<form class="ay" id="ay" novalidate><h2>Who am I talking to?</h2><label for="ayName">First name</label><input id="ayName" autocomplete="given-name" enterkeyhint="next" maxlength="40" value="${escapeHtml(a.name||"")}"><label for="ayPlace">Where you live</label><input id="ayPlace" autocomplete="address-level2" enterkeyhint="done" maxlength="40" placeholder="Soweto, Durban, Accra" value="${escapeHtml(a.place||"")}"><span class="ay-l" id="ageL">Age</span><div class="ay-chips" role="group" aria-labelledby="ageL">${AGES.map(([v,l])=>`<button type="button" class="ay-chip" data-age="${v}" aria-pressed="${a.age===v}">${l}</button>`).join("")}</div><p class="ay-err" id="ayErr" role="alert" hidden></p></form>`;}
function renderOutcome(result,a){
 let badge="",title="",body="",extra="";
 switch(result.outcome){
 case "FIT_OPEN":badge="Let's talk";title=a.commit==="trainonly"?"Let’s talk about it first.":a.med==="none"?"Your first session is ready.":"Let’s talk about your health first.";body=a.commit==="trainonly"?"KamLife is coaching, so your food and check-ins come with the programme. If you’re open to that, send me this and we talk.":a.med==="none"?"Built from what you just told me. I check it myself before you train.":"Send me this and tell me more about it on WhatsApp. I only build your training once we’ve gone through it.";extra=`${["managed","glp","injury"].includes(a.med)?'<p class="sub">We’ll discuss the health or injury point you mentioned before agreeing to start. Coaching may need guidance from your clinician; this page hasn’t cleared you to change your training or eating.</p>':""}`;break;
 case "FIT_FULL":badge="You're ready";title="This intake is full.";body="I only take a small group each intake so every person actually gets coached, not ignored. Join the priority list and you’re first in line when the next intake opens.";extra=`<div class="card"><h3>While you wait</h3><p><strong>Send a photo of every meal to yourself for a week.</strong> Just look at them on Sunday. Most people see the problem straight away, and you'll start your intake already ahead.</p></div>${channelFollowHtml()}`;break;
 case "STARTER":badge="Your free first step";title="Here’s your free first step.";body=a.train==="onoff"?"Personal coaching works best once training is a habit. Two weeks of this builds it. Free, no payment. Most people come back ready.":"Personal coaching works best once you’re training. Start here: two weeks, free, no payment. Most people come back ready.";extra=`${["managed","injury"].includes(a.med)?'<p class="notice">Before trying this starter, check with your treating professional about the health or injury point you selected. Follow their advice on training and food.</p>':""}<div class="card"><h3>Your 14-day starter</h3><ol class="plan-list"><li><strong>Train 3 times a week.</strong><br>Leave a rest day between. Use a short, comfortable home or gym session with movements you know. The aim is showing up, not exhausting yourself.</li><li><strong>Walk a little more every day.</strong><br>Start from what you do now and build gradually. Comfortable walking counts.</li><li><strong>Use the plate rule.</strong><br>Roughly half vegetables, a quarter protein and a quarter starch. Spinach, eggs and pap all fit. A flexible guide, without calorie counting.</li></ol></div>${channelFollowHtml()}<div class="callout"><small>Your first goal</small><p><strong>Do 6 sessions in 14 days, then come back to this link.</strong> Answer for your current routine. No proof photos or backfilling needed.</p></div><p class="sub">If you have an injury or a health condition, check with your treating professional before using or changing this routine. Stop if exercise causes pain or concerning symptoms. Existing medical or nutrition advice comes first.</p><div class="plan-actions"><a id="savePlan" class="whatsapp" href="https://wa.me/?text=${encodeURIComponent(starterMessage())}" rel="noopener noreferrer">Save this plan to my WhatsApp <span class="arrow" aria-hidden="true">↗</span></a><p class="caption">In WhatsApp, choose your own “Message yourself” chat. This link has no phone number and opens no chat with the coach. You choose where to send the plan.</p><button id="copyPlan" class="secondary" type="button">Copy the plan instead</button><p id="planCopyStatus" class="copy-status" role="status"></p><details class="plan-preview"><summary>View the text to save or copy</summary><pre>${escapeHtml(starterMessage())}</pre></details></div><p class="caption">Completing the starter doesn’t reserve a coaching spot. Health, readiness and availability still apply.</p>${result.door?`<section class="door2" aria-labelledby="door2Title"><h3 id="door2Title">Ready to commit now?</h3><p>If you’ll train on the days we agree and send honest updates, you don’t have to wait. Message me and we’ll talk it through. I reply personally between ${escapeHtml(REPLY_HOURS)}.</p><a id="whatsappLink" class="door2-btn" href="https://api.whatsapp.com/send?phone=${KOKETSO_WHATSAPP}&amp;text=${encodeURIComponent(messageFor(a,result))}" rel="noopener noreferrer">Message the coach on WhatsApp <span aria-hidden="true">↗</span></a>${fallbackHtml()}</section>`:""}`;break;
 case "MEDICAL":badge="Your health first";title="Thank you for telling me.";body="What you’ve shared needs guidance from your doctor or treating professional before this general fitness coaching. This is about finding the right support for you, not judging your commitment.";extra="<p>Once your doctor gives you guidance about training and changing your eating, come back and we can discuss whether this coaching is appropriate for you.</p>";break;
 case "GUARDIAN":badge="A parent or guardian first";title="Let’s involve your parent or guardian.";body="This quick intake is for adults. Coaching for someone under 18 needs a separate conversation with a parent or guardian involved.";extra="<p>Please ask your parent or guardian to help you find suitable support. This page won’t sign you up or ask for payment.</p>";break;
 case "NOT_READY":badge=a.commit==="trainonly"?"A different kind of help":"Whenever you're ready";title="Thanks for being straight with me.";body=a.commit==="trainonly"?"This offer includes food guidance and regular check-ins alongside training. If you only want a workout plan, I don't want you paying for coaching you don't want.":"You don't have to force it today. This coaching works through honest updates and trying realistic changes together. Come back when you feel ready for that.";extra=`<div class="card"><h3>A useful next step</h3><p>Think about one part of your routine you'd like help with. You don't need to have the answer before asking for help.</p></div>${channelFollowHtml()}`;break;
 default:return "";
 }
 let html=`<span class="badge">${badge}</span><h1>${title}</h1><p>${body}</p>${extra}`;
 if(["FIT_OPEN","FIT_FULL"].includes(result.outcome)&&["managed","glp"].includes(a.med))html+=`<p class="med-note"><strong>Keep your doctor in the loop.</strong> I coach your training, food habits, water, sleep and steps. Your doctor stays in charge of your condition and any medication, and I never change either.</p>`;
 if(["FIT_OPEN","FIT_FULL"].includes(result.outcome)){const msg=messageFor(a,result);html+=(a.med==="none"&&a.commit!=="trainonly"?sessionHtml(a):"")+youHtml(a)+`<p class="pv">What you’ll send me</p><div class="bubble-you" id="msgView">${escapeHtml(msg).replace(/\n/g,"<br>")}</div>`+`<a id="whatsappLink" class="whatsapp" href="https://api.whatsapp.com/send?phone=${KOKETSO_WHATSAPP}&amp;text=${encodeURIComponent(msg)}" rel="noopener noreferrer"><span>${result.outcome==="FIT_OPEN"?"Send to the coach on WhatsApp":"Join the priority list on WhatsApp"}<small>${result.outcome==="FIT_OPEN"?"I reply myself, 6am to 8pm":"You’re first in line when it opens"}</small></span>${WA_ICON}</a><p class="caption">It opens in WhatsApp already written. You tap send.</p>${fallbackHtml()}`;}
 return html+'<button class="restart" type="button" id="restart">Start again</button>';
}
const COUNTED_OUTCOMES=["FIT_OPEN","FIT_FULL","NOT_READY"];
let landingCounted=false;
const RESULTS = [{img:"/start/results/r1.webp"},{img:"/start/results/r5.webp"},{img:"/start/results/r4.jpg"},{img:"/start/results/r8.webp"},{img:"/start/results/r3.webp"},{video:"/start/results/r7.mp4",poster:"/start/results/r7.jpg",seq:true},{img:"/start/results/r2.webp"},{img:"/start/results/r9.webp"},{img:"/start/results/r6.webp"}];
const HERO_RESULT="/start/results/hero-clients.webp";
function setupLanding(root){
 const $=s=>root.querySelector(s),quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,save=!!(navigator.connection&&navigator.connection.saveData),seen="IntersectionObserver" in window;
 const hero=$(".hero"),door=$(".door"),grip=$(".grip");
 const setX=x=>{x=Math.max(0,Math.min(100,x));hero.style.setProperty("--x",x.toFixed(2));grip.setAttribute("aria-valuenow",String(Math.round(x)));};
 let auto=0;const stop=()=>{cancelAnimationFrame(auto);hero.classList.remove("wait");};
 if(quiet)setX(100);else{setX(0);hero.classList.add("wait");const go=()=>{let t0=0;const step=t=>{if(!hero.isConnected)return;t0=t0||t;const p=Math.max(0,Math.min(1,(t-t0-700)/2600));setX(100*(p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2));if(p<1)auto=requestAnimationFrame(step);else hero.classList.remove("wait");};auto=requestAnimationFrame(step);};const pics=[...door.querySelectorAll("img")];Promise.race([Promise.all(pics.map(i=>i.decode?i.decode().catch(()=>{}):0)),new Promise(r=>setTimeout(r,2500))]).then(go);}
 const at=e=>{const b=door.getBoundingClientRect();stop();setX((e.clientX-b.left)/b.width*100);};
 let drag=false;door.addEventListener("pointerdown",e=>{drag=true;try{door.setPointerCapture(e.pointerId);}catch{}at(e);});door.addEventListener("pointermove",e=>{if(drag)at(e);});for(const n of ["pointerup","pointercancel"])door.addEventListener(n,()=>{drag=false;});
 grip.onkeydown=e=>{const d={ArrowLeft:-10,ArrowRight:10,Home:-100,End:100}[e.key];if(d){e.preventDefault();stop();setX(Number(grip.getAttribute("aria-valuenow"))+d);}};
 setupPlate($,quiet,seen);setupReps($,root,quiet,seen);
 $("#toShow").onclick=()=>$("#show").scrollIntoView({behavior:quiet?"auto":"smooth"});
 const row=$(".v-results");root.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>row.scrollBy({left:Number(b.dataset.go)*358,behavior:quiet?"auto":"smooth"}));
 const plays=!quiet&&!save,vids=[...root.querySelectorAll("video[data-src]")],sticky=$("#vSticky");
 if(!seen){sticky.hidden=false;root.querySelectorAll(".v-res").forEach(f=>f.classList.add("on"));if(plays)vids.forEach(v=>{v.src=v.dataset.src;v.play().catch(()=>{});});return;}
 const lit=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle("on",e.intersectionRatio>=.75);},{root:row,threshold:[0,.75]});root.querySelectorAll(".v-res").forEach(f=>lit.observe(f));
 if(plays){const vo=new IntersectionObserver(es=>{for(const e of es){const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{});}else if(v.src)v.pause();}},{threshold:.4});vids.forEach(v=>vo.observe(v));}
 if(!quiet){const ph=$(".phone");ph.classList.add("play");const to=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;to.disconnect();[...ph.querySelectorAll(".talk>*")].forEach((l,i)=>setTimeout(()=>l.classList.add("in"),250+i*850));},{threshold:.35});to.observe(ph);}
 const near=new Set([hero]),so=new IntersectionObserver(es=>{for(const e of es)near[e.isIntersecting?"add":"delete"](e.target);sticky.hidden=near.size>0;});[hero,$("#eat"),$("#show"),$(".v-price"),$(".turn")].forEach(x=>so.observe(x));
}
function setupPlate($,quiet,seen){
 const box=$("#plateIn"),plate=$("#plate"),say=$("#plateSay"),dishes=[...document.querySelectorAll("[data-dish]")],ways=[...document.querySelectorAll("[data-way]")];let k=0,t=0,way=0;
 const put=(el,p)=>{el.style.cssText=p?`left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;z-index:${Math.round(p[1])};opacity:1;transform:translate(-50%,-50%)`:`${el.dataset.at||"left:50%;top:50%;width:20%;"}opacity:0;transform:translate(-50%,-70%) scale(.6)`;if(p)el.dataset.at=`left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;`;};
 const show=w=>{way=w;const d=PLATES[k];[...box.children].forEach(el=>put(el,d.i[el.dataset.f][w]));ways.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===w)));say.textContent=w?d.say:"Send it to me 📸";say.className="bub"+(w?" mine":"");if(!quiet){say.style.animation="none";void say.offsetWidth;say.style.animation="";}plate.setAttribute("aria-label",d.n+(w?", after coaching":", as you eat it"));};
 const load=(n,run)=>{clearTimeout(t);k=n;const d=PLATES[k];box.replaceChildren(...Object.entries(d.i).map(([f,p])=>{const i=new Image();i.src=FOOD+f.split("/")[0]+".webp";i.alt="";i.dataset.f=f;i.draggable=false;const a=p[0]||p[1];i.dataset.at=`left:${a[0]}%;top:${a[1]}%;width:${a[2]}%;`;return i;}));dishes.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===n)));show(0);if(run)t=setTimeout(()=>show(1),quiet?0:1250);};
 dishes.forEach((b,i)=>b.onclick=()=>load(i,true));ways.forEach((b,i)=>b.onclick=()=>{clearTimeout(t);show(i);});load(0,!seen);
 if(seen){const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){o.disconnect();t=setTimeout(()=>show(1),quiet?0:1500);}},{threshold:.6});o.observe(plate);}
}
function setupReps($,root,quiet,seen){
 let sx="f",n=0,run=0;const A=$("#shA"),B=$("#shB"),shot=$("#shot"),cue=$("#cue"),go=$("#go3"),tip=$("#tip"),mvs=$("#mvs");
 const pose=b=>shot.classList.toggle("end",b),stop=()=>{run++;pose(false);cue.replaceChildren();shot.classList.remove("live");go.textContent="Start";};
 const draw=()=>{stop();const m=REPS[sx][n],u=`/plan/t/${sx}/${m[0]}`;A.src=u+"_a.webp";B.src=u+"_b.webp";A.alt=`${m[1]}, start of the move`;tip.textContent=m[4];mvs.replaceChildren(...REPS[sx].map((x,i)=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-pressed",String(i===n));b.innerHTML=`${x[1]}<span>${x[2]}</span>`;b.onclick=()=>{n=i;draw();mvs.children[n].focus({preventScroll:true});};return b;}));};
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),say=(a,b)=>{const x=document.createElement("b"),y=document.createElement("span");x.textContent=a;y.textContent=b;cue.replaceChildren(x,y);};
 go.onclick=async()=>{if(shot.classList.contains("live"))return stop();stop();const me=run,m=REPS[sx][n],c=m[3];shot.classList.add("live");go.textContent="Stop";const q=shot.getBoundingClientRect();if(q.top<0||q.bottom>innerHeight)shot.scrollIntoView({behavior:quiet?"auto":"smooth",block:"center"});say("Ready?","Get set.");await wait(1100);
  for(let i=1;i<=3;i++){for(const [p,ms,e] of c===DOWN?[[0,2000,true],[1,800,true],[2,1000,false]]:[[0,1000,true],[1,900,true],[2,2200,false]]){if(me!==run||!shot.isConnected)return;say(String(i),c[p]);pose(e);await wait(ms);}}
  if(me!==run)return;stop();say("👌","That’s how every rep must look. Next week we go HEAVIER.");go.textContent="Again";};
 root.querySelectorAll("[data-who]").forEach(b=>b.onclick=()=>{sx=b.dataset.who;n=0;root.querySelectorAll("[data-who]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));draw();});draw();
}
function count(step,outcome=""){try{if(step==="landing"){if(landingCounted)return;landingCounted=true;}if(navigator.doNotTrack==="1"||navigator.globalPrivacyControl===true)return;const safe=COUNTED_OUTCOMES.includes(outcome)?outcome:outcome?"OTHER":"";navigator.sendBeacon?.("/api/funnel",JSON.stringify({step,outcome:safe,src:SRC}));}catch{}}
let answers={},screen="landing",trail=[],advanceTimer=null,fallbackTimer=null;
const panel=document.getElementById("screen"),back=document.getElementById("back");
function setSex(x){answers.sex=x;if(x==="f"&&answers.focus)answers.focus=answers.focus.filter(z=>z!=="chest");}
function visit(next){trail.push(screen);screen=next;try{history.pushState({kl:trail.length},"");}catch(e){}draw();}
function stepBack(){clearTimeout(advanceTimer);clearTimeout(fallbackTimer);screen=trail.pop()||"landing";draw();}
window.addEventListener("popstate",()=>{if(screen!=="landing")stepBack();});
function draw(){clearTimeout(advanceTimer);clearTimeout(fallbackTimer);document.body.dataset.screen=screen;document.querySelector(".footer").hidden=STEPS.some(q=>q.key===screen);panel.className="screen"+(screen==="landing"?" landing":"");back.hidden=screen==="landing";document.getElementById("progress").hidden=screen==="landing";const qi=STEPS.findIndex(q=>q.key===screen);const countNow=screen==="landing"?0:screen==="outcome"?STEPS.length:qi+.5;document.getElementById("progress").setAttribute("aria-valuenow",String(Math.floor(countNow)));document.getElementById("progressFill").style.width=`${countNow/STEPS.length*100}%`;document.getElementById("stepLabel").textContent=qi<0?"":`${qi+1} of ${STEPS.length}`;
 if(screen==="landing"){panel.innerHTML=`<section class="hero v-hero" style="--x:100"><div class="stage"><div class="door"><img src="${HERO_RESULT}" width="1080" height="1920" fetchpriority="high" decoding="async" alt="Three KamLife clients, before and after coaching" draggable="false"><img class="was" src="/start/results/hero-before.webp" width="1080" height="1920" decoding="async" alt="" draggable="false"><i class="beam" aria-hidden="true"></i><button class="grip" type="button" role="slider" aria-label="Slide between before and after" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="shine" aria-hidden="true"><img src="${HERO_RESULT}" alt=""></div></div><div class="hero-top"><a class="wordmark" href="/" aria-label="KamLife home">Kam<span>Life</span></a></div><div class="hero-foot"><h1><span>Burn the fat.</span> <span>Build the shape.</span> <span>Keep your pap.</span></h1><p>Personal coaching on WhatsApp. I’ve coached hundreds of people, on the food South Africans already eat.</p><div class="hero-go"><p class="go-l">${WA_ICON}<span><b>Start on WhatsApp</b>Who am I coaching?</span></p>${whoBtns()}</div></div></section>`+landingSectionsHtml();for(const id of ["begin2","begin3","begin4"]){const b=document.getElementById(id);if(b)b.onclick=()=>visit("who");}panel.querySelectorAll("[data-sex]").forEach(b=>b.onclick=()=>{setSex(b.dataset.sex);count("q1");visit("goal");});loadBuilder();const lc=panel.querySelector(".lx-channel-btn");if(lc)lc.onclick=()=>count("channel");count("landing");setupLanding(panel);}
 else if(qi>=0){drawStep(STEPS[qi],qi);if(qi<7)count(`q${qi+1}`);else if(qi===8)count("name");}
else if(screen==="outcome"){const result=routeAnswers(answers,spotsOpen);if(result.outcome==="INCOMPLETE"){screen="who";draw();return;}panel.innerHTML=renderOutcome(result,answers);wireYou(result);document.getElementById("restart").onclick=()=>{answers={};trail=[];screen="landing";draw();};const copyPlan=document.getElementById("copyPlan");if(copyPlan){copyPlan.onclick=async()=>{try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(starterMessage());document.getElementById("planCopyStatus").textContent="Copied. Paste it into your own WhatsApp chat.";}catch{document.getElementById("planCopyStatus").textContent="Open the text below. Press and hold to select it, then copy.";panel.querySelector(".plan-preview").open=true;}};}const follow=document.getElementById("followChannel");if(follow)follow.addEventListener("click",()=>count("channel",result.outcome));const link=document.getElementById("whatsappLink");if(link){link.addEventListener("click",e=>{if(!youReady()){e.preventDefault();return;}count("contact",result.outcome);clearTimeout(fallbackTimer);fallbackTimer=setTimeout(()=>{if(screen==="outcome"){const f=document.getElementById("fallback");if(f)f.hidden=false;}},1500);});document.getElementById("copyMessage").onclick=async()=>{try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(messageFor(answers,result));document.getElementById("copyStatus").textContent="Copied. Paste it into your WhatsApp chat.";}catch{document.getElementById("copyStatus").textContent="Press and hold the message below, then copy it.";const box=document.createElement("textarea");box.className="message-copy";box.readOnly=true;box.setAttribute("aria-label","Your message to copy");box.value=messageFor(answers,result);document.getElementById("manualCopy").replaceChildren(box);box.focus();box.select();}};}count("outcome",result.outcome);}
 panel.focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"});}
function loadBuilder(){if(root().KAMLIFE_BUILD||document.getElementById("kb"))return;const t=document.createElement("script");t.id="kb";t.src="/plan/build.js?v=852";document.head.appendChild(t);}
function next(qi){clearTimeout(advanceTimer);advanceTimer=setTimeout(()=>{const early=screen==="med"&&["refer","unsure","minor"].includes(answers.med);visit(early||qi===STEPS.length-1?"outcome":STEPS[qi+1].key);},280);}
function drawStep(q,qi){
 loadBuilder();
 const say=SAYS[q.key]&&SAYS[q.key](answers),pressed=(k,v)=>Array.isArray(answers[k])?answers[k].includes(v):answers[k]===v;
 const row=([k,label])=>`<h2 class="row-l" id="l-${k}">${label}</h2><div class="opts" role="group" aria-labelledby="l-${k}">${Q[k].map(([v,l])=>`<button type="button" class="opt" data-k="${k}" data-v="${v}" aria-pressed="${pressed(k,v)}">${l}</button>`).join("")}</div>`;
 let body="";
 if(q.key==="who")body=whoBtns();
 else if(q.key==="focus"){const z=Q.focus.filter(o=>o[0]!=="chest"||answers.sex==="m"),sx=answers.sex==="m"?"m":"f";body=`<div class="zone-pic"><img id="zonePic" src="${zonePic(answers)}" width="1100" height="1245" alt=""><p id="zoneSay">${zoneSay(answers)}</p></div><div class="opts zones">${z.map(([v,l])=>`<button type="button" class="opt" data-zone="${v}" aria-pressed="${pressed("focus",v)}">${l}</button>`).join("")}<button type="button" class="opt" data-zone="all" aria-pressed="${pressed("focus","all")}">All of it</button></div>`;}
 else if(q.key==="kit")body=`<div class="kit">${Q.kit.map(([v,l,p])=>`<button type="button" data-kit="${v}" aria-pressed="${answers.kit===v}"><img src="${v==="gym"&&answers.sex==="m"?"/plan/t/m/chestpress_b.webp":p}" width="400" height="450" alt=""><span>${l}</span></button>`).join("")}</div>`;
 else if(q.list)body=`<div class="options">${Q[q.list].map(([v,l])=>`<button class="answer${pressed(q.key,v)?" chosen":""}" type="button" data-answer="${v}" aria-pressed="${pressed(q.key,v)}">${escapeHtml(l)}</button>`).join("")}</div>`;
 else if(q.rows)body=(q.key==="deal"?`<p class="deal">You send me your meals, steps and sessions on WhatsApp, the good and the bad. I reply myself and adjust as we go.</p><p class="deal-p"><b>R${PRICE}</b> a month, or ${PRICE90} for 90 days.${LOCK?" Join by 31 December and R250 is locked for life.":""}</p>`:"")+q.rows.map(row).join("");
 const multi=q.key==="focus"||q.max;
 panel.innerHTML=`${say?`<p class="say"><i class="kl" aria-hidden="true">K<b>L</b></i><span>${escapeHtml(say)}</span></p>`:""}<h1>${escapeHtml(q.title)}</h1>${q.sub?`<p class="sub">${escapeHtml(q.sub)}</p>`:""}${body}${multi?`<div class="next-bar"><button type="button" class="next-b" id="nextB">Next</button></div>`:""}`;
 const $$=x=>[...panel.querySelectorAll(x)],press=(b,on)=>{b.setAttribute("aria-pressed",String(on));if(b.classList.contains("answer"))b.classList.toggle("chosen",on);};
 $$("[data-sex]").forEach(b=>b.onclick=()=>{setSex(b.dataset.sex);next(qi);b.classList.add("hit");});
 $$("[data-kit]").forEach(b=>b.onclick=()=>{answers.kit=b.dataset.kit;$$("[data-kit]").forEach(x=>press(x,x===b));next(qi);});
 $$(".opt[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;answers[k]=b.dataset.v;$$(`.opt[data-k="${k}"]`).forEach(x=>press(x,x===b));if(q.rows.every(r=>answers[r[0]]))next(qi);});
 const nb=document.getElementById("nextB");
 const many=(key,sel,attr)=>{const show=()=>{const v=answers[key]||[];$$(sel).forEach(x=>press(x,v.includes(x.dataset[attr])));$$("[data-lit]").forEach(x=>x.classList.toggle("on",v[0]==="all"||v.includes(x.dataset.lit)));const zp=document.getElementById("zonePic");if(zp){const u=zonePic(answers);if(zp.getAttribute("src")!==u)zp.src=u;document.getElementById("zoneSay").textContent=zoneSay(answers);}nb.disabled=!v.length;};
  $$(sel).forEach(b=>b.onclick=()=>{const x=b.dataset[attr];let v=(answers[key]||[]).filter(y=>!["all","unsure"].includes(y));if((answers[key]||[]).includes(x))v=v.filter(y=>y!==x);else if(["all","unsure"].includes(x))v=[x];else v=[...v,x].slice(-2);answers[key]=v;show();});show();nb.onclick=()=>next(qi);};
 if(q.key==="focus"){many("focus","[data-zone]","zone");}
 else if(q.max)many(q.key,"[data-answer]","answer");
 else $$("[data-answer]").forEach(b=>b.onclick=()=>{answers[q.key]=b.dataset.answer;$$("[data-answer]").forEach(x=>press(x,x===b));next(qi);});
}
function youReady(){const er=document.getElementById("ayErr");if(!er)return true;const n=document.getElementById("ayName"),miss=!firstName(answers.name||"")?"Add your first name so I know who’s talking.":!answers.age?"Tap your age and you’re done.":"";er.hidden=!miss;er.textContent=miss;if(miss){(!firstName(answers.name||"")?n:document.querySelector("[data-age]")).focus();document.getElementById("ay").scrollIntoView({block:"center"});}return !miss;}
function wireYou(result){const f=document.getElementById("ay");if(!f)return;
 const sync=()=>{answers.name=document.getElementById("ayName").value.trim();answers.place=document.getElementById("ayPlace").value.trim();const m=messageFor(answers,result);document.getElementById("msgView").innerHTML=escapeHtml(m).replace(/\n/g,"<br>");document.getElementById("whatsappLink").href=`https://api.whatsapp.com/send?phone=${KOKETSO_WHATSAPP}&text=${encodeURIComponent(m)}`;if(firstName(answers.name)&&answers.age)document.getElementById("ayErr").hidden=true;};
 f.onsubmit=e=>{e.preventDefault();document.activeElement.blur();};f.querySelectorAll("input").forEach(i=>i.oninput=sync);
 f.querySelectorAll("[data-age]").forEach(b=>b.onclick=()=>{answers.age=b.dataset.age;f.querySelectorAll("[data-age]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));sync();});
 const v=panel.querySelector(".sess-film video");if(v){v.muted=true;v.onerror=()=>v.remove();if(matchMedia("(prefers-reduced-motion: reduce)").matches)v.remove();else v.play().catch(()=>{});}
}
back.onclick=()=>{if(history.state&&history.state.kl){history.back();}else stepBack();};
draw();
