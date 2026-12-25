let d={};try{d=JSON.parse(localStorage.getItem('plan'))||{}}catch(e){}
for(const k of ['estudio','gastos','ejercicio','horario','canje'])d[k]=d[k]||[];
d.p=d.p||{f:0,i:0,v:0};
d.premios=d.premios||[{t:'Un capítulo de tu serie',c:60},{t:'Una hora de videojuegos',c:120},{t:'Darte un gusto de comida',c:300}];
const LISTAS=['estudio','gastos','ejercicio','horario','canje','premios','pruebas','series'];
const estable=v=>v&&typeof v==='object'?(Array.isArray(v)?'['+v.map(estable)+']':'{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+estable(v[k]))+'}'):String(JSON.stringify(v));
const igual=(a,b)=>estable(a)===estable(b);
function marcar(o,nuevo){for(const k of LISTAS){const n={};for(const x of o[k]||[]){if(x.id)continue;if(nuevo){x.id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);continue}const s=estable(x);n[s]=(n[s]||0)+1;let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;x.id='v'+h+'-'+n[s]}}return o}
function unir(b,l,r,k){
if(igual(l,r)||igual(r,b))return l;if(igual(l,b))return r;
if(Array.isArray(l)&&Array.isArray(r)){const mapa=a=>new Map((a||[]).map(x=>[x.id,x])),B=mapa(b),L=mapa(l),R=mapa(r),elegir=id=>unir(B.get(id),L.get(id),R.get(id));
const solo=l.filter(x=>!R.has(x.id)).map(x=>elegir(x.id)),resto=r.map(x=>elegir(x.id));
return(k==='horario'||k==='premios'?[...resto,...solo]:[...solo,...resto]).filter(x=>x!==undefined)}
if(l&&r&&typeof l==='object'&&typeof r==='object'){const o={};for(const c of new Set([...Object.keys(r),...Object.keys(l)])){const v=unir((b||{})[c],l[c],r[c],c);if(v!==undefined)o[c]=v}return o}
if(k==='botin'||k==='gastada')return(r||0)+(l||0)-(b||0);
if(k==='t')return Math.max(l||0,r||0);
return l}
marcar(d);
const local=()=>{try{localStorage.setItem('plan',JSON.stringify(d))}catch(e){}};
let priv=null,tn2,pendiente=false,colaP=Promise.resolve(),filas=[];
const estadoNube=t=>document.getElementById('nube').textContent=t;
const enviar=()=>{if(!priv)return;clearTimeout(tn2);pendiente=false;colaP=colaP.then(priv).then(()=>estadoNube('Copia guardada en la nube.')).catch(()=>{pendiente=true;estadoNube('Sin sincronizar. Se reintenta al volver la conexión o con tu próximo cambio.')})};
const nube=()=>{pendiente=true;clearTimeout(tn2);tn2=setTimeout(enviar,1200)};
const save=()=>{marcar(d,true);d.t=Date.now();local();nube()};
addEventListener('visibilitychange',()=>{if(document.hidden)enviar()});
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls='auto')=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b};
const hoy=()=>new Date().toLocaleDateString('sv'),num=n=>n.toLocaleString('es-CL');

const IC={mas:'M5 12h.01M12 12h.01M19 12h.01',lucha:'M14 3h7v7L9 22l-2-5-5-2zM14 10l-4 4',inicio:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',estudio:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14',ejercicio:'M2 12h2M20 12h2M5 7v10M8 5v14M8 12h8M16 5v14M19 7v10',gastos:'M12 3a9 9 0 100 18 9 9 0 000-18M15 9c-1-2-6-2-6 0s6 2 6 4-5 2-6 0M12 6v12',horario:'M4 6h16v15H4zM4 11h16M8 3v5M16 3v5',premios:'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C7 7 7 2 12 7c5-5 5 0 0 0',fuerza:'M13 2L4 14h7l-1 8 10-13h-7z',intelecto:'M9 18h6M10 21h4M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11',sabiduria:'M12 3l3 6 6 1-4.5 4 1 7-5.500-3.5L6.500 21l1-7L3 10l6-1z'};
const ico=k=>{const e=el('i');e.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IC[k]+'"/></svg>';e.style.cssText='display:inline-block;vertical-align:-3px;margin-right:.35rem;color:var(--a2);flex:none';return e};
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],AV=['img/av1.webp','img/av2.webp','img/av3.webp','img/av4.webp'];
const cara=(i,t=72)=>`<img class="cara" src="${AV[(Number(i)||0)%AV.length]||AV[0]}" width="${t}" height="${t}" alt="Avatar">`;
const pixel=(capa,n=0)=>'<svg width="72" height="72" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="'+capa+'" opacity=".35"/><path d="M18 100c2-26 16-36 32-36s30 10 32 36z" fill="'+capa+'"/><g fill="#d99a45"><circle cx="27" cy="26" r="13"/><circle cx="73" cy="26" r="13"/><ellipse cx="50" cy="46" rx="31" ry="28"/></g><g fill="#ffe3b5"><circle cx="27" cy="26" r="6"/><circle cx="73" cy="26" r="6"/><ellipse cx="50" cy="56" rx="17" ry="13"/></g><g fill="#2a1a10"><circle cx="38" cy="43" r="4.5"/><circle cx="62" cy="43" r="4.5"/><ellipse cx="50" cy="51" rx="6" ry="4"/></g><g fill="#fff"><circle cx="39.5" cy="41.5" r="1.5"/><circle cx="63.5" cy="41.5" r="1.5"/></g><path d="M43 60q7 6 14 0" fill="none" stroke="#2a1a10" stroke-width="2.500" stroke-linecap="round"/><circle cx="50" cy="76" r="5" fill="#ffd34d"/>'+(n>=3?'<path d="M34 20l-2-17 10 8 8-11 8 11 10-8-2 17z" fill="#ffd34d"/>':n>=1?'<path d="M25 30q25-18 50 0" fill="none" stroke="#ffd34d" stroke-width="5"/>':'')+'</svg>';
const R={estudio:{t:'¿Qué vas a estudiar?',u:'Minutos',k:1,r:'1 XP por minuto. Anotado a mano cuentan hasta 120 min al día; con temporizador no hay ese límite.',m:30},ejercicio:{t:'¿Qué ejercicio?',u:'Minutos',k:2,r:'2 XP por minuto. Anotado a mano cuentan hasta 120 min al día; con cronómetro no hay ese límite.',m:20},gastos:{t:'¿En qué gastaste?',u:'Monto $',r:'5 XP por gasto anotado, hasta 3 gastos al día'}};
const V={inicio:'Inicio',estudio:'Estudio',ejercicio:'Entreno',gastos:'Gastos',horario:'Horario',lucha:'Lucha',premios:'Premios',mas:'Más'};
const EXTRA=['gastos','horario','premios'];
let a='inicio';
const xpDe=(k,x)=>k==='gastos'?5:x.ok?Math.floor(x.v*R[k].k):0;
const DESDE='2026-12-24';
const todo=()=>{const m={};return Object.keys(R).flatMap(k=>[...d[k]].reverse().map(x=>{let xp=xpDe(k,x);if(xp&&x.f>=DESDE){const c=k+x.f,n=m[c]||0;if(k==='gastos'){m[c]=n+1;if(n>=3)xp=0}else if(!x.c){xp=Math.floor(Math.min(x.v,Math.max(0,120-n))*R[k].k);m[c]=n+x.v}}return{k,x,xp}}).reverse()).filter(o=>o.xp)};
const total=()=>todo().reduce((s,o)=>s+o.xp,0);
const hecho=k=>d[k].filter(x=>x.ok&&x.f===hoy()).reduce((s,x)=>s+x.v,0);
const mes=()=>d.gastos.filter(x=>x.f.startsWith(hoy().slice(0,7))).reduce((s,x)=>s+x.v,0);
const vacio=(ul,t)=>{if(!ul.children.length)ul.append(el('li',t))};
function inicio(){
extras();
let xp=total(),n=1;while(xp>=n*100){xp-=n*100;n++}
for(const g of ['USM','UDP']){const mio=d.gremio===g,bt=$('el'+g),m=filas.filter(x=>x.g===g&&x.id!==yo);if(mio)m.push({n:(d.nombre||'Tú'),tot:total()});
$('gxp'+g).textContent=m.length?num(m.reduce((t,x)=>t+(Number(x.tot)||0),0))+' XP ('+m.map(x=>String(x.n).slice(0,30)).join(', ')+')':'Sin integrantes';bt.textContent=mio?'Tu gremio ✓':'Elegir';bt.className=mio?'main':'';bt.setAttribute('aria-pressed',mio);bt.onclick=()=>{d.gremio=g;save();draw()}}
$('avatar').innerHTML=cara(d.av);
if(d.foto){const im=el('img');im.src=d.foto;im.alt='';im.width=im.height=72;im.style.cssText='display:block;object-fit:cover;border-radius:12px';$('avatar').replaceChildren(im)}
$('sinfoto').hidden=!d.foto;$('nivel').textContent='Nivel '+n+', '+num(total())+' XP en total';$('rango').replaceChildren(insignia(Math.min(5,Math.floor((n-1)/5))));
$('xp').max=n*100;$('xp').value=xp;$('falta').textContent='Faltan '+(n*100-xp)+' XP para el nivel '+(n+1);
if(d.niv&&n>d.niv){$('upt').textContent='Ahora eres nivel '+n+'.';$('up').showModal();festejar();vibrar([80,50,80])}
if(n!==d.niv){d.niv=n;local();nube()}
const P=d.p,libres=(n-1)*3-P.f-P.i-P.v;$('attr').textContent='';
if(libres>0)$('attr').parentNode.open=true;
if(libres>0)$('attr').append(el('p','Puntos por repartir: '+libres));
for(const[k,t,g]of[['f','Fuerza','fuerza'],['i','Intelecto','intelecto'],['v','Sabiduría','sabiduria']]){const r=el('div',null,'row');const nom=el('div',t+' '+(10+P[k]));nom.prepend(ico(g));r.append(nom);if(libres>0){const b=btn('+1',()=>{P[k]++;save();draw()});b.setAttribute('aria-label','Subir '+t);r.append(b)}$('attr').append(r)}
$('misiones').textContent='';
const aro=(fondo,centro,tam)=>{const o=el('div');o.style.cssText='width:'+tam+';aspect-ratio:1;margin:.4rem auto;border-radius:50%;display:grid;place-items:center;background:conic-gradient('+fondo+')';const i=el('div',centro);i.style.cssText='width:76%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:var(--card);font-weight:600;text-align:center';o.append(i);return o};
const fila=el('div');fila.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;text-align:center';
for(const[t,v,m]of[['Estudio',hecho('estudio'),30],['Entreno',hecho('ejercicio'),20],['Gasto anotado',d.gastos.some(x=>x.f===hoy())?1:0,1]]){const c=el('div'),g=Math.min(v/m,1)*360;c.append(aro('var(--a) '+g+'deg,var(--line) 0',v>=m?'✓':Math.min(v,m)+'/'+m,'100%'),el('p',t));fila.append(c)}
$('misiones').append(fila);
{const dias=[...Array(7)].map((_,i)=>{const f=new Date();f.setDate(f.getDate()-i);return f.toLocaleDateString('sv')});
const min=(k,f)=>d[k].filter(x=>x.ok&&x.f===f).reduce((s,x)=>s+x.v,0),suma7=k=>dias.reduce((s,f)=>s+min(k,f),0),cuenta=fn=>dias.filter(fn).length;
const gasto=f=>d.gastos.some(x=>x.f===f),tope=v=>Math.round(Math.min(20,v)*10)/10;
const H=[['Intelecto',tope(suma7('estudio')/210*20)],['Fuerza',tope(suma7('ejercicio')/140*20)],['Vitalidad',tope(dias.reduce((s,f)=>s+(((d.salud||{})[f]||{}).pasos||0),0)/56000*20)],['Sabiduría',tope(cuenta(gasto)/7*20)],['Constancia',tope(cuenta(f=>min('estudio',f)||min('ejercicio',f)||gasto(f))/7*20)],['Disciplina',tope(cuenta(f=>min('estudio',f)>=30||min('ejercicio',f)>=20)/7*20)]];
const pt=(i,v)=>{const a=(i*60-90)*Math.PI/180,r=v/20*90;return (180+r*Math.cos(a)).toFixed(1)+','+(140+r*Math.sin(a)).toFixed(1)},anillo=v=>H.map((_,i)=>pt(i,v)).join(' ');
$('radar').innerHTML='<svg viewBox="0 0 360 280" width="100%" role="img" aria-label="'+H.map(h=>h[0]+' '+h[1]).join(', ')+'">'+[5,10,15,20].map(v=>'<polygon points="'+anillo(v)+'" style="fill:none;stroke:var(--line)"/>').join('')+H.map((h,i)=>'<path d="M180 140L'+pt(i,20)+'" style="stroke:var(--line)"/>').join('')+'<polygon points="'+H.map((h,i)=>pt(i,h[1])).join(' ')+'" style="fill:var(--a);fill-opacity:.45;stroke:var(--a2);stroke-width:2"/>'+H.map((h,i)=>{const[x,y]=pt(i,26).split(',');return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:currentColor;font-size:12px">'+h[0]+' '+h[1]+'</text>'}).join('')+'</svg>'}
const partes=[['Estudio','estudio','var(--a)'],['Entreno','ejercicio','#ffd34d'],['Gastos','gastos','#4fdca4']].map(([t,k,c])=>({t,c,v:todo().filter(o=>o.k===k).reduce((s,o)=>s+o.xp,0)}));
const suma=total();let ang=0;const tramos=partes.map(p=>{const ini=ang;ang+=suma?p.v/suma*360:0;return p.c+' '+ini+'deg '+ang+'deg'});
$('xpact').textContent='';
$('xpact').append(el('h2','Tu XP por actividad'),aro(suma?tramos.join():'var(--line) 0 360deg',num(suma)+' XP','10rem'));
for(const p of partes){const f=el('div',null,'row'),punto=el('span','●');punto.style.color=p.c;const n=el('div',p.t+': '+num(p.v)+' XP');f.append(punto,n);punto.style.flex='none';$('xpact').append(f)}
const dia=new Date().getDay()-1,ahora=new Date().toTimeString().slice(0,5);
const sig=d.horario.filter(c=>c.d===dia&&c.f>ahora).sort((x,y)=>x.i.localeCompare(y.i))[0];
$('resumen').textContent='';
for(const[k,t]of[['estudio',hecho('estudio')+' min hoy'],['ejercicio',hecho('ejercicio')+' min hoy'],['gastos','$'+num(mes())+' este mes'],['horario',sig?sig.i+' '+sig.n:'Sin más clases hoy'],['premios',num(monedas())+' monedas']]){const b=btn('',()=>ir(k),'box'+(k==='premios'?' w':''));const tit=el('div',V[k]);tit.prepend(ico(k));b.append(tit,el('p',t));$('resumen').append(b)}
$('historial').textContent='';
for(const o of todo().sort((x,y)=>y.x.f.localeCompare(x.x.f)).slice(0,8)){const li=el('li');li.append(ico(o.k),el('span',o.x.t),el('b','+'+o.xp+' XP'));$('historial').append(li)}
vacio($('historial'),'Completa tu primera tarea para ganar XP.')}
function registro(){
const c=R[a],l=d[a];
$('total').textContent=a==='gastos'?'$'+num(mes())+' este mes':hecho(a)+' min hoy';$('regla').textContent=c.r;
$('texto').placeholder=c.t;$('num').placeholder=c.u;$('texto').setAttribute('aria-label',c.t);$('num').setAttribute('aria-label',c.u);
$('lista').textContent='';
$('entreno').hidden=a!=='ejercicio';
$('estudio').hidden=a!=='estudio';$('plata').hidden=a!=='gastos';$('cat').hidden=a!=='gastos';
if(a==='ejercicio'){const h=(d.salud||{})[hoy()]||{};for(const k of ['pasos','km','kcal'])$(k).value=h[k]||''}
if(a==='estudio'){
const sel=$('ramo').value,nombres=[...new Set(d.horario.map(c=>c.n.replace('Ayudantía ','')))];if(!nombres.length)nombres.push('Estudio general');
$('ramo').textContent='';for(const n of nombres)$('ramo').add(new Option(n));
const elegido=d.cronoE?d.cronoE.ramo:sel;if(nombres.includes(elegido))$('ramo').value=elegido;$('ramo').disabled=!!d.cronoE;
const desde=new Date();desde.setDate(desde.getDate()-6);const ini=desde.toLocaleDateString('sv');
$('ramos').textContent='';for(const n of nombres){const m=d.estudio.filter(x=>x.ok&&x.t===n&&x.f>=ini).reduce((s,x)=>s+x.v,0),li=el('li'),meta=(d.metas||{})[n]||0,h=el('input');li.style.flexWrap='wrap';
h.type='number';h.min=0;h.max=80;h.step=.5;h.value=meta||'';h.placeholder='Meta h';h.style.width='5.5rem';h.setAttribute('aria-label','Meta semanal en horas de '+n);h.onchange=()=>{d.metas={...d.metas,[n]:Math.max(0,+h.value)};save();draw()};
li.append(el('span',n),el('b',(m/60).toFixed(1)+(meta?' de '+meta:'')+' h'+(meta&&m>=meta*60?' ✓':'')),h);if(meta){const p=el('progress');p.max=meta*60;p.value=Math.min(m,meta*60);p.style.width='100%';li.append(p)}$('ramos').append(li)}
pruebas(nombres)}
if(a==='gastos'){
$('tope').value=d.tope||'';const g=mes();$('usado').hidden=!d.tope;$('usado').max=d.tope||1;$('usado').value=Math.min(g,d.tope||0);
$('queda').textContent=!d.tope?'Pon un monto para ver cuánto te queda.':g>d.tope?'Te pasaste por $'+num(g-d.tope):'Te quedan $'+num(d.tope-g);
$('cats').textContent='';for(const o of $('cat').options){const s=d.gastos.filter(x=>(x.cat||'Otros')===o.value&&x.f.startsWith(hoy().slice(0,7))).reduce((t,x)=>t+x.v,0);if(s){const li=el('li');li.append(el('span',o.value),el('b','$'+num(s)+' · '+Math.round(s/g*100)+'%'));const p=el('progress');p.max=g;p.value=s;p.style.width='100%';p.setAttribute('aria-label',o.value);li.style.flexWrap='wrap';li.append(p);$('cats').append(li)}}
if(d.tope&&g<=d.tope&&g>=d.tope*.8)$('queda').textContent='⚠️ Ya usaste el '+Math.round(g/d.tope*100)+'%. Te quedan $'+num(d.tope-g);
if(d.tope&&g>d.tope)$('queda').textContent='🚨 '+$('queda').textContent}
if(a==='ejercicio'){
rutinas();
const dias=[...Array(7)].map((_,i)=>{const f=new Date();f.setDate(f.getDate()-6+i);const k=f.toLocaleDateString('sv');return{n:'DLMMJVS'[f.getDay()],v:d.ejercicio.filter(x=>x.ok&&x.f===k).reduce((s,x)=>s+x.v,0)}});
const max=Math.max(30,...dias.map(x=>x.v));$('barras').textContent='';
for(const x of dias){const col=el('div'),b=el('div');b.style.cssText='background:var(--a);border-radius:4px;height:'+(x.v/max*80+2)+'px';col.append(el('div',x.v||''),b,el('div',x.n));$('barras').append(col)}}
l.forEach((x,i)=>{const li=el('li',null,x.ok?'ok':'');
if(c.k){const ch=el('input');ch.type='checkbox';ch.checked=x.ok;ch.setAttribute('aria-label','Completado');ch.onchange=()=>{if(ch.checked){if(!x.vista)saldar();if(!x.fija)x.f=hoy()}else if(x.f!==hoy())x.fija=1;x.vista=1;x.ok=ch.checked;save();draw()};li.append(ch)}
const b=btn('✕',()=>{borrar(a,x)});b.setAttribute('aria-label','Borrar');
const ed=btn('✎',()=>editar(li,x),'auto');ed.setAttribute('aria-label','Editar '+x.t);
li.append(el('span',x.t),el('b',a==='gastos'?'$'+num(x.v):x.v+' min'),ed,b);$('lista').append(li)});
vacio($('lista'),'Aún no hay registros.')}
function cuadro(){
const c=$('cuadro');c.textContent='';if(!d.horario.length){c.append(el('p','Aún no tienes clases.'));return}
const base=n=>n.replace('Ayudantía ',''),ramos=[...new Set(d.horario.map(x=>base(x.n)))],col=['#1d5fa8','#1f7a55','#9c3f46','#7a52b3','#8a6a16','#146c74','#a04d1f'];
const t=el('table'),h=el('tr');h.append(el('th'));for(const n of DIAS.slice(0,5+(d.horario.some(x=>x.d===5)?1:0)))h.append(el('th',n.slice(0,3)));t.append(h);
for(const ini of [...new Set(d.horario.map(x=>x.i))].sort()){const tr=el('tr');tr.append(el('th',ini));
for(let i=0;i<h.children.length-1;i++){const td=el('td');for(const x of d.horario.filter(x=>x.d===i&&x.i===ini)){const b=el('div',(x.n.startsWith('Ayudantía ')?'Ayud. ':'')+base(x.n)+(x.s?', '+x.s:''));td.style.background=col[ramos.indexOf(base(x.n))%col.length];td.append(b)}tr.append(td)}t.append(tr)}
c.append(t)}
function horario(){
cuadro();
$('semana').textContent='';
DIAS.forEach((n,i)=>{const l=d.horario.filter(c=>c.d===i).sort((x,y)=>x.i.localeCompare(y.i));if(!l.length)return;
const box=el('section',null,'box'),ul=el('ul');box.append(el('h2',n+(i===new Date().getDay()-1?' (hoy)':'')),ul);
for(const c of l){const li=el('li'),b=btn('✕',()=>{borrar('horario',c)});b.setAttribute('aria-label','Borrar '+c.n);li.append(el('span',c.i+' a '+c.f+', '+c.n+(c.s?' (sala '+c.s+')':'')),b);ul.append(li)}
$('semana').append(box)})}
let td;
function ofrecer(texto,revertir){$('deshacer-t').textContent=texto;$('deshacer').hidden=false;clearTimeout(td);td=setTimeout(()=>$('deshacer').hidden=true,7000);
$('deshacer-b').onclick=()=>{$('deshacer').hidden=true;revertir();save();draw()}}
const MAXCRONO=480;
const avisarTope=v=>{if(v>MAXCRONO)ofrecerAviso('Se guardaron '+MAXCRONO+' min, el máximo por sesión (marcaba '+v+')')};
const saldar=()=>{d.gastada=Math.min(d.gastada||0,todo().length)};
function borrar(k,x){const i=d[k].indexOf(x);if(i<0)return;d[k].splice(i,1);save();draw();ofrecer('Borrado',()=>{d[k].splice(i,0,x)})}
function racha(){const s=new Set([...d.estudio,...d.ejercicio].filter(x=>x.ok).concat(d.gastos).map(x=>x.f)),f=new Date(),k=()=>f.toLocaleDateString('sv');
if(!s.has(k()))f.setDate(f.getDate()-1);const fin=k();let n=0;while(s.has(k())){n++;f.setDate(f.getDate()-1)}return{n,fin}}
function premiarRacha(){const{n,fin}=racha();if(n&&n%7===0&&!(d.bonos||{})[fin]){d.bonos={...d.bonos,[fin]:50};save();ofrecerAviso('¡'+n+' días seguidos! +50 monedas')}}
function ofrecerAviso(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,3500)}
function insignia(i,mini){const L='EDCBAS'[i],o=el('div',null,'rango r'+L+(mini?' mini':''));o.setAttribute('role','img');o.setAttribute('aria-label','Rango '+L);o.append(el('b',L));if(!mini)o.append(el('small','RANGO'));return o}
const rangoDe=x=>{let n=1;while(x>=n*100){x-=n*100;n++}return Math.min(5,Math.floor((n-1)/5))};
function extras(){
const{n}=racha();$('racha').textContent='🔥 Racha de '+n+(n===1?' día':' días')+'. '+(n?'Bono de 50 monedas en '+(7-n%7)+(7-n%7===1?' día.':' días.'):'Anota algo hoy para encenderla.');
const otros=filas.filter(x=>x.id!==yo),juego=[{n:'Tú',m:d.estudio.filter(x=>x.ok&&x.f===hoy()).reduce((s,x)=>s+x.v,0)},...otros.map(x=>({n:String(x.n).slice(0,30),m:x.dia===hoy()?Number(x.he)||0:0}))].sort((a,b)=>b.m-a.m);
$('retoh').textContent='';for(const p of juego){const li=el('li');li.append(el('span',(p.m&&p.m===juego[0].m?'👑 ':'')+p.n),el('b',p.m+' min'));$('retoh').append(li)}
const pr=[d.reto,...otros.map(x=>x.pr)].filter(Boolean).sort((a,b)=>b.t-a.t)[0];$('premio-t').textContent=pr?'Premio: '+String(pr.x).slice(0,60):'Todavía no hay premio.';
const suma=k=>d[k].filter(x=>x.ok).reduce((s,x)=>s+x.v,0);
$('logros').textContent='';for(const[t,v,m]of[['Primeros pasos: 100 XP',total(),100],['Cazador constante: racha de 7 días',n,7],['Ratón de biblioteca: 10 horas de estudio',suma('estudio'),600],['En forma: 10 horas de entreno',suma('ejercicio'),600],['Cazamonstruos: vencer 5 enemigos',d.etapa||0,5],['Leyenda: 5.000 XP',total(),5000]]){const li=el('li');li.append(el('span',(v>=m?'🏅 ':'🔒 ')+t),el('b',Math.min(v,m)+'/'+m));$('logros').append(li)}}
function monedas(){return Math.max(0,total()+Object.values(d.bonos||{}).reduce((s,v)=>s+v,0)+(d.botin||0)-d.canje.reduce((s,x)=>s+x.c,0))}
const aportes=()=>d.canje.reduce((m,x)=>{if(x.meta)m[x.meta]=(m[x.meta]||0)+x.c;return m},{});
function premios(){
const m=monedas(),mios=aportes(),otros=filas.filter(x=>x.id!==yo);$('monedas').textContent=num(m)+' monedas';$('premios').textContent='';$('canjes').textContent='';
const ajenos=otros.flatMap(f=>(Array.isArray(f.pc)?f.pc:[]).map(x=>({id:String(x.id),t:String(x.t).slice(0,60),c:Math.max(1,Number(x.c)||1),tipo:x.tipo,de:String(f.n).slice(0,30)})));
const gastar=(n,aviso)=>{d.canje.unshift(n);save();draw();ofrecer(aviso,()=>{d.canje=d.canje.filter(y=>y.id!==n.id)})};
for(const x of [...d.premios,...ajenos]){const li=el('li'),nota=x.de?' (de '+x.de+')':x.tipo?' (compartido)':'';li.style.flexWrap='wrap';
if(x.tipo==='meta'){const junto=(mios[x.id]||0)+otros.reduce((s,f)=>s+(Number((f.ap||{})[x.id])||0),0),falta=Math.max(0,x.c-junto);
li.append(el('span','🤝 '+x.t+nota+': '+(falta?num(junto)+' de '+num(x.c):'¡conseguido!')));
const paso=Math.min(20,falta,m);if(falta){const b=btn('Aportar '+(paso||20),()=>gastar({t:'Aporte: '+x.t,c:paso,f:hoy(),meta:x.id},'Aportaste '+paso+' monedas'),'auto main');b.disabled=!paso;li.append(b)}
if(!x.de&&(!junto||!falta))li.append(quitar(x))}
else{const c=btn('Canjear '+x.c,()=>gastar({t:x.t,c:x.c,f:hoy()},'Canjeaste: '+x.t),'auto main');c.disabled=m<x.c;li.append(el('span',x.t+nota),c);if(!x.de)li.append(quitar(x))}
$('premios').append(li)}
for(const x of d.canje.slice(0,10)){const li=el('li');li.append(el('span',x.t),el('b',x.f));$('canjes').append(li)}
vacio($('canjes'),'Todavía no canjeas nada.')}
function quitar(x){const b=btn('✕',()=>borrar('premios',x));b.setAttribute('aria-label','Borrar '+x.t);return b}
let antes=null,tt,mio=null,yo=null,enviado='',cola=Promise.resolve();
const lunes=(i=0)=>{const f=new Date();f.setDate(f.getDate()-(f.getDay()+6)%7-7*i);return f.toLocaleDateString('sv')};
function sube(){
if(!mio||!d.unido||!(d.nombre||'').trim())return;
const t=todo(),entre=(a,b)=>t.filter(o=>o.x.f>=a&&(!b||o.x.f<b)).reduce((s,o)=>s+o.xp,0),hist={};
for(let i=1;i<=4;i++)hist[lunes(i)]=entre(lunes(i),lunes(i-1));
const v={n:d.nombre.trim().slice(0,30),av:d.av||0,dia:hoy(),he:d.estudio.filter(x=>x.ok&&x.f===hoy()).reduce((s,x)=>s+x.v,0),an:d.animo||null,pr:d.reto||null,f:d.foto||'',pc:d.premios.filter(x=>x.tipo).map(x=>({id:x.id,t:x.t,c:x.c,tipo:x.tipo})),ap:aportes(),msg:d.msg||null,pet:d.perro?{n:d.perro,t:d.perroT||0}:null,mi:misiones(),g:d.gremio||'',sem:lunes(),xp:entre(lunes()),tot:total(),est:d.estudio.filter(x=>x.ok&&x.f>=lunes()).reduce((s,x)=>s+x.v,0),hist},j=JSON.stringify(v);
if(j===enviado)return;enviado=j;
cola=cola.then(()=>mio.set(v)).catch(()=>{enviado='';$('duelo-estado').textContent='No se pudo guardar tu puntaje. Revisa las reglas de Firebase.'})}
function equipo(){
$('equipo').hidden=!filas.length;if(!filas.length)return;
const sem=filas.filter(x=>x.sem===lunes()),vida=500*Math.max(2,filas.length),dano=sem.reduce((s,x)=>s+(Number(x.xp)||0),0),est=sem.reduce((s,x)=>s+(Number(x.est)||0),0);
$('jefedib').innerHTML=dibujoJefe(Math.floor(Date.parse(lunes())/6048e5)%5);$('jefe').max=vida;$('jefe').value=Math.max(0,vida-dano);
$('jefe-t').textContent=dano>=vida?'¡Jefe de la semana derrotado! Premio: 50 monedas para cada uno que aportó.':'Jefe de la semana: le quedan '+num(vida-dano)+' de '+num(vida)+' de vida. Cada XP de ambos le pega.';
const meta=300*Math.max(2,filas.length);$('mision').max=meta;$('mision').value=Math.min(meta,est);$('mision-t').textContent='Misión conjunta: '+num(est)+' de '+num(meta)+' min de estudio'+(est>=meta?', ¡cumplida!':'.');
$('semanas').textContent='';
for(let i=1;i<=4;i++){const k=lunes(i),p=filas.map(x=>({n:String(x.n).slice(0,30),xp:Number((x.hist||{})[k])||0})).sort((a,b)=>b.xp-a.xp);if(!p[0].xp)continue;const li=el('li');li.append(el('span','Semana del '+k),el('b',p[1]&&p[1].xp===p[0].xp?'Empate, '+p[0].xp+' XP':p[0].n+', '+p[0].xp+' XP'));$('semanas').append(li)}
vacio($('semanas'),'Todavía no hay semanas terminadas.');
if(dano>=vida&&d.unido&&d.jefe!==lunes()&&sem.some(x=>x.id===yo&&x.xp>0)){d.jefe=lunes();d.botin=(d.botin||0)+50;save()}}
const MON=[['Baba de la Flojera','#4fdca4'],['Duende del Celular','#ffb347'],['Espectro del Desvelo','#8ab4ff'],['Gólem del Certamen','#b0a18f'],['Dragón del Examen Final','#ff6b6b']];
function datos(){
let x=total(),n=1;while(x>=n*100){x-=n*100;n++}
const sem=new Date();sem.setDate(sem.getDate()-6);const ini=sem.toLocaleDateString('sv');
const min=k=>d[k].filter(o=>o.ok&&o.f>=ini).reduce((t,o)=>t+o.v,0);
return{vida:80+n*10+d.p.v*8,golpe:Math.round(10+n*2+d.p.f*2+min('ejercicio')/20),magia:Math.round(18+n*3+d.p.i*3+min('estudio')/20),cura:30+d.p.v*5}}
function lucha(){
if(d.pelea&&d.pelea.et!==(d.etapa||0))delete d.pelea;
const pe=d.pelea,et=d.etapa||0,[nom,col]=MON[et%5],max=60+et*35,yo=datos();
const energia=Math.max(0,todo().length-(d.gastada||0));
$('en').textContent=nom+', nivel '+(et+1);
$('edib').innerHTML=dibujoJefe(et);
$('yodib').innerHTML=cara(d.av);if(d.foto)$('yodib').replaceChildren(retrato(d.foto,72));
const ev=pe?pe.e:max,yv=pe?pe.y:yo.vida;
$('ev').max=max;$('ev').value=ev;$('evt').textContent=ev+' / '+max;$('yv').max=yo.vida;$('yv').value=yv;$('yvt').textContent=yv+' / '+yo.vida;
$('acc').textContent='';
if(!pe){const b=btn('Pelear (energía: '+energia+')',()=>{d.gastada=(d.gastada||0)+1;d.pelea={et,e:max,y:yo.vida,h:2,c:1};save();$('pelea').textContent='¡Comienza el combate!';draw()},'main w');b.disabled=!energia;$('acc').append(b);return}
const turno=(dano,cura,txt)=>{
if(dano){const j=$('edib');j.classList.remove('golpe');void j.offsetWidth;j.classList.add('golpe')}
pe.e=Math.max(0,pe.e-dano);pe.y=Math.min(yo.vida,pe.y+cura);
if(!pe.e){const premio=20+et*5;d.etapa=et+1;const cofre=5+Math.floor(Math.random()*26);d.botin=(d.botin||0)+premio+cofre;delete d.pelea;save();$('pelea').textContent='¡Venciste a '+nom+'! Ganas '+premio+' monedas y el cofre trae '+cofre+' más.';draw();vibrar([60,40,120]);flota('🎁 +'+cofre);return}
const golpe=Math.round((6+et*4)*(.8+Math.random()*.4));pe.y=Math.max(0,pe.y-golpe);
$('pelea').textContent=txt+' El enemigo te quita '+golpe+'.';
if(!pe.y){delete d.pelea;$('pelea').textContent='Te derrotaron. Completa más tareas, reparte puntos y vuelve.'}
save();draw();if(dano){flota('-'+dano);vibrar(40)}};
const g=btn('Golpe',()=>{const v=Math.round(yo.golpe*(.8+Math.random()*.4));turno(v,0,'Pegas '+v+'.')},'main w');
const h=btn('Hechizo ('+pe.h+')',()=>{pe.h--;turno(yo.magia,0,'Tu hechizo hace '+yo.magia+'.')},'');
const c=btn('Curar ('+pe.c+')',()=>{pe.c--;turno(0,yo.cura,'Recuperas vida.')},'');
h.disabled=!pe.h;c.disabled=!pe.c;$('acc').append(g,h,c)}
let nivelGasto=null;
function avisoGasto(){const n=!d.tope?0:mes()>d.tope?2:mes()>=d.tope*.8?1:0;
if(nivelGasto!==null&&n>nivelGasto)setTimeout(()=>ofrecerAviso(n===2?'🚨 Te pasaste del presupuesto del mes':'⚠️ Ya usaste el 80% del presupuesto'),50);nivelGasto=n}
function proxima(){const c=$('prox');c.textContent='';c.hidden=!d.horario.length;if(c.hidden)return;
const ahora=new Date(),h=ahora.toTimeString().slice(0,5),dh=(ahora.getDay()+6)%7;
for(let k=0;k<8;k++){const dia=(dh+k)%7,x=d.horario.filter(x=>x.d===dia&&(k||x.f>h)).sort((p,q)=>p.i.localeCompare(q.i))[0];if(!x)continue;
c.append(el('h2',k===0&&x.i<=h?'Clase en curso':'Próxima clase'),el('p',x.n+' · '+(k===0?'hoy':k===1?'mañana':DIAS[dia])+' '+x.i+(x.s?' · Sala '+x.s:'')));return}}
function rutinas(){const c=$('rutinas');c.textContent='';const l=d.series||[];
for(const r of [...new Set(l.map(x=>x.r))]){c.append(el('h3',r));const u=el('ul');
for(const t of [...new Set(l.filter(x=>x.r===r).map(x=>x.t))]){const h=l.filter(x=>x.r===r&&x.t===t),x=h[0],p=h[1],li=el('li');li.style.flexWrap='wrap';
const dif=p?x.k-p.k:0,q=btn('✕',()=>borrar('series',x),'auto');q.setAttribute('aria-label','Borrar último registro de '+t);
const rep=btn('Anotar',()=>{$('rt-r').value=r;$('rt-e').value=t;$('rt-s').value=x.s;$('rt-n').value=x.n;$('rt-k').value=x.k;$('rt-k').focus()},'auto');
li.append(el('span',t),el('b',x.s+'×'+x.n+' · '+x.k+' kg'+(dif>0?' ▲ +'+dif:dif<0?' ▼ '+dif:'')),rep,q);
if(p){const a=el('small','Antes: '+h.slice(1,4).map(y=>y.k+' kg ('+y.f.slice(8)+'/'+y.f.slice(5,7)+')').join(', '));a.style.width='100%';li.append(a)}u.append(li)}
c.append(u)}
vacio(c,'Guarda tu primer ejercicio para ver el avance.')}
$('frt').onsubmit=e=>{e.preventDefault();const r=$('rt-r').value.trim(),t=$('rt-e').value.trim();if(!r||!t)return;d.series=d.series||[];d.series.unshift({r,t,s:+$('rt-s').value,n:+$('rt-n').value,k:+$('rt-k').value,f:hoy()});save();$('rt-e').value=$('rt-s').value=$('rt-n').value=$('rt-k').value='';draw()};
function draw(){
avisoGasto();proxima();mascota();
premiarRacha();
sube();
const xt=total();if(antes!==null&&xt>antes){$('toast').textContent='+'+(xt-antes)+' XP';$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,1600)}antes=xt;
const v=R[a]?'reg':a;
for(const k of ['inicio','reg','horario','lucha','premios','mas'])$('v-'+k).hidden=k!==v;
$('titulo').textContent=V[a];$('titulo').prepend(ico(a));
[...$('nav').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===(EXTRA.includes(a)?'mas':a)));
(R[a]?registro:{inicio,horario,lucha,premios,mas:()=>{}}[a])()}
function ir(k){a=k;$('f').reset();draw();scrollTo(0,0)}
for(const k of EXTRA){const b=btn(V[k],()=>ir(k),'box');b.prepend(ico(k));b.style.cssText='display:block;text-align:left;font-size:1.1rem;padding:1.2rem';$('v-mas').append(b)}
for(const k of ['inicio','estudio','ejercicio','lucha','mas']){const b=btn(V[k],()=>ir(k),'');b.dataset.k=k;b.replaceChildren(el('span',V[k]));const g=ico(k);g.style.cssText='display:block;height:22px;margin:0 auto';b.prepend(g);$('nav').append(b)}
DIAS.forEach((n,i)=>$('hd').add(new Option(n,i)));
$('fecha').textContent=new Date().toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'});
let tn;$('nombre').value=d.nombre||'';$('nombre').oninput=()=>{d.nombre=$('nombre').value;save();clearTimeout(tn);tn=setTimeout(sube,800)};
$('avatar').onclick=()=>{d.av=((d.av||0)+1)%AV.length;save();draw()};
function retrato(src,t){const im=document.createElement('img');im.src=src;im.alt='';im.width=im.height=t;im.style.cssText='display:block;object-fit:cover;border-radius:12px;width:'+t+'px;height:'+t+'px';return im}
$('subir').onclick=()=>$('archivo').click();
$('archivo').onchange=()=>{const file=$('archivo').files[0];if(!file)return;$('fe').textContent='';const url=URL.createObjectURL(file),im=new Image();
im.onload=()=>{const l=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.imageSmoothingQuality='high';x.drawImage(im,(im.naturalWidth-l)/2,(im.naturalHeight-l)/2,l,l,0,0,256,256);d.foto=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(url);$('archivo').value='';save();draw()};
im.onerror=()=>{URL.revokeObjectURL(url);$('archivo').value='';$('fe').textContent='No pude abrir esa imagen. Prueba con una JPG o PNG.'};
im.src=url};
const cerrarReinicio=()=>{$('r1').hidden=false;$('r2').hidden=true;$('rt').value='';$('r3').disabled=true};
$('r1').onclick=()=>{$('r1').hidden=true;$('r2').hidden=false};
$('r4').onclick=cerrarReinicio;
$('rt').oninput=()=>$('r3').disabled=$('rt').value.trim().toUpperCase()!=='REINICIAR';
$('r3').onclick=()=>{Object.assign(d,{estudio:[],ejercicio:[],gastos:[],canje:[],series:[],p:{f:0,i:0,v:0},botin:0,gastada:0,etapa:0,niv:1,bonos:{},salud:{}});
for(const k of ['pelea','jefe','crono','cronoE'])delete d[k];
antes=0;save();cerrarReinicio();draw();ofrecerAviso('Progreso reiniciado')};
$('sinfoto').onclick=()=>{delete d.foto;save();draw()};
const entrenar=(v,c)=>{saldar();d.ejercicio.unshift({t:$('tipo').value,v,f:hoy(),ok:true,...(c&&{c:1})});save();draw()};
for(const v of [15,30,45,60])$('rapido').append(btn(v+' min',()=>entrenar(v),''));
const reloj=()=>{const s=d.crono?Math.floor((Date.now()-d.crono)/1000):0;$('reloj').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');$('crono').textContent=d.crono?'Terminar y guardar':'Empezar'};
$('crono').onclick=()=>{if(d.crono){const v=Math.round((Date.now()-d.crono)/60000);delete d.crono;save();if(v>0){entrenar(Math.min(v,MAXCRONO),1);avisarTope(v)}}else{d.crono=Date.now();save()}reloj()};
setInterval(reloj,1000);reloj();
const relojE=()=>{const s=d.cronoE?Math.floor((Date.now()-d.cronoE.ini)/1000):0;$('relojE').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');$('cronoE').textContent=d.cronoE?'Terminar y guardar':'Empezar'};
$('cronoE').onclick=()=>{if(d.cronoE){const v=Math.round((Date.now()-d.cronoE.ini)/60000),t=d.cronoE.ramo;delete d.cronoE;if(v>0){saldar();d.estudio.unshift({t,v:Math.min(v,MAXCRONO),f:hoy(),ok:true,c:1})}save();draw();relojE();avisarTope(v);return}else d.cronoE={ini:Date.now(),ramo:$('ramo').value};save();draw();relojE()};
setInterval(relojE,1000);relojE();
$('tope').onchange=()=>{d.tope=+$('tope').value;save();draw()};
for(const k of ['pasos','km','kcal'])$(k).onchange=()=>{d.salud=d.salud||{};d.salud[hoy()]={...d.salud[hoy()],[k]:+$(k).value};save()};
$('f').onsubmit=e=>{e.preventDefault();const t=$('texto').value.trim();if(!t)return;saldar();d[a].unshift({t,v:+$('num').value,f:hoy(),ok:false,...(a==='gastos'&&{cat:$('cat').value})});save();e.target.reset();draw()};
$('fr').onsubmit=e=>{e.preventDefault();const x=$('premio').value.trim();if(!x)return;d.reto={x,t:Date.now()};save();e.target.reset();draw()};
$('fp').onsubmit=e=>{e.preventDefault();const t=$('pn').value.trim();if(!t)return;d.premios.push({t,c:+$('pc').value,...($('ptipo').value&&{tipo:$('ptipo').value})});save();e.target.reset();draw()};
$('fh').onsubmit=e=>{e.preventDefault();const n=$('hn').value.trim(),i=$('hi').value,f=$('hf').value,dia=+$('hd').value;if(!n)return;
if(f<=i){$('he').textContent='La hora de término debe ser después del inicio.';return}
const choca=d.horario.find(c=>c.d===dia&&i<c.f&&f>c.i);$('he').textContent=choca?'Ojo: choca con '+choca.n+'.':'';
d.horario.push({n,d:dia,i,f,s:$('hs').value.trim()});save();draw();$('hn').value=$('hs').value=''};
for(const o of $('cat').options)$('qc').add(new Option(o.value));
const qmodo=()=>{const g=$('qk').value==='gastos';$('qc').hidden=!g;$('qv').placeholder=g?'Monto $':'Minutos'};
$('qk').onchange=qmodo;$('qx').onclick=()=>$('rapida').close();
$('mas').onclick=()=>{$('fq').reset();if(R[a])$('qk').value=a;qmodo();$('rapida').showModal()};
$('fq').onsubmit=e=>{e.preventDefault();const k=$('qk').value,t=$('qt').value.trim();if(!t)return;saldar();d[k].unshift({t,v:+$('qv').value,f:hoy(),ok:k!=='gastos',...(k==='gastos'&&{cat:$('qc').value})});save();$('rapida').close();draw()};
const DEF={USM:'img/usm.webp',UDP:'img/udp.webp'};
for(const g of ['USM','UDP']){const im=el('img');im.src=DEF[g];im.alt='Escudo del Gremio '+g;im.style.cssText='display:block;margin:0 auto .4rem;width:100%;max-width:9.5rem;height:8.5rem;object-fit:contain';$('esc'+g).replaceChildren(im)}
const tema=()=>{document.documentElement.dataset.pal=d.tema||'morado';[...$('paletas').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===(d.tema||'morado')))};
for(const[p,c]of[['morado','#b58cff'],['azul','#4cc3ff'],['verde','#4fdca4'],['rosa','#ff8ac2'],['amarillo','#ffd43b']]){const b=btn('',()=>{d.tema=p;save();tema()},'');b.dataset.p=p;b.style.background=c;b.setAttribute('aria-label','Color '+p);$('paletas').append(b)}
tema();
draw();
const cargar=m=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://www.gstatic.com/firebasejs/13.5.0/firebase-'+m+'-compat.js';s.onload=ok;s.onerror=()=>no(Error('sin conexión'));document.head.append(s)});
async function conectar(aviso){
const c=window.FIREBASE_CONFIG;
if(!c||c.apiKey==='PEGA_AQUI'){aviso('Falta pegar tus datos de Firebase en firebase-config.js.');return}
for(const m of ['app','auth','firestore'])await cargar(m);
firebase.initializeApp(c);
const auth=firebase.auth();auth.languageCode='es';
$('olvide').onclick=async()=>{const m=$('correo').value.trim();if(!m){aviso('Escribe tu correo primero.');return}try{await auth.sendPasswordResetEmail(m);aviso('Si el correo está registrado, te llegará un enlace. Revisa también spam.')}catch(e){aviso('No se pudo enviar el correo.')}};
$('login').onsubmit=async ev=>{ev.preventDefault();aviso('Entrando…');try{await auth.signInWithEmailAndPassword($('correo').value.trim(),$('clave').value)}catch(e){aviso(e.code==='auth/network-request-failed'?'Sin conexión.':e.code==='auth/too-many-requests'?'Demasiados intentos. Espera un momento.':'No pude entrar. Revisa correo y contraseña.')}};
const u=await new Promise(ok=>{const off=auth.onAuthStateChanged(u=>{if(u){off();ok(u)}else{$('login').hidden=false;aviso('Entra para sincronizar con tu pareja.')}})});
$('login').hidden=true;$('clave').value='';
if(d.uid&&d.uid!==u.uid){try{localStorage.setItem('plan-'+d.uid,localStorage.getItem('plan'));localStorage.removeItem('plan')}catch(e){}location.reload();return}
d.uid=u.uid;local();
$('salir').hidden=false;$('salir').onclick=async()=>{enviar();await Promise.race([colaP,new Promise(r=>setTimeout(r,3000))]);await auth.signOut();location.reload()};
return{db:firebase.firestore(),id:u.uid}}
(async()=>{
const aviso=t=>$('duelo-estado').textContent=t;
try{
const con=await conectar(aviso);if(!con)return;
const{db,id}=con;
const ref=db.doc('data/users/'+id+'/plan'),clave='plan-base-'+id;
let base=null,ultimo='';try{base=JSON.parse(localStorage.getItem(clave))}catch(e){}
const sinc=async()=>{let mio0,fin;
await db.runTransaction(async tx=>{const s=await tx.get(ref),r=s.exists?marcar(JSON.parse(s.data().j)):null;mio0=JSON.parse(JSON.stringify(d));
if(!r)fin=mio0;else if(base)fin=unir(base,mio0,r);else fin=!mio0.sync||s.data().t>(mio0.t||0)?r:mio0;
fin={...fin,sync:1,uid:id};if(!r||!igual(fin,r)){const j=JSON.stringify(fin);tx.set(ref,{t:Date.now(),j});ultimo=j}else ultimo=s.data().j});
if(!base&&!mio0.sync)try{localStorage.setItem('plan-antes',JSON.stringify(mio0))}catch(e){}
const nuevo=JSON.parse(JSON.stringify(unir(mio0,d,fin))),cambio=!igual(nuevo,d);base=fin;
for(const k of Object.keys(d))delete d[k];Object.assign(d,nuevo);for(const k of LISTAS)d[k]=d[k]||[];
local();try{localStorage.setItem(clave,JSON.stringify(base))}catch(e){}
if(cambio){if(document.activeElement!==$('nombre'))$('nombre').value=d.nombre||'';tema();draw()}};
await sinc();priv=sinc;estadoNube('Copia guardada en la nube.');if(pendiente)enviar();
ref.onSnapshot(s=>{if(!s.metadata.hasPendingWrites&&s.exists&&s.data().j!==ultimo)enviar()},()=>{});
addEventListener('online',nube);
if(!d.usm){try{const h=await db.doc('data/users/'+id+'/horario').get();if(h.exists){for(const c of h.data().clases)if(!d.horario.some(x=>x.d===c.d&&x.i===c.i))d.horario.push({...c});d.usm=1;save();draw()}}catch(e){}}
yo=id;mio=db.doc('ranking/'+id);
const previo=await mio.get();if(previo.exists&&previo.data().n&&!d.unido){d.unido=1;save()}
$('unir').hidden=!!d.unido;
$('unir').onclick=()=>{if(!(d.nombre||'').trim()){aviso('Primero escribe el nombre de tu héroe arriba.');$('nombre').focus();return}d.unido=1;save();sube();$('unir').hidden=true};
sube();
db.collection('ranking').onSnapshot(snap=>{
filas=snap.docs.map(x=>({...x.data(),id:x.id})).filter(x=>x.n);
const l=filas.map(x=>({...x,xp:x.sem===lunes()?Number(x.xp)||0:0})).sort((p,q)=>q.xp-p.xp);
$('duelo').textContent='';
l.forEach((x,i)=>{const li=el('li'),av=el('div');av.innerHTML=cara(x.av,40);av.firstChild.setAttribute('width',40);av.firstChild.setAttribute('height',40);if(String(x.f||'').startsWith('data:image/jpeg;base64,'))av.replaceChildren(retrato(x.f,40));
li.append(el('b',(i+1)+'°'),av,insignia(rangoDe(Number(x.tot)||0),true),el('span',String(x.n).slice(0,30)+(x.id===yo?' (tú)':'')+(x.g?' · Gremio '+String(x.g).slice(0,3):'')),el('b',x.xp+' XP'));if(x.id!==yo){const b=btn('💪',()=>{d.animo={para:x.id,t:Date.now()};save();sube();ofrecerAviso('Ánimo enviado')});b.setAttribute('aria-label','Enviar ánimo');li.append(b)}$('duelo').append(li)});
for(const x of filas)if(x.id!==yo&&x.an&&x.an.para===yo&&x.an.t>(d.animoVisto||0)){d.animoVisto=x.an.t;save();ofrecerAviso('💪 '+String(x.n).slice(0,30)+' te manda ánimo')}
aviso(l.length<2?'Todavía falta tu pareja.':'XP ganada desde el lunes.');
equipo();mascota();if(a==='inicio')inicio();if(a==='premios')premios()},e=>aviso('No pude cargar el ranking ('+e.code+'). Revisa las reglas de Firebase.'))
}catch(e){aviso('No pude conectar ('+(e.code||e.message)+').')}
})();

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

function vibrar(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function flota(t){const e=el('b',t,'flota');$('edib').append(e);setTimeout(()=>e.remove(),900)}
function festejar(){for(let i=0;i<30;i++){const c=el('i',null,'confeti');c.style.cssText='left:'+Math.random()*100+'%;background:hsl('+Math.random()*360+',90%,65%);animation-delay:'+Math.random()*.5+'s';$('up').append(c);setTimeout(()=>c.remove(),2500)}}
// Modo concentración: bloques de 25 min y 5 de descanso sobre el temporizador por ramo
let fase='',luz=null;
async function despierta(){try{luz=await navigator.wakeLock.request('screen')}catch(e){}}
function cerrarFoco(){$('modo').hidden=true;fase='';if(luz){luz.release().catch(()=>{});luz=null}}
function foco(){
if($('modo').hidden)return;if(!d.cronoE){cerrarFoco();return}
const s=Math.floor((Date.now()-d.cronoE.ini)/1000),p=s%1800,pausa=p>=1500,q=pausa?1800-p:1500-p,f=pausa?'descanso':'foco';
if(fase&&fase!==f)vibrar([200,100,200]);
if(fase!==f){fase=f;$('mjefe').innerHTML=dibujoJefe(Math.floor(s/1800)%5)}
$('mfase').textContent=pausa?'Jefe vencido. Descansa un poco.':'Concéntrate en '+d.cronoE.ramo;
$('mvida').value=pausa?0:q/15;
$('mreloj').textContent=String(Math.floor(q/60)).padStart(2,'0')+':'+String(q%60).padStart(2,'0')}
$('foco').onclick=()=>{if(!d.cronoE)$('cronoE').click();fase='';$('modo').hidden=false;despierta();foco()};
$('msal').onclick=cerrarFoco;
$('mfin').onclick=()=>{cerrarFoco();$('cronoE').click()};
setInterval(foco,1000);
addEventListener('visibilitychange',()=>{if(!document.hidden&&!$('modo').hidden)despierta()});

// El nombre de las pruebas depende del gremio (universidad)
function pruebas(ramos){
const tipos={USM:['Certamen','Control','Examen'],UDP:['Solemne','Control','Examen']}[d.gremio]||['Prueba','Control','Examen'];
$('pr-h').textContent={USM:'Próximos certámenes',UDP:'Solemnes y exámenes'}[d.gremio]||'Próximas pruebas';
for(const[id,l]of[['pr-r',ramos],['pr-t',tipos]]){const s=$(id),v=s.value;s.textContent='';for(const o of l)s.add(new Option(o));if(l.includes(v))s.value=v}
const u=$('pruebas');u.textContent='';
for(const x of (d.pruebas||[]).filter(x=>x.f>=hoy()).sort((a,b)=>a.f.localeCompare(b.f))){const n=Math.round((Date.parse(x.f)-Date.parse(hoy()))/864e5),li=el('li'),q=btn('✕',()=>borrar('pruebas',x),'auto');q.setAttribute('aria-label','Borrar '+x.t);
li.append(el('span',x.t+' · '+x.f.split('-').reverse().join('/')),el('b',n===0?'¡Hoy!':n===1?'Mañana':'En '+n+' días'),q);u.append(li)}
vacio(u,'No hay fechas anotadas.')}
$('fpr').onsubmit=e=>{e.preventDefault();const f=$('pr-f').value;if(!f)return;d.pruebas=d.pruebas||[];d.pruebas.push({t:$('pr-t').value+' de '+$('pr-r').value,f});save();$('pr-f').value='';draw()};
function editar(li,x){const k=a,t=el('input'),v=el('input');t.value=x.t;t.setAttribute('aria-label','Descripción');v.type='number';v.min=1;v.value=x.v;v.style.width='6rem';v.setAttribute('aria-label',k==='gastos'?'Monto':'Minutos');
// lo medido con cronómetro solo se puede bajar
if(x.c)v.max=x.v;
const g=btn('Guardar',()=>{if(!t.value.trim()||!v.checkValidity()||!(+v.value>0)){v.reportValidity&&v.reportValidity();return}x.t=t.value.trim();x.v=+v.value;save();draw()},'auto main');
li.style.flexWrap='wrap';li.replaceChildren(t,v,g,btn('Cancelar',()=>draw(),'auto'))}
if(a==='estudio')draw();

function misiones(){return(hecho('estudio')>=30)+(hecho('ejercicio')>=20)+d.gastos.some(x=>x.f===hoy())}
function pareja(){return filas.find(x=>x.id!==yo)}
function mascota(){const n=misiones(),p=pareja();
// el nombre compartido es el último que escribió cualquiera de los dos
const suyo=p&&p.pet,nombre=suyo&&(Number(suyo.t)||0)>(d.perroT||0)?String(suyo.n).slice(0,20):d.perro||'';
if(document.activeElement!==$('pnombre'))$('pnombre').value=nombre;
let t=['¡Guau! ¿Partimos con la primera misión?','¡Bien! Van 1 de 3 misiones.','¡Vamos! Solo falta una.','¡Guau guau! Cumpliste tus misiones 🎉'][n];
if(p){const s=p.dia===hoy()?Number(p.mi)||0:0;t=n===3&&s===3?'¡Guau guau! Los dos cumplieron hoy 🎉🎉':'Tú '+n+'/3 · '+String(p.n||'Pareja').slice(0,30)+' '+s+'/3'}
const m=p&&p.msg;
if(m&&m.t){t='💌 '+String(p.n||'Pareja').slice(0,30)+': '+String(m.t).slice(0,120)+' ('+new Date(Number(m.id)||0).toLocaleString('es-CL',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+')';
if((Number(m.id)||0)>(d.visto||0)){d.visto=Number(m.id);save();ofrecerAviso('💌 Tienes un mensaje nuevo')}}
$('pdice').textContent=t}
function enviarMsj(t){t=t.trim().slice(0,120);if(!t)return;d.msg={t,id:Date.now()};save();sube();$('mtexto').value='';$('msj').open=false;
ofrecerAviso(d.unido?'Mensaje guardado, le llegará al abrir la app 💌':'Para que le llegue, únete al duelo')}
for(const t of ['Te quiero ❤️','¡Tú puedes! 💪','¿Estudiamos? 📚','Te extraño 🥺'])$('rapidos').append(btn(t,()=>enviarMsj(t),'auto'));
$('fmsj').onsubmit=e=>{e.preventDefault();enviarMsj($('mtexto').value)};
$('pnombre').oninput=e=>{d.perro=e.target.value;d.perroT=Date.now();save()};
$('perro').onclick=()=>{const p=$('perro');p.classList.remove('salta');void p.offsetWidth;p.classList.add('salta');vibrar(30);$('pdice').textContent='❤️ '+($('pnombre').value||'Tu mascota')+' mueve la cola.'};
mascota();
