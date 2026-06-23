/* Texas Premier Roofing — shared site JS (multi-page v2)
   header scroll, mobile nav, reveal-on-scroll, color swatches, 3D hotspots,
   instant estimate, before/after slider, inspection modal, AI assistant,
   Google reviews carousel, YouTube click-to-load facade. */
window.DATA={phone:"8888589010",phoneFmt:"(888) 858-9010",greviews:"https://www.google.com/search?q=Texas+Premier+Roofing+Dallas+reviews"};
(function(){
var D=window.DATA;
function $(s,r){return (r||document).querySelector(s)}
function $all(s,r){return [].slice.call((r||document).querySelectorAll(s))}

/* header + mobile nav */
var hdr=$('.hdr');if(hdr)addEventListener('scroll',function(){hdr.classList.toggle('sc',scrollY>8)},{passive:true});
var b=$('#burger'),m=$('#mnav');if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open')});$all('a',m).forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open')})})}

/* reveal on scroll */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});$all('.reveal').forEach(function(el){io.observe(el)});$all('.eyebrow').forEach(function(el){io.observe(el)})}else{$all('.reveal').forEach(function(el){el.classList.add('in')})}

/* shingle color swatches */
$all('.sw').forEach(function(s){s.addEventListener('click',function(){$all('.sw').forEach(function(x){x.setAttribute('aria-pressed','false')});s.setAttribute('aria-pressed','true');var c=$('#swcap');if(c)c.textContent=s.getAttribute('data-c')})});

/* 3D roof hotspots */
$all('.hot').forEach(function(h){h.addEventListener('click',function(e){e.stopPropagation();var t=$('#hottip');if(!t)return;t.textContent=h.getAttribute('data-tip');var st=$('.roofstage').getBoundingClientRect(),hb=h.getBoundingClientRect();t.style.display='block';t.style.left=Math.min(hb.left-st.left+30,st.width-220)+'px';t.style.top=(hb.top-st.top)+'px'})});
document.addEventListener('click',function(){var t=$('#hottip');if(t)t.style.display='none'});

/* instant estimate */
var eb=$('#estBtn');if(eb)eb.addEventListener('click',function(){var s=+($('#estSize').value||0),mt=+($('#estMat').value||0);if(!s||!mt){$('#estOut').innerHTML='<span class="muted">Pick a roof size and material to see your range.</span>';return}var lo=Math.round(s*mt/100)*100,hi=Math.round(lo*1.32/100)*100;$('#estOut').innerHTML='<b>$'+lo.toLocaleString()+' to $'+hi.toLocaleString()+'</b><span class="muted">Ballpark range. Your free on-site inspection confirms the exact, no-obligation quote.</span><button class="btn btn-cta btn-block" style="margin-top:14px" data-open>Book my free inspection</button>';wire()});

/* before/after slider */
var ba=$('#ba'),baR=$('#baR');if(ba&&baR){function up(){ba.style.setProperty('--split',baR.value+'%')}baR.addEventListener('input',up);up()}

/* year */
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();

/* ---- Google reviews carousel ---- */
$all('.gcarousel').forEach(function(car){
  var track=$('.gtrack',car),cards=$all('.gcard',track),dotsWrap=$('.gdots',car);
  if(!track||!cards.length)return;
  var idx=0;
  function perView(){return window.innerWidth>=980?3:window.innerWidth>=680?2:1}
  function pages(){return Math.max(1,Math.ceil(cards.length/perView()))}
  function renderDots(){if(!dotsWrap)return;dotsWrap.innerHTML='';for(var i=0;i<pages();i++){(function(i){var d=document.createElement('button');d.className='gdot';d.setAttribute('aria-label','Reviews page '+(i+1));if(i===idx)d.setAttribute('aria-current','true');d.addEventListener('click',function(){idx=i;apply()});dotsWrap.appendChild(d)})(i)}}
  function apply(){var pg=pages();if(idx>=pg)idx=pg-1;if(idx<0)idx=0;var card=cards[0];var step=card.getBoundingClientRect().width+18;track.style.transform='translateX(-'+(idx*step*perView())+'px)';if(dotsWrap){$all('.gdot',dotsWrap).forEach(function(d,i){if(i===idx)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})}}
  var prev=$('.gprev',car),next=$('.gnext',car);
  if(prev)prev.addEventListener('click',function(){idx--;if(idx<0)idx=pages()-1;apply()});
  if(next)next.addEventListener('click',function(){idx++;if(idx>=pages())idx=0;apply()});
  $all('.gmore',car).forEach(function(mr){mr.addEventListener('click',function(e){e.preventDefault();window.open(D.greviews,'_blank','noopener')})});
  renderDots();apply();
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){renderDots();apply()},150)},{passive:true});
});

/* ---- YouTube click-to-load facade ---- */
$all('.vfacade[data-yt]').forEach(function(f){
  f.addEventListener('click',function(){
    var id=f.getAttribute('data-yt');
    var ifr=document.createElement('iframe');
    ifr.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
    ifr.title=f.getAttribute('data-title')||'Texas Premier Roofing video';
    ifr.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    ifr.setAttribute('allowfullscreen','');
    f.innerHTML='';f.appendChild(ifr);f.style.cursor='default';
  });
  f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f.click()}});
});

/* ---- inspection modal ---- */
var scrim=$('#scrim'),body=$('#panelB'),fill=$('#pfill'),state={},step=0;
var STEPS=[{k:'issue',q:"What's going on with your roof?",opts:['Storm / hail damage','Active leak','Missing or damaged shingles','Old roof, need replacement','Just want an inspection']},{k:'address',q:'What address should we inspect?',input:1,ph:'Street address, City, TX'},{k:'urgency',q:'How urgent is it?',opts:['Emergency, active leak now','This week','Next few weeks','Just planning ahead']},{k:'insurance',q:'Is this an insurance / storm claim?',opts:['Yes, filing or considering a claim','No, paying out of pocket','Not sure, need guidance']},{k:'photo',q:'Add a roof photo? (optional)',photo:1},{k:'contact',q:'Where should we send your inspection details?',contact:1}];
function openM(seed){if(!scrim)return;scrim.classList.add('open');document.body.style.overflow='hidden';state=seed?Object.assign({},seed):{};step=0;rndr()}
function close(){if(!scrim)return;scrim.classList.remove('open');document.body.style.overflow=''}
function rndr(){var s=STEPS[step];fill.style.transform='scaleX('+(step/STEPS.length+0.08).toFixed(3)+')';var h='<div style="font-family:var(--fd);font-weight:600;font-size:1.3rem;margin-bottom:4px">'+s.q+'</div><div class="muted" style="font-size:.84rem;margin-bottom:16px">Step '+(step+1)+' of '+STEPS.length+'</div>';if(s.opts)s.opts.forEach(function(o){h+='<button class="opt" data-val="'+o+'">'+o+'</button>'});else if(s.input)h+='<div class="field"><input id="fin" placeholder="'+s.ph+'" value="'+(state[s.k]||'')+'"></div><button class="btn btn-cta btn-block" id="fnext">Continue</button>';else if(s.photo)h+='<div class="field"><input id="fphoto" type="file" accept="image/*"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="fskip">Skip</button><button class="btn btn-cta" style="flex:1" id="fnext">Continue</button></div>';else if(s.contact)h+='<div class="field"><label>Name</label><input id="c_name" placeholder="Your name"></div><div class="field"><label>Phone</label><input id="c_phone" type="tel" placeholder="(___) ___-____"></div><div class="field"><label>Preferred contact</label><select id="c_pref"><option>Text me (fastest)</option><option>Call me</option><option>Email me</option></select></div><button class="btn btn-cta btn-block" id="fdone">Book my free inspection</button><p class="muted" style="font-size:.78rem;margin-top:10px">Miss our call? We text you right back.</p>';body.innerHTML=h;$all('.opt',body).forEach(function(x){x.addEventListener('click',function(){state[s.k]=x.getAttribute('data-val');nx()})});var fn=$('#fnext',body);if(fn)fn.addEventListener('click',function(){var i=$('#fin',body);if(i){if(!i.value.trim()){i.focus();return}state[s.k]=i.value}var p=$('#fphoto',body);if(p&&p.files[0])state.photo=p.files[0].name;nx()});var sk=$('#fskip',body);if(sk)sk.addEventListener('click',nx);var fd=$('#fdone',body);if(fd)fd.addEventListener('click',function(){var n=$('#c_name',body),p=$('#c_phone',body);if(!n.value.trim()||!p.value.trim()){(n.value?p:n).focus();return}state.name=n.value;state.phone=p.value;state.pref=$('#c_pref',body).value;fin()})}
function nx(){step++;if(step<STEPS.length)rndr();else fin()}
function fin(){fill.style.transform='scaleX(1)';body.innerHTML='<div class="success"><div class="ck"><svg class="ico" style="width:30px;height:30px" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg></div><div style="font-family:var(--fd);font-weight:600;font-size:1.4rem;margin-bottom:6px">You\'re booked in, '+(state.name?state.name.split(' ')[0]:'thanks')+'!</div><p class="muted">A Texas Premier specialist will confirm your free inspection'+(state.address?' at '+state.address:'')+'. '+(state.urgency&&state.urgency.indexOf('Emergency')>-1?'We\'ve flagged this as urgent.':'')+'</p><a class="btn btn-primary btn-block" style="margin-top:14px" href="tel:'+D.phone+'">Or call now: '+D.phoneFmt+'</a><p class="muted" style="font-size:.74rem;margin-top:9px">Demo flow, submissions are simulated.</p></div>'}
function wire(){$all('[data-open]').forEach(function(x){if(x._w)return;x._w=1;x.addEventListener('click',function(){var seed={};if(x.getAttribute('data-issue'))seed.issue=x.getAttribute('data-issue');openM(seed)})})}
wire();var px=$('#panelX');if(px)px.addEventListener('click',close);if(scrim)scrim.addEventListener('click',function(e){if(e.target===scrim)close()});

/* ---- AI assistant ---- */
var ap=$('#aiScrim'),alog=$('#aiLog'),abody=$('#aiBody'),as={},ai=0;
var AI=[{ai:"I'm the Texas Premier AI assistant. If you have storm damage I can triage it and book a free inspection fast. Is there any active leaking inside right now?",opts:['Yes, actively leaking','No active leak'],k:'leak'},{ai:"Got it. Any visible hail or wind damage outside (dented gutters, shingles in the yard)?",opts:['Yes','No','Not sure'],k:'damage'},{ai:"Any interior damage, like ceiling stains?",opts:['Yes','No'],k:'interior'},{ai:"Do you need an emergency tarp or temporary repair?",opts:['Yes, urgent','No, just an inspection'],k:'tarp'},{ai:"What's the property address?",input:1,ph:'Street, City, TX',k:'address'},{ai:"Add a quick photo of the damage? (optional)",photo:1,k:'photo'},{ai:"Last step: your name and phone to confirm your free inspection.",contact:1}];
function aOpen(){if(!ap)return;ap.classList.add('open');document.body.style.overflow='hidden';as={};ai=0;alog.innerHTML='';abody.innerHTML='';aStep()}
function aClose(){if(!ap)return;ap.classList.remove('open');document.body.style.overflow=''}
function bub(t,w){var d=document.createElement('div');d.className='bub '+w;d.textContent=t;alog.appendChild(d);alog.scrollTop=alog.scrollHeight}
function aStep(){var s=AI[ai];bub(s.ai,'ai');var h='';if(s.opts)s.opts.forEach(function(o){h+='<button class="opt" data-v="'+o+'">'+o+'</button>'});else if(s.input)h='<div class="field"><input id="ain" placeholder="'+s.ph+'"></div><button class="btn btn-cta btn-block" id="anext">Send</button>';else if(s.photo)h='<div class="field"><input id="aph" type="file" accept="image/*"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="askip">Skip</button><button class="btn btn-cta" style="flex:1" id="anext">Send</button></div>';else if(s.contact)h='<div class="field"><input id="an" placeholder="Your name"></div><div class="field"><input id="ap2" type="tel" placeholder="Phone"></div><button class="btn btn-cta btn-block" id="adone">Book free inspection</button>';abody.innerHTML=h;$all('.opt',abody).forEach(function(x){x.addEventListener('click',function(){bub(x.getAttribute('data-v'),'me');if(s.k)as[s.k]=x.getAttribute('data-v');aNx()})});var an=$('#anext',abody);if(an)an.addEventListener('click',function(){var i=$('#ain',abody);if(i){if(!i.value.trim())return;bub(i.value,'me');as[s.k]=i.value}var p=$('#aph',abody);if(p&&p.files[0]){as.photo=p.files[0].name;bub('Photo added','me')}aNx()});var sk=$('#askip',abody);if(sk)sk.addEventListener('click',function(){bub('Skip','me');aNx()});var ad=$('#adone',abody);if(ad)ad.addEventListener('click',function(){var n=$('#an',abody),p=$('#ap2',abody);if(!n.value.trim()||!p.value.trim())return;as.name=n.value;bub(n.value+' · '+p.value,'me');aFin()})}
function aNx(){ai++;if(ai<AI.length)setTimeout(aStep,260);else aFin()}
function aFin(){abody.innerHTML='';var urgent=(as.leak&&as.leak.indexOf('Yes')>-1)||(as.tarp&&as.tarp.indexOf('Yes')>-1);bub("You're all set"+(as.name?', '+as.name.split(' ')[0]:'')+"! I've booked your free inspection"+(urgent?" and flagged it URGENT for our on-call crew, expect a fast call about emergency tarping":"")+". We'll text you to confirm, and if we miss you, we text right back.",'ai');var d=document.createElement('div');d.style.marginTop='6px';d.innerHTML='<a class="btn btn-primary btn-block" href="tel:'+D.phone+'">Call Texas Premier now</a><p class="muted" style="font-size:.74rem;margin-top:8px">Demo assistant, responses are scripted.</p>';abody.appendChild(d)}
var af=$('#aiFab');if(af)af.addEventListener('click',aOpen);var ax=$('#aiX');if(ax)ax.addEventListener('click',aClose);if(ap)ap.addEventListener('click',function(e){if(e.target===ap)aClose()});[$('#aiFab2'),$('#aiFab3'),$('#triageBtn')].forEach(function(x){if(x)x.addEventListener('click',aOpen)});
})();
