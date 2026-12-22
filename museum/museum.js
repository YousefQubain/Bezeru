/* Bezeru museum design.
   Everything is built from the article cards and pages that already exist, so publishing works as before:
   add a card to index.html and articles.html and it gets an object automatically.
   To choose the object yourself, add a line to OBJECTS (file name of the article: object, label). */
(function(){
"use strict";
var OBJECTS={
"hijri-calendar-watch-arab-watchmaking":["moon","Moon disc, blued ground and gilt moons"],
"luxury-watch-digital-passports-authenticity":["back","Case back, engraved steel"],
"who-actually-makes-your-swiss-watch":["move","Movement, striped steel and gilt wheels"],
"watches-beyond-the-wrist-2026":["pocket","Pocket case, gilt, with chain"],
"luxury-watch-recognition-design-status":["dial","Dial, cream, without hands"],
"integrated-bracelet-watches-design-history":["links","Bracelet, brushed and polished links"],
"has-luxury-watchmaking-become-too-expensive":["ruby","Jewel, synthetic ruby in gilt setting"],
"forgotten-swiss-watch-brands-rediscovered":["screw","Screw, blued steel"],
"when-did-watches-become-investments":["balance","Balance wheel, gilt metal and blued spring"],
"quartz-crisis-mechanical-watch-revival":["hands","Hands, polished steel and red lacquer"],
"gender-neutral-watches-watchmaking":["rings","Two bezels, polished steel"],
"1990s-watches-watchmaking-history":["wheel","Ratchet wheel, sunburst steel"],
"japan-was-never-watchmakings-alternative":["spring","Balance spring, blued steel"],
"cartier-crash-history-2026-skeleton-edition":["glass","Crystal, domed"],
"ming-37-06-royal-selangor-malaysia":["pewter","Dial, hammered pewter"],
"after-the-hype-geneva-watch-days-2026":["brass","Two wheels, brass"],
"made-for-the-middle-east-arabic-dials":["arabic","Dial, green lacquer, Eastern Arabic numerals"],
"return-of-the-double-signed-watch":["black","Dial, black, signed"],
"hardstone-gemstone-watch-dials":["stone","Dial, malachite"],
"smaller-watches-proportion-luxury":["case","Case, polished and brushed steel"],
"independents-that-are-quietly-replacing-hype":["brass","Two wheels, brass"],
"timeless-stories-in-timepieces-ap-vacheron-middle-east":["star","Dial, enamel with star pattern"],
"ap-vacheron-middle-east-soul":["star","Dial, enamel with star pattern"],
"time-reimagined-watchmaking-innovations-2025-26":["escape","Escape wheel, silicon"],
"year-of-the-fire-horse-2026":["strap","Strap, chestnut leather"],
"cosc-new-standard-signals-a-new-era-for-swiss-watchmaking":["balance","Balance wheel, gilt metal and blued spring"],
"before-watches-and-wonders-2026-opens-the-mood-of-the-watch-world-already-feels-different":["screw","Screw, blued steel"],
"the-gulf-is-no-longer-just-a-market-for-luxury-watches-its-becoming-a-filter":["sand","Dial, rippled sand"],
"best-luxury-watch-marketing-campaigns":["dial","Dial, cream, without hands"]};
var ALL={};Object.keys(OBJECTS).forEach(function(k){ALL[OBJECTS[k][0]]=OBJECTS[k]});
var POOL=Object.keys(ALL).filter(function(k){return ["back","arabic","glass"].indexOf(k)<0});

var doc=document,root=doc.documentElement,page=doc.body.getAttribute("data-page")||"",main=doc.querySelector("main");
if(!main)return;
var still=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=matchMedia("(max-width:860px)");
var AR=new URLSearchParams(location.search).get("lang")==="ar"||(!/[?&]lang=/.test(location.search)&&(function(){try{return localStorage.getItem("bezeru-locale")==="ar"}catch(e){return false}})());
var T=AR?{play:"تشغيل",pause:"إيقاف",read:"اقرأ",head:"لكل قصة قطعة.",all:"شاهد المجموعة كاملة",prev:"السابق",next:"التالي"}:{play:"Play",pause:"Pause",read:"Read",head:"Every story has an object.",all:"Walk the whole collection",prev:"Previous",next:"Next"};
function $(s,p){return(p||doc).querySelector(s)}function $$(s,p){return Array.prototype.slice.call((p||doc).querySelectorAll(s))}
function el(tag,cls,html){var e=doc.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function slug(h){return String(h||"").split(/[?#]/)[0].replace(/\/(index\.html)?$/,"").split("/").pop().replace(/\.html$/,"")}
function objectFor(h){var s=slug(h);if(OBJECTS[s])return OBJECTS[s];var n=0;for(var i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))>>>0;return ALL[POOL[n%POOL.length]]}
function image(o,lazy){var i=new Image(1100,1000);i.alt=o[1];i.decoding="async";if(lazy)i.loading="lazy";i.src="/museum/objects/"+o[0]+".webp";return i}
function anchor(cls){var a=el("i","mz-an "+(cls||""));a.setAttribute("aria-hidden","true");return a}
function wall(c){doc.body.style.backgroundColor=c}

/* ---------- home ---------- */
function home(){
  var svg=$("#bzClock"),city=null,shown=null;
  if(svg){ // take over the hands so the clock can show another city; without this file the old clock still runs
    svg.id="mzClock";var hand={};["Hour","Min","Sec"].forEach(function(n){var h=$("#bz"+n);if(h){h.id="mz"+n;hand[n]=h}});
    var turn=function(h,deg){h.setAttribute("transform","rotate("+deg.toFixed(2)+" 100 100)")};
    [["Hour",52,0],["Min",68,0],["Sec",72,16]].forEach(function(a){var h=hand[a[0]];h.setAttribute("x1",100);h.setAttribute("x2",100);h.setAttribute("y1",100+a[2]);h.setAttribute("y2",100-a[1])});
    var fmt={};
    var draw=function(){
      if(scrollY<innerHeight*1.3&&!doc.hidden){
        var d=new Date(),h=d.getHours(),m=d.getMinutes(),s=d.getSeconds()+(still?0:d.getMilliseconds()/1000);
        if(city){var f=fmt[city]||(fmt[city]=new Intl.DateTimeFormat("en-GB",{timeZone:city,hour:"2-digit",minute:"2-digit",hourCycle:"h23"})),p=f.format(d).split(":");h=+p[0];m=+p[1]}
        var want=(h%12)*3600+m*60+s;if(shown===null)shown=want;var df=((want-shown+64800)%43200+43200)%43200-21600;
        shown=(shown+(Math.abs(df)<2||still?df:df*.07)+43200)%43200;
        turn(hand.Hour,shown/120);turn(hand.Min,(shown%3600)/10);turn(hand.Sec,s*6)}
      if(still)setTimeout(draw,1000);else requestAnimationFrame(draw)};
    draw();
    var bar=$(".bz-topbar-cities");
    if(bar){bar.classList.add("mz-live");var set=function(sp){var z=$(".bz-city-time",sp).getAttribute("data-tz");city=city===z?null:z;$$(":scope>span",bar).forEach(function(x){x.setAttribute("aria-pressed",city!==null&&x===sp)});scrollTo({top:0,behavior:still?"auto":"smooth"})};
      $$(":scope>span",bar).forEach(function(sp){if(!$(".bz-city-time",sp))return;sp.tabIndex=0;sp.setAttribute("role","button");sp.setAttribute("aria-pressed","false");sp.addEventListener("click",function(){set(sp)});sp.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();set(sp)}})})}}

  var cards=$$(".latest-grid .article-card"),latest=$(".home-latest");if(!cards.length||!latest)return;
  // now showing: the eight newest cards
  var Q=cards.slice(0,8).map(function(c){return{href:c.getAttribute("href"),t:$(".article-card-title",c).textContent,d:($(".article-card-desc",c)||{}).textContent||"",m:(($(".article-card-meta",c)||{}).textContent||"").split("·").pop().trim(),o:objectFor(c.getAttribute("href"))}});
  var POS=[[66,34,44],[36,62,44],[68,36,46],[34,36,42],[70,34,42],[50,44,46],[50,44,56],[38,38,44]],WALL=["#f7f2eb","#ffffff","#f3f3f1"];
  var st=el("section");st.id="mzStage";st.setAttribute("aria-roledescription","slideshow");st.setAttribute("aria-label",AR?"المعروض الآن":"Now showing");
  var ob=el("div","ob"),tx=el("div","tx"),ct=el("div","ct"),im=Q.map(function(q,i){var x=image(q.o,i>1);ob.appendChild(x);return x}),an=anchor();ob.appendChild(an);
  var B=function(c,t,l){var b=el("button",c);b.type="button";b.textContent=t;if(l)b.setAttribute("aria-label",l);ct.appendChild(b);return b};
  var pv=B("ar","←",T.prev),nx=B("ar","→",T.next),pp=B("","",null),pips=el("div","pips");
  Q.forEach(function(q,i){var b=el("button","","<i></i>");b.type="button";b.setAttribute("aria-label",q.t);b.addEventListener("click",function(){show(i)});pips.appendChild(b)});ct.appendChild(pips);
  st.appendChild(ob);st.appendChild(tx);st.appendChild(ct);latest.parentNode.insertBefore(st,latest);
  var k=0,time=0,play=!still;
  var see=function(){var r=st.getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>innerHeight*.4},tint=function(){wall(see()?WALL[k%3]:"#ffffff")};
  function show(n){k=(n+Q.length)%Q.length;time=0;var q=Q[k],p=POS[k],w=p[2];
    im.forEach(function(x,i){if(i===k||i===(k+1)%Q.length)x.loading="eager";x.classList.toggle("on",i===k);x.setAttribute("aria-hidden",i!==k)});tint();
    an.style.left=(p[0]-w/2)+"%";an.style.width=w+"%";an.style.top="calc("+p[1]+"% - "+(phone.matches?w/2:w*.3)+"vw)";
    tx.classList.remove("in");void tx.offsetWidth;tx.classList.add("in");tx.textContent="";
    var a=el("span","mz-meta");a.textContent=q.o[1];var h=el("h2");h.textContent=q.t;var d=el("p");d.textContent=q.d;var l=el("a","mz-link");l.href=window.BEZERU_I18N?window.BEZERU_I18N.localizeHref(q.href):q.href;l.textContent=T.read+(q.m?(AR?"، "+q.m.replace(/min( read)?/,"دقيقة"):", "+q.m):"");
    [a,h,d,l].forEach(function(x){tx.appendChild(x)});Array.prototype.forEach.call(pips.children,function(b,i){b.setAttribute("aria-current",i===k)})}
  function label(){pp.textContent=play?T.pause:T.play}label();
  pv.onclick=function(){show(k-1)};nx.onclick=function(){show(k+1)};pp.onclick=function(){play=!play;label()};
  var dir=function(){return root.dir==="rtl"?-1:1};
  st.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(k-dir());if(e.key==="ArrowRight")show(k+dir())});
  var x0=null;st.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});st.addEventListener("touchend",function(e){var v=e.changedTouches[0].clientX-x0;if(Math.abs(v)>50)show(k+(v<0?1:-1)*dir())});
  addEventListener("scroll",tint,{passive:true});setInterval(function(){if(play&&!doc.hidden&&see()&&!st.matches(":focus-within")){time+=250;if(time>=6500)show(k+1)}},250);show(0);

  // the list
  var head=el("div","mz-head"),h2=el("h2"),more=el("a","mz-link");h2.textContent=T.head;more.href="/articles.html";more.textContent=T.all;head.appendChild(h2);head.appendChild(more);
  var box=$(".container",latest);box.insertBefore(head,box.firstChild);
  cards.forEach(function(c,i){var r=el("i","mz-ring"+(i?"":" mz-an"));r.setAttribute("aria-hidden","true");c.insertBefore(r,c.firstChild)});
  var grid=$(".latest-grid"),pick=function(e){var c=e.target.closest(".article-card");if(!c)return;$$(".mz-ring",grid).forEach(function(r){r.classList.remove("mz-an")});$(".mz-ring",c).classList.add("mz-an")};
  grid.addEventListener("mouseover",pick);grid.addEventListener("focusin",pick)}

/* ---------- the collection ---------- */
function collection(){$$(".archive-grid .article-card").forEach(function(c){var o=objectFor(c.getAttribute("href")),b=el("div","mz-ob","<i></i>");b.appendChild(image(o,true));c.insertBefore(b,c.firstChild)})}

/* ---------- a story ---------- */
var MAKERS=[["Nivarox-FAR","Balance springs, escapements and mainsprings",62.8,33.5,9],["Sellita","Complete movements that brands build on",47,46,30],["KIF Parechoc","Shock protection for the balance",63.5,32.5,5],["Générale Ressorts","Springs and energy modules",39.3,35.4,15]];
function story(){
  var shell=$(".article-shell"),title=$(".article-title",shell||doc);if(!shell||!title||title.id==="article-title")return;
  doc.body.classList.add("mz-story");
  var id=slug(location.pathname),o=objectFor(id),open=el("div","mz-open"),txt=el("div"),fig=el("figure","mz-show"),cap=el("figcaption");
  fig.appendChild(anchor());fig.appendChild(image(o));cap.textContent=o[1];fig.appendChild(cap);
  shell.insertBefore(open,shell.firstChild);[$(".article-meta",shell),title,$(".article-excerpt",shell)].forEach(function(x){if(x)txt.appendChild(x)});open.appendChild(txt);open.appendChild(fig);
  var body=$(".article-content",shell)||$(".article-body",shell);if(!body)return;body.classList.add("article-content");
  var H=$$(":scope>h2",body);H.forEach(function(h){h.appendChild(anchor())});
  if(id==="who-actually-makes-your-swiss-watch"&&H[1])makers(H[1],body);
  if(id==="smaller-watches-proportion-luxury"&&H[0])sizes(H[0],body)}
function press(box,b){$$("button",box).forEach(function(x){x.setAttribute("aria-pressed",x===b)})}
function makers(before,body){var m=el("section","mz-mod"),g=el("div","mz-parts"),im=el("div","im"),a=anchor(),r=el("div","","<h3>Who made this part?</h3>");a.setAttribute("data-over","1");im.appendChild(image(ALL.move,true));im.appendChild(a);g.appendChild(im);g.appendChild(r);m.appendChild(g);
  MAKERS.forEach(function(p,i){var b=el("button","","<b></b><span></span>");b.type="button";b.firstChild.textContent=p[0];b.lastChild.textContent=p[1];var go=function(){a.style.left=p[2]+"%";a.style.top=p[3]+"%";a.style.width=p[4]+"%";press(r,b)};b.onclick=go;r.appendChild(b);if(!i)go()});body.insertBefore(m,before)}
function sizes(before,body){var m=el("section","mz-mod mz-sizes"),bx=el("div","bx"),a=anchor(),n=el("b"),row=el("div","mz-row");bx.appendChild(a);bx.appendChild(n);m.appendChild(el("h3","","Choose a size and watch the dot"));m.appendChild(bx);m.appendChild(row);body.insertBefore(m,before);
  [34,36,40,44].forEach(function(z){var b=el("button");b.type="button";b.textContent=z+" mm";b.onclick=function(){a.style.width=Math.min(bx.clientHeight,bx.clientWidth)*z/46+"px";n.textContent=z+" mm";press(row,b)};row.appendChild(b);if(z===36)b.onclick()})}

/* ---------- concierge ---------- */
function concierge(){var s=$("#bzConciergeSection"),q=$("#bzQuestionArea");if(!s||!q)return;var hero=$("main>section"),a=anchor(),b=anchor();
  a.style.cssText="width:min(17vw,250px);inset-inline-end:5vw;top:30%";if(phone.matches)a.style.cssText="width:74px;inset-inline-end:20px;top:28px";hero.insertBefore(a,hero.firstChild);s.insertBefore(b,s.firstChild);
  var set=function(){var n=(parseInt((q.textContent.match(/Step\s+(\d+)/)||[0,1])[1],10)||1)-1,w=8+n*1.1,x=[84,88,82,90,86,83,89,85,91,84,88,82,86][n%13],y=[30,55,72,40,64,25,50,76,34,60,45,70,50][n%13];
    if(phone.matches)b.style.cssText="width:"+(30+n*3)+"px;inset-inline-end:20px;top:70px";else b.style.cssText="width:"+w+"vw;left:"+x+"%;top:"+y+"%;transform:translate(-50%,-50%)"};
  set();new MutationObserver(set).observe(q,{childList:true})}

/* ---------- the dot ---------- */
if(page==="home")home();else if(page==="articles")collection();else if(page==="static-article")story();else if(page==="ai-watch-concierge")concierge();
if(!$(".mz-an")||page==="articles"){var h1=$("h1",main);if(h1&&h1.textContent.trim()){var ia=anchor("mz-inline");ia.setAttribute("data-over","1");h1.appendChild(ia)}}

var D=el("div");D.id="mzDot";D.setAttribute("aria-hidden","true");doc.body.appendChild(D);
var x=innerWidth/2,y=innerHeight/2,s=0,ly=scrollY,busy=false,ease=still?1:.11;
function put(){D.style.transform="translate("+x+"px,"+y+"px) scale("+s/1000+")"}
function goal(){var best=null,L=$$(".mz-an",main);for(var i=0;i<L.length;i++){var r=L[i].getBoundingClientRect();if(!r.width)continue;if(!best||r.top<innerHeight*.62)best=L[i];if(r.top>innerHeight*.62)break}return best}
function to(e){var r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,s:r.width}}
function tick(){if(!busy){var e=goal();y-=scrollY-ly;ly=scrollY;if(e){var g=to(e);x+=(g.x-x)*ease;y+=(g.y-y)*ease;s+=(g.s-s)*ease;D.classList.toggle("over",e.hasAttribute("data-over"))}else s+=(0-s)*ease;put()}requestAnimationFrame(tick)}
function cover(){return Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))*2.08}
function run(a,b,ms,done){var t0=performance.now();(function f(t){var u=Math.min(1,Math.max(0,(t-t0)/ms)),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;s=a.s+(b.s-a.s)*e;x=a.x+(b.x-a.x)*e;y=a.y+(b.y-a.y)*e;put();if(u<1)requestAnimationFrame(f);else done()})(t0)}

function settle(){ly=scrollY;busy=false;D.classList.remove("top")}
if(root.classList.contains("mz-arrive")&&!still){busy=true;D.classList.add("top");s=cover();put();requestAnimationFrame(function(){root.classList.remove("mz-arrive");setTimeout(function(){var e=goal(),b=e?to(e):{x:x,y:y,s:0};run({x:x,y:y,s:s},b,620,settle)},80)})}
else{root.classList.remove("mz-arrive");var e0=goal();if(e0){var g0=to(e0);x=g0.x;y=g0.y;s=still?g0.s:0}}
requestAnimationFrame(tick);

// opening another page: the dot fills the screen, and the next page starts from there
doc.addEventListener("click",function(e){
  if(still||busy||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target&&a.target!=="_self"||a.hasAttribute("download"))return;
  var u;try{u=new URL(a.href,location.href)}catch(_){return}
  if(u.origin!==location.origin||u.pathname===location.pathname||!/(\.html|\/|\/[^.\/]+)$/.test(u.pathname))return;
  e.preventDefault();busy=true;D.classList.add("top");try{sessionStorage.setItem("mzDot",Date.now())}catch(_){}
  run({x:x,y:y,s:s},{x:x,y:y,s:cover()},400,function(){location.href=u.href})});
addEventListener("pageshow",function(e){if(e.persisted){root.classList.remove("mz-arrive");try{sessionStorage.removeItem("mzDot")}catch(_){}s=0;settle()}});
})();
