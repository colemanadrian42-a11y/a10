(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var G=6,O=1,ST='c';var BASE={c:[['Cheese',35,'g'],['Crackers and breadsticks',30,'g'],['Fresh fruit',40,'g'],['Raw veg sticks',35,'g'],['Dips',30,'g'],['Nuts and olives',15,'g'],['Something sweet',15,'g']],v:[['Cheese or vegan cheese',30,'g'],['Crackers and flatbread',35,'g'],['Fresh fruit',45,'g'],['Raw veg sticks',50,'g'],['Hummus and dips',40,'g'],['Roasted chickpeas',15,'g'],['Something sweet',15,'g']],k:[['Mild cheese cubes',30,'g'],['Crackers and pretzels',35,'g'],['Grapes and apple slices',50,'g'],['Carrot and cucumber',35,'g'],['Yogurt dip',30,'g'],['Popcorn',10,'g'],['Mini treats',15,'g']]};
function fmt(g){return g>=1000?(Math.round(g/100)/10)+' kg':(Math.round(g/10)*10)+' g';}
function bd(){$('bd-gv').textContent=G;var tot=0;$('bd-l').innerHTML=BASE[ST].map(function(x,i){var g=x[1]*G*O;tot+=g;return '<li style="animation-delay:'+(i*40)+'ms"><span>'+x[0]+'</span><b>'+fmt(g)+'</b></li>';}).join('');
 $('bd-t').textContent='Total about '+fmt(tot)+' of food. Use '+(G<=6?'one large board':G<=14?'two boards':'three or more boards')+'.';}
if($('bd-l')){$('bd-g').addEventListener('input',function(){G=+this.value;bd();});chips('bd-o',function(v){O=+v;},bd);chips('bd-s',function(v){ST=v;},bd);bd();}
var F='chips',H=1,D={chips:[['Sour cream and chive','#F3F0E2'],['Fresh salsa','#E8573F'],['Smoky chipotle','#B5451B']],veg:[['Tzatziki','#EEF3E6'],['Hummus','#E4C995'],['Spicy peanut','#B87A3A']],bread:[['Baba ganoush','#C9B59A'],['Lemon hummus','#EDD9A3'],['Harissa yogurt','#D9603B']],fried:[['Garlic mayo','#FBF4DC'],['Sweet chilli','#E2553A'],['Sriracha mayo','#F08A4B']],skewer:[['Mint yogurt','#DDEED8'],['Peanut satay','#C08A4A'],['Green chilli chutney','#5BA65E']],fruit:[['Honey yogurt','#FFF1C9'],['Chocolate','#5B3A29'],['Lime and chilli salt','#9ACD5A']]};
var R={chips:['Fresh salsa','Chop 4 tomatoes, half a red onion and a handful of coriander. Add lime juice, salt and a little chilli. Rest ten minutes.'],veg:['Tzatziki','Grate half a cucumber and squeeze dry. Stir into 250 g thick yogurt with a grated garlic clove, lemon, mint and salt.'],bread:['Lemon hummus','Blend a tin of chickpeas with 2 tbsp tahini, a garlic clove, the juice of a lemon, olive oil and a splash of cold water until smooth.'],fried:['Sweet chilli dip','Simmer 4 tbsp sugar, 4 tbsp rice vinegar, a chopped chilli and a garlic clove until syrupy, then cool.'],skewer:['Mint yogurt','Stir chopped mint, a pinch of cumin, lemon juice and salt into thick yogurt. Chill until serving.'],fruit:['Honey yogurt','Swirl honey and a little vanilla into thick yogurt, then top with crushed nuts.']};
function dp(){var d=D[F];$('dp-l').innerHTML=d.map(function(x,i){return '<div class="'+(i===H?'on':'')+'"><i style="--c:'+x[1]+'"></i><b>'+x[0]+(i===H?' &#9733;':'')+'</b></div>';}).join('');var r=R[F];$('dp-t').textContent=H===1?r[0]:d[H][0];$('dp-r').textContent=H===1?r[1]:(H===0?'A cool, creamy choice that lets the food shine. Keep it chilled until serving.':'Bold and fiery: start with a small amount of heat and add more to taste.');}
if($('dp-l')){chips('dp-f',function(v){F=v;},dp);chips('dp-h',function(v){H=+v;},dp);dp();}
})();
