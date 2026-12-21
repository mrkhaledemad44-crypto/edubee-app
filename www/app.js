var $app=document.getElementById('app');
var DEF={ar:6,en:6,num:10,stars:0,right:0,wrong:0,child:'',viewed:{},item:{},days:{},stickers:[],games:{}};
var S=JSON.parse(localStorage.getItem('edubee1')||'null')||JSON.parse(JSON.stringify(DEF));
for(var k0 in DEF)if(S[k0]===undefined)S[k0]=DEF[k0];
function save(){localStorage.setItem('edubee1',JSON.stringify(S))}
function today(){return new Date().toISOString().slice(0,10)}
S.days[today()]=1;save();
var H=[];function fn(f){H.push(f);return 'H['+(H.length-1)+']()'}
var cur=null;function pad(n){return n<10?'0'+n:''+n}
function play(name,cb){try{if(cur)cur.pause()}catch(e){}var a=new Audio('sounds/'+name+'.mp3');cur=a;if(cb)a.onended=cb;var pr=null;try{pr=a.play()}catch(e){}if(pr&&pr.catch)pr.catch(function(){if(cb)cb()});return a}
function playSW(s,w){play(s,function(){setTimeout(function(){play(s,function(){setTimeout(function(){play(w)},100)})},100)})}
function playA(f,cb){try{if(cur)cur.pause()}catch(e){}var a=new Audio('animal/'+f+'.mp3');cur=a;if(cb)a.onended=cb;var pr=null;try{pr=a.play()}catch(e){}if(pr&&pr.catch)pr.catch(function(){if(cb)cb()})}
function hasS(n){return !!(DATA.have&&DATA.have.indexOf(n)>=0)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
// shuffled bag: every item once before repeats, never same twice in a row
var BAGS={},LAST={};
function bag(key,items){var b=BAGS[key];var sig=items.length;
 if(!b||b.sig!==sig||!b.q.length){var q=shuffle(items);if(LAST[key]!==undefined&&q.length>1&&q[0]===LAST[key]){var t=q[0];q[0]=q[q.length-1];q[q.length-1]=t}b={sig:sig,q:q};BAGS[key]=b}
 var x=b.q.shift();LAST[key]=x;return x}
var chime=null;function beep(){try{var C=window.AudioContext||window.webkitAudioContext;chime=chime||new C();[784,988,1319].forEach(function(f,i){var o=chime.createOscillator(),g=chime.createGain();o.frequency.value=f;o.type='triangle';o.connect(g);g.connect(chime.destination);var t=chime.currentTime+i*.12;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.start(t);o.stop(t+.26)})}catch(e){}}
// ===== PRAISE TEXTS: edit here only =====
// named version gets the child's name from the parent screen; plain version is used when it is empty
var PR_NAMED=['برافو يا ','شاطر يا ','ممتاز يا ','عاش يا ','إيه الجمال ده يا ','أنت شطور يا ','صح كده يا ','كمل كده يا '];
var PR_PLAIN=['برافو!','شاطر!','ممتاز!','عاش يا بطل!','إيه الجمال ده!','أنت شطور!','صح كده!','كمل كده يا بطل!'];
function praiseText(i){var n=(S.child||'').trim();if(!n)return PR_PLAIN[i];return PR_NAMED[i]+n+'!'}
var lastP=0;
function confetti(){var cs=['#ff4081','#ffd600','#00e676','#40c4ff','#b388ff','#ff9100'];for(var i=0;i<45;i++){var d=document.createElement('div');d.className='conf';d.style.left=Math.random()*100+'vw';d.style.background=cs[i%6];d.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(d);(function(x){setTimeout(function(){x.remove()},2600)})(d)}}
function praise(delay){var n;do{n=1+Math.floor(Math.random()*8)}while(n===lastP);lastP=n;
 var old=document.querySelector('.pop');if(old)old.remove();var d=document.createElement('div');d.className='pop';d.innerHTML='<div class="prow">'+ico('star',34,'#ffb300')+ico('star',34,'#ffb300')+'</div><div class="ptxt">'+praiseText(n-1)+'</div>';document.body.appendChild(d);setTimeout(function(){d.remove()},1700);
 confetti();beep();setTimeout(function(){play('pr_0'+n)},delay===undefined?350:delay)}
var lastG=0;function gentle(){var n;do{n=1+Math.floor(Math.random()*3)}while(n===lastG);lastG=n;play('rt_0'+n)}
function mark(key,ok){var it=S.item[key]||(S.item[key]={r:0,w:0});if(ok){it.r++;S.right++}else{it.w++;S.wrong++}save()}
function view(key){S.viewed[key]=(S.viewed[key]||0)+1;save()}
function screen(title,html,back,dir){
 $app.innerHTML='<div class="top"><button onclick="'+(back?fn(back):fn(home))+'">'+(back?ico('back',22,'#e91e63')+' رجوع':ico('home',26,'#e91e63'))+'</button><span>'+title+'</span><span class="stars">'+ico('star',20,'#ffe082')+' '+S.stars+'</span></div><div class="body" id="body" style="direction:'+(dir||'rtl')+'">'+html+'</div>'}
function tile(c,ico,label,f,cls){return '<div class="tile '+(cls||'')+'" style="background:'+c+'" onclick="'+fn(f)+'"><span>'+ico+'</span>'+label+'</div>'}
function home(){var gd;
 screen('EduBee','<div class="grid">'+
 tile('linear-gradient(135deg,#ff5fa2,#ff9a3c)',ico('sun',58,'#fff'),'حرف النهاردة',letterOfDay,'wide')+
 tile('#ff5252','أ','الحروف العربي',function(){list('ar')})+
 tile('#2196f3','A','English ABC',function(){list('en')})+
 tile('#00c853','١٢٣','الأرقام بالعربي',function(){nums('ar')})+
 tile('#00b8d4','123','Numbers',function(){nums('en')})+
 tile('linear-gradient(135deg,#ff7043,#ffa726)','<img src="pics/an_lion.png" style="width:70px;height:70px;object-fit:contain">','الحيوانات',function(){wordList('animals')},'wide')+
 tile('linear-gradient(135deg,#7e57c2,#42a5f5)',ico('basket',58,'#fff'),'كلماتي',wordsHub)+
 tile('#00897b',ico('palette',58,'#fff'),'تلوين',function(){coloring(0)})+
 tile('#aa00ff',ico('game',58,'#fff'),'ألعاب',games)+
 tile('#ff9100',ico('chat',58,'#fff'),'محادثات',convs)+
 tile('#ec407a',ico('medal',58,'#fff'),'ستيكراتي',stickers)+
 '<div class="tile" style="background:#78909c" ontouchstart="'+fn(function(){gd=setTimeout(grown,1000)})+'" ontouchend="'+fn(function(){clearTimeout(gd)})+'" onmousedown="'+fn(function(){gd=setTimeout(grown,1000)})+'" onmouseup="'+fn(function(){clearTimeout(gd)})+'">'+ico('family',52,'#fff')+'للكبار<br><small>(اضغط ثانية)</small></div>'+
 '<div class="badge">'+ico('medal',20,'#6a4bd6')+' Mr. Khaled Emad</div>'+'</div>',null)}
var COLS=['#ff5252','#ff9100','#ffc400','#00c853','#00b8d4','#2196f3','#aa00ff','#ec407a'];
function list(k){var h='<div class="cells">';DATA[k].forEach(function(x,i){h+='<div class="cell" style="background:'+COLS[i%8]+'" onclick="'+fn(function(){letter(k,i)})+'">'+x.ch+'</div>'});
 screen(k=='ar'?'الحروف العربي':'English ABC',h+'</div>',home,k=='en'?'ltr':'rtl')}
function letterOfDay(){var d=Math.floor(Date.now()/864e5);var k=d%2?'en':'ar';var L=DATA[k];letter(k,d%L.length,home)}
function letter(k,i,back){var x=DATA[k][i];var h='';back=back||function(){list(k)};view(k+i);
 h+='<div class="card">';
 h+=(k=='ar')?'<div class="big">'+x.ch+'</div><div class="word">'+x.name+'</div>':'<div class="big">'+x.ch+x.ch.toLowerCase()+'</div><div class="word">'+x.ch+' · '+x.name+'</div>';
 h+='<div class="emo" onclick="'+fn(function(){tapPic(k,i)})+'">'+(x.img?'<img src="'+x.img+'" style="width:150px;height:150px;object-fit:contain">':x.emo)+'</div><div class="word">'+x.word+'</div>';
 h+='<div class="row"><button class="btn" onclick="'+fn(function(){play(k=='ar'?x.l:x.n)})+'">'+ico('speaker',24,'#fff')+' الحرف</button>';
 if(k=='en')h+='<button class="btn p" onclick="'+fn(function(){playSW(x.s,x.w)})+'">'+ico('speaker',24,'#fff')+' Sound</button>';
 h+='<button class="btn b" onclick="'+fn(function(){play(x.w)})+'">'+ico('speaker',24,'#fff')+' الكلمة</button></div>';
 if(x.an)h+='<div class="war">'+ico('hand',22,'#5b7086')+' دوس على الحيوان يطلع صوته</div>';
 h+='</div>';
 h+='<div class="row"><button class="btn o" onclick="'+fn(function(){trace(k,i,back)})+'">'+ico('pencil',24,'#fff')+' اكتب</button></div>';
 h+='<div class="row">';
 if(i>0)h+='<button class="btn b rnd" onclick="'+fn(function(){letter(k,i-1,back)})+'">'+(k=='en'?ico('back',26,'#fff'):ico('fwd',26,'#fff'))+'</button>';
 if(i<DATA[k].length-1)h+='<button class="btn b rnd" onclick="'+fn(function(){letter(k,i+1,back)})+'">'+(k=='en'?ico('fwd',26,'#fff'):ico('back',26,'#fff'))+'</button>';
 h+='</div>';
 screen(x.ch,h,back,k=='en'?'ltr':'rtl');play(k=='ar'?x.l:x.n)}
function tapPic(k,i){var x=DATA[k][i];var e=document.querySelector('.emo');e.style.transform='scale(1.35)';setTimeout(function(){e.style.transform=''},250);if(x.an)playA(x.an);else play(x.w)}
function trace(k,i,back){var x=DATA[k][i];traceText(x.ch,k=='en'?x.ch+x.ch.toLowerCase():x.ch,function(){letter(k,i,back)})}
function traceText(ch,txt,back){
 screen('اكتب '+ch,'<div class="big" style="font-size:110px;line-height:1.2;'+(/[A-Za-z0-9]/.test(ch)?'direction:ltr':'')+'">'+txt+'</div><div class="word" style="font-size:26px">اكتبه هنا '+ico('hand',24,'#37474f')+'</div><canvas id="cv" width="340" height="260"></canvas><div class="row"><button class="btn r" onclick="'+fn(drawGuide)+'">'+ico('eraser',24,'#fff')+' امسح</button><button class="btn" onclick="'+fn(function(){praise()})+'">'+ico('check',24,'#fff')+' خلصت</button></div>',back);
 var c=document.getElementById('cv'),g=c.getContext('2d');window._c=c;window._g=g;window._lt=txt;drawGuide();
 var dr=false;function pos(e){var r=c.getBoundingClientRect();var t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*c.width/r.width,(t.clientY-r.top)*c.height/r.height]}
 function st(e){e.preventDefault();dr=true;var p=pos(e);g.beginPath();g.moveTo(p[0],p[1])}
 function mv(e){if(!dr)return;e.preventDefault();var p=pos(e);g.strokeStyle='#ff4081';g.lineWidth=14;g.lineCap='round';g.lineJoin='round';g.lineTo(p[0],p[1]);g.stroke()}
 function en(){dr=false}
 c.addEventListener('touchstart',st);c.addEventListener('touchmove',mv);c.addEventListener('touchend',en);c.addEventListener('mousedown',st);c.addEventListener('mousemove',mv);c.addEventListener('mouseup',en)}
function drawGuide(){var g=window._g,c=window._c;g.clearRect(0,0,c.width,c.height)}
// ---------- numbers (separate Arabic / English sections)
var EM=['🍎','🐥','⭐','🎈','🐟','🚗','🌸','🍪','🐢','🍓'];
function countPic(i){var L=DATA.countImgs||[];if(!L.length)return EM[i%EM.length];
 return '<img src="'+L[i%L.length]+'" style="width:46px;height:46px;object-fit:contain;vertical-align:middle">'}
function countPicTag(i){var L=DATA.countImgs||[];if(!L.length)return EM[i%EM.length];
 return '<img src="'+L[i%L.length]+'" style="width:64px;height:64px;object-fit:contain;vertical-align:middle">'}
function nums(L){var h='<div class="cells">';for(var i=1;i<=10;i++)h+='<div class="cell" style="background:'+COLS[i%8]+'" onclick="'+fn((function(n){return function(){numPage(n,L)}})(i))+'">'+(L=='ar'?DATA.digAr[i-1]:i)+'</div>';
 h+='</div><div class="row"><button class="btn o" onclick="'+fn(function(){run('gn'+(L=='en'?'_en':''),function(){gCount(L)})})+'">'+ico('target',24,'#fff')+' '+(L=='ar'?'اختبرني':'Test me')+'</button></div>';
 screen(L=='ar'?'الأرقام بالعربي':'Numbers',h,home,L=='en'?'ltr':'rtl')}
function numPage(n,L){var e=countPic(n-1);var ar=L=='ar';var pre=ar?'num_ar_':'num_en_';view('n'+L+n);
 var h='<div class="big" style="'+(ar?'':'direction:ltr')+'">'+(ar?DATA.digAr[n-1]:n)+'</div>'+
 '<div class="word" style="font-size:56px;color:#1565c0;'+(ar?'':'direction:ltr')+'">'+(ar?DATA.numAr[n-1]:DATA.numEn[n-1])+'</div>'+
 '<div class="row"><button class="btn" onclick="'+fn(function(){play(pre+pad(n))})+'">'+ico('speaker',24,'#fff')+' '+(ar?'اسمع':'Listen')+'</button><button class="btn p" onclick="'+fn(function(){autoCount(n,L)})+'">'+ico('eye',24,'#fff')+' '+(ar?'عدّ معايا':'Count with me')+'</button></div>'+
 '<div class="word" style="font-size:26px">'+(ar?ico('hand',24,'#37474f')+' دوس على اللي بيلمع وعدّ':ico('hand',24,'#37474f')+' Tap the shining one')+'</div><div id="cn"></div>'+
 '<div class="row"><button class="btn o" onclick="'+fn(function(){numPage(n,L)})+'">'+ico('refresh',24,'#fff')+' '+(ar?'من الأول':'Again')+'</button><button class="btn" onclick="'+fn(function(){traceText(ar?DATA.digAr[n-1]:''+n,ar?DATA.digAr[n-1]:''+n,function(){numPage(n,L)})})+'">'+ico('pencil',24,'#fff')+' '+(ar?'اكتب':'Write')+'</button></div><div class="row">'+
 (n>1?'<button class="btn" onclick="'+fn(function(){numPage(n-1,L)})+'">'+(ar?ico('fwd',24,'#fff'):ico('back',24,'#fff'))+'</button>':'')+(n<10?'<button class="btn" onclick="'+fn(function(){numPage(n+1,L)})+'">'+(ar?ico('back',24,'#fff'):ico('fwd',24,'#fff'))+'</button>':'')+'</div>';
 screen(ar?DATA.digAr[n-1]:n,h,function(){nums(L)},ar?'rtl':'ltr');
 var box=document.getElementById('cn'),els=[],cnt=0;
 for(var i=0;i<n;i++){var s=document.createElement('span');s.className='cnt';s.innerHTML=e;box.appendChild(s);els.push(s)}
 function light(){els.forEach(function(x,j){x.classList.toggle('next',j===cnt)})}
 window._guided={els:els,get:function(){return cnt},set:function(v){cnt=v},light:light};
 light();
 els.forEach(function(s,i){s.onclick=function(){
  if(i!==cnt){s.style.transform='rotate(-10deg)';setTimeout(function(){s.style.transform=''},200);return}
  cnt++;s.classList.remove('next');s.classList.add('done');var b=document.createElement('i');b.textContent=ar?DATA.digAr[cnt-1]:cnt;s.appendChild(b);
  var last=cnt===n;light();play(pre+pad(cnt),function(){if(last)finishCount(n,L)})}});
 setTimeout(function(){play(pre+pad(n))},300)}
function finishCount(n,L){mark('c'+L+n,true);praise()}
function autoCount(n,L){var pre=L=='ar'?'num_ar_':'num_en_';var g=window._guided;var els=g.els;els.forEach(function(x){x.classList.remove('done');x.classList.remove('next');var i=x.querySelector('i');if(i)i.remove()});
 var k=0;(function step(){if(k>=n)return;var x=els[k];x.classList.add('done');var b=document.createElement('i');b.textContent=L=='ar'?DATA.digAr[k]:k+1;x.appendChild(b);k++;play(pre+pad(k),function(){setTimeout(step,250)})})()}
// ---------- games
function lim(k){return DATA[k].slice(0,Math.max(3,Math.min(S[k],DATA[k].length)))}
function chars(s){var o=[],i=0;while(i<s.length){var c=s.charCodeAt(i);if(c>=0xD800&&c<=0xDBFF&&i+1<s.length){o.push(s.substr(i,2));i+=2}else{o.push(s.charAt(i));i++}}return o}
var ANIM=chars('🦁🦆🦊🐪🐴🐑🐻🦒🐟🦅🐸🦌🐘🐱🐶🐝🐦🐐🐰🦓'),FOOD=chars('🍎🌽🔴🍋🍌🍓🍊🥚💧');
function games(){screen('ألعاب','<div class="grid">'+
 tile('#ff5252',ico('speaker',44,'#fff'),'اسمع واختار (عربي)',function(){run('gl_ar',function(){gListen('ar')})})+
 tile('#2196f3',ico('speaker',44,'#fff'),'Listen & pick',function(){run('gl_en',function(){gListen('en')})})+
 tile('#ff9100',ico('eye',44,'#fff'),'الصورة والحرف (عربي)',function(){run('gp_ar',function(){gPic('ar')})})+
 tile('#00b8d4',ico('eye',44,'#fff'),'Picture & letter',function(){run('gp_en',function(){gPic('en')})})+
 tile('#aa00ff','Aa','كبير وصغير',function(){run('gc',gCase)})+
 tile('#00c853',ico('target',44,'#fff'),'عدّ واختار',function(){run('gn',function(){gCount('ar')})})+
 tile('#3f51b5',ico('target',44,'#fff'),'Count & pick',function(){run('gn_en',function(){gCount('en')})})+
 tile('#ec407a',ico('eye',44,'#fff'),'مين الغريب؟',function(){run('go',gOdd)})+
 tile('#ffab00',ico('shuffle',44,'#fff'),'وصّل الحرف بالصورة',function(){run('gm_ar',function(){gMatch('ar')})})+
 tile('#5c6bc0',ico('shuffle',44,'#fff'),'Match letter & picture',function(){run('gm_en',function(){gMatch('en')})})+
 '</div><p>الحروف في الألعاب لحد: عربي '+S.ar+' · English '+S.en+' · أرقام '+S.num+'</p>',home)}
var RUN=null;
function run(id,f){RUN={id:id,f:f,n:0,ok:0,dir:(/_en$/.test(id)||id=='gc')?'ltr':'rtl'};next()}
function next(){if(RUN.n>=5){return finish()}RUN.n++;RUN.f()}
function finish(){var st=(DATA.stickerImgs&&DATA.stickerImgs.length)?DATA.stickerImgs:['🦄','🚀','🐬','🌈','🦋','🎈','🍭','🐼','🦖','🏆'];var s=st[S.stickers.length%st.length];S.stickers.push({s:s,g:RUN.id,d:today()});S.games[RUN.id]=(S.games[RUN.id]||0)+1;save();
 confetti();beep();setTimeout(function(){praise()},400);
 screen('خلصت!','<div class="big" style="font-size:120px">'+(String(s).indexOf('pics/')==0?'<img src="'+s+'" style="width:150px;height:150px;object-fit:contain">':s)+'</div><div class="word">خلصت المجموعة!<br>خدت ستيكر جديد</div><div class="stars" style="font-size:44px">'+ico('star',38,'#ffd54f')+ico('star',38,'#ffd54f')+ico('star',38,'#ffd54f')+ico('star',38,'#ffd54f')+ico('star',38,'#ffd54f')+'</div><div class="row"><button class="btn" onclick="'+fn(function(){var r=RUN;run(r.id,r.f)})+'">'+ico('refresh',24,'#fff')+' كمان مرة</button><button class="btn b" onclick="'+fn(games)+'">'+ico('game',24,'#fff')+' ألعاب تانية</button></div>',home)}
function round(title,prompt,opts,correct,key,speak,onCorrect){
 var h='<div class="word" style="font-size:44px">'+prompt+'</div><div class="opts">';opts.forEach(function(o,i){h+='<div class="opt" data-i="'+i+'">'+o+'</div>'});h+='</div>';
 if(speak)h+='<div class="row"><button class="btn" onclick="'+fn(function(){pa=speak()||null})+'">'+ico('speaker',24,'#fff')+' اسمع تاني</button></div>';
 screen(title+' '+RUN.n+'/5',h,games,RUN.dir);var done=false,pa=null;
 function afterPrompt(f){if(pa&&pa.addEventListener&&!pa.ended&&pa.paused===false){var g=false;var go=function(){if(g)return;g=true;f()};pa.addEventListener('ended',go);setTimeout(go,2600)}else f()}
 Array.prototype.forEach.call(document.querySelectorAll('.opt'),function(el){el.onclick=function(){if(done)return;
  if(+el.dataset.i===correct){done=true;el.classList.add('ok');S.stars++;mark(key,true);RUN.ok++;save();
   afterPrompt(function(){
    if(onCorrect){var oa=onCorrect(),pr=false,doP=function(){if(pr)return;pr=true;praise(0)};
     if(oa&&oa.addEventListener){oa.addEventListener('ended',doP);setTimeout(doP,2400)}else setTimeout(doP,700);
     setTimeout(next,4000)}
    else{praise();setTimeout(next,2300)}})}
  else{el.classList.add('no');mark(key,false);afterPrompt(gentle)}}});
 if(speak)setTimeout(function(){pa=speak()||null},300)}
function distract(L,x,n){return shuffle(L.filter(function(y){return y!==x})).slice(0,n)}
function gListen(k){var L=lim(k);var x=bag('gl'+k,L);var o=shuffle(distract(L,x,2).concat([x]));var sp=function(){play(k=='ar'?x.l:x.n)};
 round('اسمع واختار',ico('speaker',28,'#37474f')+' اسمع الحرف واختار',o.map(function(y){return y.ch}),o.indexOf(x),k+L.indexOf(x),sp)}
function gPic(k){var L=lim(k);var x=bag('gp'+k,L);var o=shuffle(distract(L,x,2).concat([x]));
 round('الصورة والحرف',x.emo+'<br><small style="font-size:26px">'+x.word+'</small><br>أنهي حرف؟',o.map(function(y){return y.ch}),o.indexOf(x),k+L.indexOf(x),function(){play(x.w)})}
function gCase(){var L=lim('en');var x=bag('gc',L);var o=shuffle(distract(L,x,2).concat([x]));
 round('كبير وصغير','<span style="font-size:90px;direction:ltr;color:#ff4081">'+x.ch+'</span><br>أنهي واحد هو الصغير بتاعه؟',o.map(function(y){return '<span style="direction:ltr">'+y.ch.toLowerCase()+'</span>'}),o.indexOf(x),'en'+L.indexOf(x),function(){play(x.n)})}
function gCount(L){L=L||'ar';var ar=L=='ar';var pre=ar?'num_ar_':'num_en_';
 var m=Math.max(2,Math.min(S.num,10));var ns=[];for(var i=1;i<=m;i++)ns.push(i);var n=bag('gn'+L+m,ns);var e=countPicTag(Math.floor(Math.random()*Math.max(1,(DATA.countImgs||[]).length)));
 var o=[n];while(o.length<3){var v=1+Math.floor(Math.random()*m);if(o.indexOf(v)<0)o.push(v)}o=shuffle(o);var s='';for(var i=0;i<n;i++)s+=e;
 var lab=function(v){return ar?DATA.digAr[v-1]+'<small>'+v+'</small>':'<span style="direction:ltr">'+v+'</span><small style="direction:ltr">'+DATA.numEn[v-1]+'</small>'};
 round(ar?'عدّ واختار':'Count & pick','<span style="font-size:50px">'+s+'</span><br>'+(ar?'كام واحد؟':'How many?'),o.map(lab),o.indexOf(n),'n'+L+n,function(){play(pre+pad(n))})}
function gOdd(){
 var A=DATA.words.animals.items,F=DATA.words.fruits.items.concat(DATA.words.veg.items);
 var oddA=Math.random()<.5,oddPool=oddA?A:F,samePool=oddA?F:A;
 var odd=oddPool[Math.floor(Math.random()*oddPool.length)];
 var seen={};seen[odd.en]=1;var same=[],guard=0;
 while(same.length<3&&guard++<200){var c=samePool[Math.floor(Math.random()*samePool.length)];if(seen[c.en])continue;seen[c.en]=1;same.push(c)}
 if(same.length<3)return gCount('ar');
 var o=shuffle(same.concat([odd]));
 round('مين الغريب؟','واحد منهم مختلف عن التلاتة',o.map(function(p){return p.img?'<img src="'+p.img+'" style="width:78px;height:78px;object-fit:contain">':p.pic}),o.indexOf(odd),'odd'+odd.en,function(){if(hasS(odd.au))return play(odd.au)})
}
function gMatch(k){var L=lim(k);var items=[];var seen={};while(items.length<3){var x=bag('gm'+k,L);if(seen[x.ch])continue;seen[x.ch]=1;items.push(x)}
 var letters=shuffle(items),pics=shuffle(items);var sel=null,done=0;
 var h='<div class="word" style="font-size:30px">وصّل الحرف بالصورة</div><div class="grid"><div id="lc"></div><div id="pc"></div></div>';
 screen('وصّل '+RUN.n+'/5',h,games,RUN.dir);var lc=document.getElementById('lc'),pc=document.getElementById('pc');
 function mk(box,txt,x,kind){var d=document.createElement('div');d.className='opt';d.style.marginBottom='12px';d.innerHTML=txt;box.appendChild(d);d.onclick=function(){
  if(d.classList.contains('lock'))return;
  if(kind=='l'){if(sel)sel.el.classList.remove('sel');d.classList.add('sel');sel={x:x,el:d};play(k=='ar'?x.l:x.n)}
  else{if(!sel){play(x.w);return}
   if(sel.x===x){sel.el.classList.remove('sel');sel.el.classList.add('lock');d.classList.add('lock');mark(k+'m'+x.ch,true);S.stars++;sel=null;done++;play(x.w);
    if(done==3){RUN.ok++;save();setTimeout(function(){praise();setTimeout(next,2300)},900)}}
   else{d.classList.add('no');setTimeout(function(){d.classList.remove('no')},400);mark(k+'m'+sel.x.ch,false);gentle()}}}}
 letters.forEach(function(x){mk(lc,x.ch,x,'l')});pics.forEach(function(x){mk(pc,x.emo,x,'p')})}
// ---------- word sections: animals, fruits, vegetables, things, daily actions
var SEC=['animals','fruits','veg','obj','verbs','colors'];
var SECIMG={animals:'pics/an_lion.png',fruits:'pics/fv_apple.png',veg:'pics/fv_carrot.png',obj:'pics/obj_ball.png',verbs:'pics/act_washface.png'};
function secIco(k,size){if(k=='colors')return ico('palette',size,'#fff');var p=SECIMG[k];return p?'<img src="'+p+'" style="width:'+size+'px;height:'+size+'px;object-fit:contain">':''}
function wordsHub(){var h='<div class="grid">';SEC.forEach(function(k){var s=DATA.words[k];h+=tile(s.color,secIco(k,54),s.title+' ('+s.items.length+')',function(){wordList(k)},'wide')});
 screen('كلماتي',h+'</div>',home)}
function swatch(x,size){return '<span style="display:inline-block;width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+x.hex+';border:4px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.25);vertical-align:middle"></span>'}
function picOf(x,big){if(x.img)return '<img src="'+x.img+'" style="width:'+big+'px;height:'+big+'px;border-radius:'+(big>70?24:16)+'px;object-fit:cover;box-shadow:0 3px 8px rgba(0,0,0,.18)">';return x.hex?swatch(x,big):'<span class="p" style="font-size:'+(x.pic.length<=2?(big>70?'62px':'40px'):'40px')+'">'+x.pic+'</span>'}
function wordList(k){var s=DATA.words[k];var h='<div class="wgrid">';
 s.items.forEach(function(x,i){h+='<div class="wcard" onclick="'+fn(function(){wordPage(k,i)})+'">'+picOf(x,96)+'<span class="t">'+x.en+'</span></div>'});
 h+='</div>';
 if(k=='colors')h+='<div class="row"><button class="btn p" onclick="'+fn(function(){coloring(0)})+'">'+ico('palette',24,'#fff')+' العب تلوين</button></div>';
 screen(s.title,h,wordsHub,'ltr')}
function wordPage(k,i){var s=DATA.words[k],x=s.items[i];view('w'+k+i);
 var h='<div class="wpic" style="font-size:'+(x.pic&&x.pic.length<=2?'130px':'84px')+'" onclick="'+fn(function(){wordTap(k,i)})+'">'+(x.img?'<img src="'+x.img+'" style="width:190px;height:190px;border-radius:28px;object-fit:cover;box-shadow:0 6px 14px rgba(0,0,0,.22)">':(x.hex?swatch(x,130):x.pic))+'</div>'+
 '<div class="wbig">'+x.en+'</div><div class="row">';
 if(hasS(x.au))h+='<button class="btn" onclick="'+fn(function(){play(x.au)})+'">'+ico('speaker',24,'#fff')+' '+(k=='animals'?'الاسم':'الكلمة')+'</button>';
 if(x.snd)h+='<button class="btn p" onclick="'+fn(function(){playA(x.snd)})+'">'+ico('speaker',24,'#fff')+' '+(k=='animals'?'صوت الحيوان':'الصوت')+'</button>';
 h+='</div>';
 if(k=='animals')h+='<div class="word" style="font-size:24px">'+ico('hand',24,'#37474f')+' دوس على الصورة تسمع صوته</div>';
 h+='<div class="row">';
 if(i>0)h+='<button class="btn b" onclick="'+fn(function(){wordPage(k,i-1)})+'">'+ico('back',24,'#fff')+'</button>';
 if(i<s.items.length-1)h+='<button class="btn b" onclick="'+fn(function(){wordPage(k,i+1)})+'">'+ico('fwd',24,'#fff')+'</button>';
 h+='</div>';
 screen(x.en,h,function(){wordList(k)},'ltr');
 if(hasS(x.au))setTimeout(function(){play(x.au)},250);else if(x.snd)setTimeout(function(){playA(x.snd)},250)}
function wordTap(k,i){var x=DATA.words[k].items[i];var e=document.querySelector('.wpic');
 if(e){e.style.transform='scale(1.2)';setTimeout(function(){e.style.transform=''},250)}
 if(x.snd)playA(x.snd);else if(hasS(x.au))play(x.au)}
// ---------- colouring book (canvas + flood fill)
var COLKEYS=['house','fish','butterfly','flower','car','rocket','cat','elephant','train','castle','icecream','dino','boat','teddy','sun','bird'];
var CUR=0,DIDX=0,CVIMG=null,CVBASE=null;
function hexRgb(h){h=String(h).replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function floodFill(ctx,W,H,x,y,rgb){
 if(x<0||y<0||x>=W||y>=H)return;
 var id=ctx.getImageData(0,0,W,H),d=id.data;
 var k0=(y*W+x)*4;
 if(d[k0]<120&&d[k0+1]<120&&d[k0+2]<120)return;
 var s0=d[k0],s1=d[k0+1],s2=d[k0+2],tol=70;
 var seen=new Uint8Array(W*H),cap=W*H*2,stack=new Int32Array(cap),sp=0;
 stack[sp++]=y*W+x;
 while(sp>0){
  var idx=stack[--sp];
  if(seen[idx])continue;seen[idx]=1;
  var k=idx*4;
  if(d[k]<120&&d[k+1]<120&&d[k+2]<120)continue;
  if(Math.abs(d[k]-s0)>tol||Math.abs(d[k+1]-s1)>tol||Math.abs(d[k+2]-s2)>tol)continue;
  d[k]=rgb[0];d[k+1]=rgb[1];d[k+2]=rgb[2];d[k+3]=255;
  var px=idx%W,py=(idx-px)/W;
  if(px>0&&sp<cap-4)stack[sp++]=idx-1;
  if(px<W-1&&sp<cap-4)stack[sp++]=idx+1;
  if(py>0&&sp<cap-4)stack[sp++]=idx-W;
  if(py<H-1&&sp<cap-4)stack[sp++]=idx+W;
 }
 ctx.putImageData(id,0,0);
}
function coloring(i){
 DIDX=(i===undefined)?DIDX:i;var key=COLKEYS[DIDX];var cols=DATA.words.colors.items;
 var h='<div class="cbox"><canvas id="ccv" width="512" height="512"></canvas></div>';
 h+='<div class="pal">'+cols.map(function(c,k){return '<span class="sw'+(k==CUR?' on':'')+'" data-k="'+k+'" style="background:'+c.hex+'"></span>'}).join('')+'</div>';
 h+='<div class="word" id="cname" style="font-size:26px">'+cols[CUR].en+'</div>';
 h+='<div class="row"><button class="btn r" id="clr">'+ico('eraser',24,'#fff')+' امسح</button><button class="btn" id="ok">'+ico('check',24,'#fff')+' خلصت</button><button class="btn b" id="nx">'+ico('shuffle',24,'#fff')+' رسمة تانية</button></div>';
 screen('تلوين',h,home);
 var cv=document.getElementById('ccv'),ctx=cv.getContext('2d',{willReadFrequently:true});
 var img=new Image();
 img.onload=function(){CVBASE=img;ctx.fillStyle='#fff';ctx.fillRect(0,0,512,512);ctx.drawImage(img,0,0,512,512)};
 img.src=(window.COLIMG&&COLIMG[key])?COLIMG[key]:('pics/col_'+key+'.png');
 CVIMG=img;
 var lastFill=0,lastX=-1,lastY=-1;
 function doFill(cx,cy){
  var r=cv.getBoundingClientRect();
  var x=Math.round((cx-r.left)*512/r.width),y=Math.round((cy-r.top)*512/r.height);
  var now=Date.now();
  if(now-lastFill<350&&Math.abs(x-lastX)<6&&Math.abs(y-lastY)<6)return;
  lastFill=now;lastX=x;lastY=y;
  floodFill(ctx,512,512,x,y,hexRgb(cols[CUR].hex));
  beep();
 }
 cv.onclick=function(e){doFill(e.clientX,e.clientY)};
 cv.addEventListener('touchend',function(e){
  var t=(e.changedTouches&&e.changedTouches[0])||null;
  if(!t)return;
  doFill(t.clientX,t.clientY);
  e.preventDefault();
 },{passive:false});
 Array.prototype.forEach.call(document.querySelectorAll('.sw'),function(el){el.onclick=function(){
  CUR=+el.dataset.k;Array.prototype.forEach.call(document.querySelectorAll('.sw'),function(x){x.classList.remove('on')});
  el.classList.add('on');document.getElementById('cname').textContent=cols[CUR].en;
  if(hasS(cols[CUR].au))play(cols[CUR].au)}});
 document.getElementById('clr').onclick=function(){ctx.fillStyle='#fff';ctx.fillRect(0,0,512,512);if(CVBASE)ctx.drawImage(CVBASE,0,0,512,512)};
 document.getElementById('ok').onclick=function(){praise()};
 document.getElementById('nx').onclick=function(){coloring((DIDX+1)%COLKEYS.length)};
}
// ---------- conversations
function convs(){var h='';DATA.conv.forEach(function(c,i){h+='<div class="tile" style="background:'+COLS[i%8]+';margin:12px 0;font-size:24px" onclick="'+fn(function(){conv(i)})+'">'+ico('chat',24,'#fff')+' '+c.title+'</div>'});screen('محادثات إنجليزي',h,home)}
function conv(i){var c=DATA.conv[i];view('cv'+i);var h='';c.lines.forEach(function(l,j){h+='<div class="bub '+l.s+'" id="b'+j+'" onclick="'+fn(function(){play(l.f)})+'">'+(l.s=='m'?ico('girl',24,'#546e7a'):ico('boy',24,'#546e7a'))+' '+l.t+' '+ico('speaker',22,'#546e7a')+'</div>'});
 h+='<div class="row"><button class="btn" onclick="'+fn(function(){playAll(i,0)})+'">'+ico('play',24,'#fff')+' شغّل المحادثة كلها</button></div>';screen(c.title,h,convs)}
function playAll(i,j){var c=DATA.conv[i];if(j>=c.lines.length)return;var el=document.getElementById('b'+j);if(!el)return;el.style.outline='5px solid #00e676';play(c.lines[j].f,function(){el.style.outline='';setTimeout(function(){playAll(i,j+1)},400)})}
// ---------- stickers, settings, grown-ups
function stickers(){var h='<div class="word">ستيكراتي: '+S.stickers.length+'</div>';S.stickers.forEach(function(s){h+=(String(s.s).indexOf('pics/')==0?'<img src="'+s.s+'" style="width:64px;height:64px;object-fit:contain;margin:4px">':'<span class="stk">'+s.s+'</span>')});if(!S.stickers.length)h+='<p class="word" style="font-size:26px">خلّص لعبة كاملة وهتاخد ستيكر! 🌟</p>';screen('ستيكراتي',h,home)}
var GN={gl_ar:'اسمع واختار عربي',gl_en:'Listen & pick',gp_ar:'صورة وحرف عربي',gp_en:'Picture & letter',gc:'كبير وصغير',gn:'عدّ واختار',go:'مين الغريب',gm_ar:'وصّل عربي',gm_en:'Match English'};
function grown(){var seen=0,tot=0;['ar','en'].forEach(function(k){DATA[k].forEach(function(x,i){tot++;if(S.viewed[k+i])seen++})});
 var days=Object.keys(S.days).length,tr=S.right+S.wrong;
 var weak=[];Object.keys(S.item).forEach(function(k){var it=S.item[k];if(it.w>it.r)weak.push(k+' (غلط '+it.w+' / صح '+it.r+')')});
 function nm(key){var m=/^(ar|en)(\d+)$/.exec(key);if(m){var x=DATA[m[1]][+m[2]];return x.ch}return key}
 var weakN=Object.keys(S.item).filter(function(k){return S.item[k].w>S.item[k].r}).map(function(k){return nm(k)+' ('+S.item[k].w+')'});
 function row(l,key,mx,mn){return '<div class="set">'+l+': <b id="v_'+key+'">'+S[key]+'</b><input type="range" min="'+mn+'" max="'+mx+'" value="'+S[key]+'" oninput="S[\''+key+'\']=+this.value;document.getElementById(\'v_'+key+'\').textContent=this.value;save()"></div>'}
 var h='<div class="set"><b>اسم الطفل</b><br><small>اكتب اسم الطفل، وهيظهر في التشجيع: «برافو يا …». لو سيبته فاضي، التشجيع هيبقى من غير اسم.</small>'
 +'<input type="text" dir="auto" id="childname" value="'+(S.child||'').replace(/"/g,'&quot;')+'" placeholder="اكتب اسم الطفل" oninput="S.child=this.value;save()">'
 +'<div style="margin-top:8px;font-size:17px;color:#5b7086">إعداد: Mr. Khaled Emad</div></div>'
 +'<div class="set"><b>اللي اتعلمه</b><br>حروف اتفرج عليها: '+seen+' من '+tot+'<div class="bar"><b style="width:'+Math.round(seen/tot*100)+'%"></b></div>أيام استخدم فيها التطبيق: '+days+'<br>إجابات صح: '+S.right+' · غلط: '+S.wrong+(tr?' ('+Math.round(S.right/tr*100)+'% صح)':'')+'<br>ستيكرات: '+S.stickers.length+'</div>'+
 '<div class="set"><b>ألعاب خلّصها</b><br>'+(Object.keys(S.games).map(function(g){return (GN[g]||g)+': '+S.games[g]}).join('<br>')||'لسه')+'</div>'+
 '<div class="set"><b>محتاج تمرين</b><br>'+(weakN.join('، ')||'لا شيء لسه')+'</div>'+
 row('الحروف العربي في الألعاب (من أول حرف لحد)','ar',28,3)+row('الحروف الإنجليزي في الألعاب (من A لحد)','en',26,3)+row('أكبر رقم في الألعاب','num',10,2)+
 '<div class="set"><b>مصادر أصوات الحيوانات</b><br><small>كل الأصوات من مكتبات مجانية (freesound.org، OpenGameArt، SFXMint):<br>البقرة والخروف والعنزة والحصان: Baby Animals Sounds Pack، OpenGameArt، CC0<br>الفيل: Elephant Trumpets Growls لـ D.jones، freesound، CC0<br>الدب: Growl لـ Cromell، freesound، CC0<br>الجمل والبطة: SFXMint، CC0<br>الضفدع: Myles Moss&#39; Cartoon Frog Ribbit لـ MylieJoeMoss1996، freesound، CC0<br>القرد والذئب: TOONAnml لـ designerschoice، freesound، رخصة CC BY 4.0 (مطلوب ذكر الاسم)<br>الباقي: freesound.org و80 CC0 Creature SFX، CC0<br>الأصوات مقصوصة ومستوى الصوت موحّد بينها.</small></div>'+
 '<p>غيّر الحدود وقت ما تحب، وتتحفظ لوحدها.</p><div class="row"><button class="btn r" onclick="'+fn(function(){if(confirm('تصفير التقدم والستيكرات؟')){var a=S.ar,e=S.en,n=S.num,c=S.child;S=JSON.parse(JSON.stringify(DEF));S.ar=a;S.en=e;S.num=n;S.child=c;save();grown()}})+'">تصفير التقدم</button></div>';
 screen('للكبار',h,home)}
home();
