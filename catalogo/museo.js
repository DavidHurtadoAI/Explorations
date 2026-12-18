'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
 cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
 filter:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 dice:'M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4ZM7.4 7.4h.3v.3h-.3Zm9 9h.3v.3h-.3ZM12 12h.2v.2H12ZM7.4 16.4h.3v.3h-.3Zm9-9h.3v.3h-.3Z',
 star:'m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7.1-6.3-3.4-6.3 3.4 1.2-7.1-5.1-5 7.1-1z',
 heart:'M20.9 5.5a5.55 5.55 0 0 0-7.9 0l-1 1-1-1A5.55 5.55 0 0 0 3 13.2l9 8.3 9-8.3a5.5 5.5 0 0 0-.1-7.7Z',
 github:'M12 1C5.9 1 1 6 1 12.2c0 4.9 3.2 9.1 7.6 10.6.55.1.76-.25.76-.54l-.02-2.1c-3.1.67-3.73-1.32-3.73-1.32-.5-1.3-1.22-1.64-1.22-1.64-1-.7.08-.68.08-.68 1.1.08 1.7 1.15 1.7 1.15.99 1.72 2.57 1.22 3.2.93.1-.73.39-1.22.7-1.5-2.44-.28-5.01-1.23-5.01-5.53 0-1.22.43-2.22 1.14-3-.11-.3-.49-1.43.11-2.97 0 0 .93-.3 3.03 1.15a10.5 10.5 0 0 1 5.52 0c2.1-1.45 3.03-1.15 3.03-1.15.6 1.54.22 2.67.11 2.97a4.35 4.35 0 0 1 1.14 3c0 4.31-2.58 5.25-5.03 5.53.4.35.75 1.03.75 2.08l-.01 3.09c0 .3.21.65.78.54A11.2 11.2 0 0 0 23 12.2C23 6 18.1 1 12 1Z',
 prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',close:'M6 6l12 12M6 18 18 6',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
 out:'M5 19 19 5M6 5h13v13',
 link:'M10 13.8a4.7 4.7 0 0 0 6.6 0l3-3a4.7 4.7 0 1 0-6.6-6.6l-1.6 1.6M14 10.2a4.7 4.7 0 0 0-6.6 0l-3 3a4.7 4.7 0 0 0 6.6 6.6l1.6-1.6'
};
const ico=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
$$('[data-ico]').forEach(n=>n.insertAdjacentHTML('afterbegin',ico(n.dataset.ico)));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const num=n=>String(n).padStart(2,'0');
const fmt=(d,style='short')=>new Date(d+'T12:00Z').toLocaleDateString('es-ES',{day:'numeric',month:style,year:'numeric',timeZone:'Europe/Madrid'}).replaceAll(' de ',' ').replace('sept','sep');
const month=d=>new Date(d+'T12:00Z').toLocaleDateString('es-ES',{month:'long',year:'numeric',timeZone:'Europe/Madrid'}).replace(' de ',' ');
const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'});
const isNew=x=>today>=x.alta&&(Date.parse(today)-Date.parse(x.alta))/86400000<30;
const link=x=>'./'+encodeURIComponent(x.archivo.replace(/\.md$/,'.html'));
const pic=x=>'catalogo/'+x.id+'.webp';
const view=$('#view'),room=$('#room'),gal=$('#gallery'),shelf=$('#shelf'),prev=$('#preview'),filter=$('#settings'),input=$('#query'),form=$('#filterForm');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let data,items,byId,topics,formats,picks,saved=new Set(),shown=[],bundles=[],cards=new Map(),layers=false,toastTimer,gesture,lock=0;
try{saved=new Set(JSON.parse(localStorage.getItem('explorations.saved')||'[]'))}catch{}
const defaults={vista:'museo',por:'fecha',grupo:'',q:'',tema:'',formato:'',periodo:'',orden:'alta',favoritos:'',obra:''};
let st={...defaults};
const orders={alta:'Incorporación',revision:'Últimas actualizaciones',az:'De la A a la Z',antigua:'Primeras incorporaciones'};
const selected=()=>shown.find(x=>x.id===st.obra)||shown[0];
function hash(s=st){
 let p=new URLSearchParams();for(const k in defaults)if(s[k]&&s[k]!==defaults[k])p.set(k,s[k]);
 return p.size?'#'+p.toString():'';
}
function restore(){
 let params=new URLSearchParams(location.hash.slice(1));st={...defaults};
 for(const k in st)if(params.has(k))st[k]=params.get(k);
 if(st.vista!=='catalogo')st.vista='museo';
 if(!['fecha','tema','formato','seleccion'].includes(st.por))st.por='fecha';
 if(!(st.por==='tema'?Object.hasOwn(topics,st.grupo):st.por==='formato'&&formats.includes(st.grupo)))st.grupo='';
 if(!Object.hasOwn(topics,st.tema))st.tema='';
 if(!formats.includes(st.formato))st.formato='';
 if(!Object.hasOwn(orders,st.orden))st.orden='alta';
 if(![...$('#period').options].some(o=>o.value===st.periodo))st.periodo='';
 if(!byId.has(st.obra))st.obra='';
 st.favoritos=st.favoritos?'1':'';input.value=st.q;
 if(prev.open)prev.close();if(filter.open)filter.close();draw();
}
function sync(){let u=location.pathname+location.search+hash(shown[0]?.id===st.obra?{...st,obra:""}:st);if(location.href!==new URL(u,location.href).href)history.replaceState(null,'',u)}
function notify(t){let n=$('#toast');n.hidden=false;n.textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.hidden=true,2300)}
function filterItems(s){
 const terms=norm(s.q).split(' ');
 let a=items.filter(x=>(!s.grupo||x[s.por]===s.grupo)&&(!s.tema||s.tema===x.tema)&&(!s.formato||s.formato===x.formato)&&(!s.periodo||(s.periodo==='nuevo'?isNew(x):x.alta.startsWith(s.periodo)))&&(!s.favoritos||saved.has(x.id))&&(s.por!=='seleccion'||picks.includes(x.id))&&terms.every(t=>x.search.includes(t)));
 return a.sort((x,y)=>s.orden==='az'?x.titulo.localeCompare(y.titulo,'es'):s.orden==='antigua'?x.alta.localeCompare(y.alta):s.orden==='revision'?y.revision.localeCompare(x.revision)||y.alta.localeCompare(x.alta):s.por==='seleccion'?picks.indexOf(x.id)-picks.indexOf(y.id):y.alta.localeCompare(x.alta))
}
function groupList(){
 const key=st.por;
 if(key==='tema'||key==='formato')return (key==='tema'?Object.keys(topics):formats).map(v=>({v,name:key==='tema'?topics[v]:v,list:shown.filter(x=>x[key]===v)})).filter(b=>b.list.length);
 return [];
}
function metadata(x){
 return '<div class="meta">'+(isNew(x)?'<span class="mark">Nueva</span>':'')+'<time datetime="'+x.alta+'" title="Primera publicación">'+fmt(x.alta)+'</time>'+(x.revision!==x.alta?'<span>· Rev. <time datetime="'+x.revision+'" title="Última actualización">'+fmt(x.revision)+'</time></span>':'')+'<span class="sep"></span>'+esc(topics[x.tema])+'<span class="sep"></span>'+esc(x.formato)+'</div>'
}
function controls(x){
 return '<button class="icon" aria-label="'+(saved.has(x.id)?'Quitar de guardadas':'Guardar en este dispositivo')+'" aria-pressed="'+saved.has(x.id)+'" data-save="'+x.id+'" title="Guardar en este dispositivo">'+ico('heart')+'</button><button class="icon" data-share="'+x.id+'" title="Copiar enlace a esta ficha" aria-label="Copiar enlace a esta ficha">'+ico('link')+'</button>'
}
function trail(){
 let list=[];
 const chip=(key,val)=>list.push('<button data-clear="'+key+'" title="Quitar filtro">'+esc(val)+ico('close')+'</button>');
 if(st.grupo)chip('grupo',st.por==='tema'?topics[st.grupo]:st.grupo);
 if(st.tema)chip('tema',topics[st.tema]);if(st.formato)chip('formato',st.formato);
 if(st.periodo)chip('periodo',st.periodo==='nuevo'?'Últimos 30 días':st.periodo.length===4?st.periodo:month(st.periodo+'-01'));
 if(st.orden!=='alta')chip('orden',orders[st.orden]);
 const n=list.length;if(st.favoritos)chip('favoritos','Mis guardadas');
 if(st.q.trim())chip('q',shown.length+(shown.length===1?' resultado':' resultados'));
 $('#filters b').hidden=n===0;$('#filters b').textContent=n;$('#trail').hidden=list.length===0;$('#trail').innerHTML=list.join('')
}
function draw(){
 shown=filterItems(st);bundles=groupList();layers=st.vista==='museo'&&bundles.length>1&&!st.grupo;
 document.body.classList.toggle('groups',layers);
 $('[data-kind="fecha"]').textContent=st.por==='fecha'?({alta:'Novedades',antigua:'Primeras',az:'A – Z',revision:'Revisiones'})[st.orden]:'Novedades';
 for(let e of $$('[data-mode]'))e.setAttribute('aria-pressed',String(e.dataset.mode===st.vista));
 for(let e of $$('[data-kind]'))e.setAttribute('aria-pressed',String(e.dataset.kind===st.por));
 $('#saved').setAttribute('aria-pressed',String(!!st.favoritos));$('#saved').title='Mis guardadas ('+saved.size+')';
 $('#random').disabled=!shown.length;gal.hidden=!shown.length||st.vista!=='museo';shelf.hidden=!shown.length||!gal.hidden;$('#empty').hidden=!!shown.length;
 trail();
 if(!shown.length){let none=st.favoritos&&!saved.size;$('#empty h2').textContent=none?'Aquí verás tus guardadas':'Sin resultados';$('#empty p').textContent=none?'Toca el corazón de una obra para guardarla en este navegador.':'Prueba otra palabra o quita algún filtro.';sync();return}
 if(!shown.some(x=>x.id===st.obra))st.obra=shown[0].id;
 if(!gal.hidden){shelf.replaceChildren();updateGallery()}else drawGrid();
 sync()
}
function drawGrid(){
 let heading=st.por==='seleccion'?'Selección de la colección':st.orden==='alta'?'Últimas incorporaciones':orders[st.orden];
 if(st.favoritos)heading='Mis guardadas';if(st.q)heading='Resultados';
 const list=bundles.length?bundles:[{list:shown,name:heading}];
 shelf.innerHTML=list.map(b=>'<section><h2>'+esc(b.name)+' <small>'+num(b.list.length)+'</small></h2><div class="grid">'+b.list.map(x=>'<article class="tile" id="tile-'+x.id+'"><button class="thumb" aria-label="Vista previa de '+esc(x.titulo)+'" data-preview="'+x.id+'"><img loading="lazy" src="'+pic(x)+'" alt=""><span class="zoom">'+ico('eye')+'Vista previa</span></button>'+metadata(x)+'<div class="hrow"><h3><a target="_blank" rel="noopener" href="'+link(x)+'">'+esc(x.titulo)+' '+ico('out')+'</a></h3><div class="pin">'+controls(x)+'</div></div><p>'+esc(x.descripcion)+'</p></article>').join('')+'</div></section>').join('');
}
function updateGallery(){
 let x=selected(),i=shown.indexOf(x),count=shown.length;
 $('#left').hidden=$('#right').hidden=count<2||layers;
 $('#caption').innerHTML=layers?'<p>Elige '+(st.por==='tema'?'una temática':'un formato')+' para recorrer las obras.</p>':metadata(x)+'<h1>'+esc(x.titulo)+'</h1><p>'+esc(x.descripcion)+'</p><div class="actions"><button class="sec" data-preview="'+x.id+'">'+ico('eye')+'Vista previa</button><a class="primary" target="_blank" rel="noopener" href="'+link(x)+'">Abrir '+ico('out')+'</a>'+controls(x)+'</div>';
 $('#position').innerHTML=layers?'<b>'+num(count)+'</b> obras':'<b>'+num(i+1)+'</b> / '+num(count);
 const stamp=t=>st.orden==='revision'?t.revision:t.alta;
 const jump=$('#jump');
 jump.hidden=layers;
 $('#year').hidden=!layers;$('#year').textContent=bundles.length+' grupos';
 if(!layers){
   const months=new Set(shown.map(t=>stamp(t).slice(0,7)));
   jump.replaceChildren(...Array.from(months,v=>new Option(fmt(v+'-01').replace(/^1 /,''),v)));
   jump.value=stamp(x).slice(0,7);
   jump.onchange=()=>go(shown.findIndex(t=>stamp(t).startsWith(jump.value)));
 }
 $('#ticks').innerHTML=layers?'':shown.map((t,j)=>'<button data-idx="'+j+'" class="'+(!j||stamp(t).slice(0,7)!==stamp(shown[j-1]).slice(0,7)?'major':'')+'" aria-current="'+(i===j)+'" aria-label="'+esc(fmt(stamp(t))+' · '+t.titulo)+'"></button>').join('');
 layout()
}

// Las obras conservan su propio nodo al pasar del carrusel a las pilas.
function layout(){
 if(gal.hidden||!shown.length)return;
 let w=view.clientWidth,h=view.clientHeight;
 let size=Math.floor(Math.min(w*(w<=760?.81:h>w*.80?.71:.51),h*1.50,940)),depth=Math.max(840,size*2.15);
 gal.style.setProperty('--size',size+'px');gal.style.setProperty('--depth',depth+'px');
 let focus=shown.indexOf(selected()),count=shown.length,positions=new Map();
 function place(x,dx,dy,z,rx,ry,rz,scale,opacity,mode,group=null){
  positions.set(x.id,{transform:'translate(-50%, -50%) translate3d('+dx+'px,'+dy+'px,'+z+'px) rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg) scale('+scale+')',opacity,mode,group})
 }
 if(layers){
   const cols=Math.min(bundles.length,w<=760||h>w*.91?2:w<=980?3:4),rows=Math.ceil(bundles.length/cols);
   const area=Math.min(w*(w<760?.97:.92),1580),gap=area/cols,rh=(h-14)/rows,sw=Math.min(gap*(w<760?.78:.77),(rh-55)*1.48,size*.68),s=sw/size;
   const sf=Math.min(19,Math.max(w<760?11:13,sw*.067));gal.style.setProperty('--stackfont',sf/s+'px');
   bundles.forEach((b,j)=>{
    let row=Math.floor(j/cols),col=j%cols,dx=(col-(Math.min(cols,bundles.length-row*cols)-1)/2)*gap,dy=(row-(rows-1)/2)*rh-10;
    let group=b.list.slice(),ix=group.findIndex(t=>t.id===st.obra);
    if(ix>0)group.unshift(...group.splice(ix,1));
    group.forEach((x,k)=>{
      const level=Math.min(k,4),sign=(k%2?1:-1),z=-level*18,fac=1-z/depth,fan=st.por==='formato';
      place(x,(dx+sign*level*sw*(fan?.024:.008))*fac,(dy-sw*.024*level)*fac,z,0,0,k?sign*(fan?6.6:2.4)*level:0,s*fac*(1-level*.021),k<3?1:0,k?'stack':'group',b)
    })
   })
 }else{
   shown.forEach((x,j)=>{
    let delta=j-focus;if(delta>count/2)delta-=count;if(delta< -count/2)delta+=count;
    let n=Math.abs(delta),sign=Math.sign(delta);
    if(!n){place(x,0,0,0,0,0,0,1,1,'active');return}
    const k=Math.min(n,4),z=-size*(.40+.41*(k-1)),fac=1-z/depth;
    const dx=size*(.87+.37*(k-1))*fac;
    place(x,sign*dx,0,z,0,-sign*(k===1?38:55),0,.87,n<4?(n===1?.93:.64):0,'side')
   })
 }
 for(const [id,b] of cards){
   const p=positions.get(id),x=byId.get(id);
   if(!p){b.style.opacity='0';b.className='art';b.inert=true;b.tabIndex=-1;continue}
   b.className='art '+p.mode+(['active','group'].includes(p.mode)||p.mode==='side'&&p.opacity?' live':'');
   let live=b.classList.contains('live');
   b.inert=!live;b.tabIndex=live&&p.mode!=='side'?0:-1;
   let label=layers?p.group.name+', '+p.group.list.length+' obras':(id===st.obra?'Vista previa de ':'Seleccionar ')+x.titulo;
   b.setAttribute('aria-label',label);
   if(p.mode==='group')b.querySelector('strong').innerHTML=esc(p.group.name)+' <small>'+num(p.group.list.length)+'</small>';
   b.style.transform=p.transform;b.style.setProperty('--position',p.transform);b.style.opacity=p.opacity;
   if(p.opacity&&!b.querySelector('img').hasAttribute('src'))b.querySelectorAll('img').forEach(el=>el.src=pic(x));
 }
}
function go(idx){
 if(!shown.length)return;
 const x=shown[(idx%shown.length+shown.length)%shown.length];st.obra=x.id;
 if(!gal.hidden)updateGallery();if(prev.open)fillPreview(x);sync()
}
function step(n){go(shown.indexOf(selected())+n)}
function preview(id){
 st.obra=id;sync();if(!gal.hidden)updateGallery();fillPreview(byId.get(id));if(!prev.open)prev.showModal();
}
function fillPreview(x){
 $('#previewTitle').textContent=x.titulo;$('#openSite').href=link(x);$('#pLeft').disabled=$('#pRight').disabled=shown.length<2;
 const frame=document.createElement('iframe');frame.title=x.titulo;frame.setAttribute('allowfullscreen','');frame.referrerPolicy='no-referrer';frame.src=link(x);$('#screen').replaceChildren(frame);
}
function pickCard(id){
 if(performance.now()<lock)return;let x=byId.get(id);
 if(layers){st.grupo=x[st.por];st.obra=id;draw()}
 else if(id===st.obra)preview(id);
 else go(shown.indexOf(x))
}
function reset(){st={...defaults,vista:st.vista};input.value='';draw()}
function register(){
 for(let x of items){
   let b=document.createElement('button');b.className='art';b.dataset.art=x.id;
   b.innerHTML='<span class="print"><img alt="" draggable="false"></span><img draggable="false" class="reflection" alt=""><strong></strong>';
   b.onclick=()=>pickCard(x.id);room.append(b);cards.set(x.id,b);
 }
 $('#left').onclick=$('#pLeft').onclick=()=>step(-1);$('#right').onclick=$('#pRight').onclick=()=>step(1);
 window.addEventListener('pageshow',e=>{if(e.persisted)draw()});
 $('#saved').onclick=()=>{st.favoritos=st.favoritos?'':'1';draw()};
 $('#random').onclick=()=>{
    if(!shown.length)return;let i=shown.indexOf(selected());let x=shown[(i+1+Math.floor(Math.random()*(shown.length-1)))%shown.length];
    if(st.vista==='catalogo')preview(x.id);else {if(layers)st.grupo=x[st.por];st.obra=x.id;draw()}
 };
 $('#filters').onclick=()=>{for(const key of ['tema','formato','orden','periodo'])form.elements.namedItem(key).value=key===st.por&&st.grupo?st.grupo:st[key];form.onchange();filter.showModal()};
 form.onchange=()=>{let n=filterItems({...st,grupo:'',...Object.fromEntries(new FormData(form))}).length;$('#apply').textContent='Ver '+n+(n===1?' obra':' obras')};
 $('#clean').onclick=()=>{form.reset();form.onchange()};
 form.onsubmit=e=>{e.preventDefault();const vals=Object.fromEntries(new FormData(form));if(vals.orden!==st.orden)st.obra='';if(st.grupo&&vals[st.por]===st.grupo)vals[st.por]='';else st.grupo='';Object.assign(st,vals);filter.close();draw()};
 input.oninput=()=>{st.q=input.value;st.obra='';draw()};
 input.onkeydown=e=>{if(e.key==='Enter'&&shown.length){input.blur();if(layers)pickCard(selected().id);else preview(selected().id)}};
 prev.onclose=()=>$('#screen').replaceChildren();
 for(const d of [prev,filter])d.onclick=e=>{if(e.target===d&&e.target.closest('dialog')){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}};
 document.addEventListener('click',async e=>{
   let b=e.target.closest('button');if(!b)return;let a=b.dataset;
   if(a.close!==undefined)b.closest('dialog').close();
   if(a.reset!==undefined)reset();
   if(a.mode){st.vista=a.mode;draw();window.scrollTo(0,0)}
   if(a.kind){
     let repeat=a.kind===st.por;
     st.por=a.kind;st.grupo='';
     if(a.kind==='fecha'||a.kind==='seleccion'){st.orden='alta';if(repeat||a.kind==='seleccion')st.obra=''}
     draw();
   }
   if(a.clear){st[a.clear]=defaults[a.clear];if(a.clear==='q')input.value='';draw()}
   if(a.preview)preview(a.preview);
   if(a.idx!=null){go(+a.idx);if(e.detail===0)$('#ticks button[aria-current=true]').focus()}
   if(a.save){
     if(saved.has(a.save))saved.delete(a.save);else saved.add(a.save);
     try{localStorage.setItem('explorations.saved',JSON.stringify([...saved]));notify(saved.has(a.save)?'Guardada en este navegador':'Eliminada de guardadas')}catch{notify('Cambio guardado durante esta visita')}
     if(st.favoritos)draw();else {b.setAttribute('aria-pressed',String(saved.has(a.save)));b.setAttribute('aria-label',saved.has(a.save)?'Quitar de guardadas':'Guardar en este dispositivo');$('#saved').title='Mis guardadas ('+saved.size+')'}
   }
   if(a.share){let s={...st,vista:'museo',obra:a.share,favoritos:''};if(['tema','formato'].includes(s.por))s.grupo=byId.get(a.share)[s.por];
    const url=location.href.split('#')[0]+hash(s);try{await navigator.clipboard.writeText(url);notify('Enlace copiado')}catch{prompt('Enlace a la ficha',url)}}
 });
 document.addEventListener('keydown',e=>{
   if(filter.open||e.altKey||e.ctrlKey||e.metaKey||e.target===input||e.target.tagName==='SELECT')return;
   if(!prev.open&&e.key==='/'){e.preventDefault();input.focus();return}
   if(prev.open||(!gal.hidden&&!layers)){
    if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home')go(0);else if(e.key==='End')go(-1);else step(e.key==='ArrowRight'?1:-1)}
   }
   if(e.key==='Escape'&&!prev.open){if(st.grupo){st.grupo='';draw()}else if(st.q||st.tema||st.formato||st.periodo||st.favoritos)reset()}
 });
 let lastWheel=0,delta=0;
 view.addEventListener('wheel',e=>{
   if(layers||shown.length<2||e.ctrlKey||e.metaKey)return;
   if(document.body.scrollHeight>innerHeight+6&&Math.abs(e.deltaY)>Math.abs(e.deltaX))return;
   e.preventDefault();let now=performance.now();if(now-lastWheel<340)return;
   delta+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?18:1);
   if(Math.abs(delta)>34){step(Math.sign(delta));delta=0;lastWheel=now}
 },{passive:false});
 view.addEventListener('pointerdown',e=>{if(layers||e.button!==0||e.target.closest('.arrow'))return;gesture=[e.clientX,e.clientY,e.pointerId];document.body.classList.add('dragging')});
 window.addEventListener('pointerup',e=>{if(!gesture||gesture[2]!==e.pointerId)return;let dx=e.clientX-gesture[0],dy=e.clientY-gesture[1];gesture=null;document.body.classList.remove('dragging');if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy)){lock=performance.now()+240;step(dx<0?1:-1)}});
 window.addEventListener('pointercancel',()=>{gesture=null;document.body.classList.remove('dragging')});
 window.addEventListener('hashchange',restore);window.addEventListener('resize',layout);
 new ResizeObserver(()=>layout()).observe(view);
}
async function boot(){
 data=await (await fetch('catalogo/coleccion.json',{cache:'no-cache'})).json();
 items=data.obras;topics=data.temas;formats=data.formatos;picks=data.seleccion;
 byId=new Map(items.map(x=>[x.id,x]));
 for(let x of items)x.search=norm([x.titulo,x.descripcion,x.tema,topics[x.tema],x.claves,x.formato,x.alta,month(x.alta),x.archivo].join(' '));
 for(let k in topics)$('#topic').add(new Option(topics[k],k));for(let f of formats)$('#type').add(new Option(f,f));
 let months=[...new Set(items.map(x=>x.alta.slice(0,7)))].sort().reverse();
 for(const year of new Set(months.map(m=>m.slice(0,4)))){
   $('#period').add(new Option('Todo '+year,year));
   for(const code of months.filter(m=>m.startsWith(year)))$('#period').add(new Option(month(code+'-01'),code))
 }
 $('#status').hidden=true;register();restore()
}
boot().catch(err=>{console.error(err);$('#status').hidden=false;$('#status').innerHTML='No se ha podido abrir la colección. <a href="https://github.com/DavidHurtadoAI/Explorations#readme">Ver el índice en GitHub</a>'});

