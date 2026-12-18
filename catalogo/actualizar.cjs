#!/usr/bin/env node
// Node 20+. El índice y el museo comparten coleccion.json.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const root = path.dirname(__dirname);
const site = 'https://davidhurtadoai.github.io/Explorations/';
const {temas,formatos,seleccion,obras} = JSON.parse(fs.readFileSync(path.join(__dirname,'coleccion.json'),'utf8'));
const index = path.join(root,'README.md');
const original = new Set(fs.readdirSync(root));
const ids = new Map(), files = new Set(), urls = new Set();
const image = x => path.join(__dirname,x.id+'.webp');
const url = x => site+encodeURIComponent(x.archivo.replace(/\.md$/,'.html'));
const source = x => x.fuente || (x.archivo.endsWith('.md') ? x.archivo : '');
const validDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const h = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const date = s => {
  const [y,m,d]=s.split('-');
  return Number(d)+' '+('ene feb mar abr may jun jul ago sep oct nov dic'.split(' ')[m-1])+' '+y;
};
function validate(){
  assert(obras.length && new Set(formatos).size===formatos.length,'Comprueba los formatos y las obras');
  for(const x of obras){
    const {id,archivo,tema,formato,alta,revision}=x;
    assert(/^p\d{2,}$/.test(id) && !ids.has(id),'Identificador inválido o duplicado '+id);
    assert(/\.(html|md)$/.test(archivo) && original.has(archivo) && archivo!=='index.html','Archivo no encontrado o incorrecto '+archivo);
    assert(!files.has(archivo) && !urls.has(url(x)),'Destino duplicado '+archivo);
    assert(!source(x) || original.has(source(x)),'Falta la fuente de '+id);
    assert(Object.hasOwn(temas,tema) && formatos.includes(formato),'Clasificación inválida '+id);
    for(const k of ['titulo','descripcion','claves'])assert(typeof x[k]==='string' && x[k].trim(),'Falta '+k+' en '+id);
    assert(validDate(alta) && validDate(revision) && alta<=revision,'Revisa las fechas de '+id);
    ids.set(id,x);files.add(archivo);urls.add(url(x));
  }
  for(const name of original)if(/\.html$/i.test(name) && name!=='index.html')assert(files.has(name),'Sin catalogar '+name);
  assert(new Set(seleccion).size===seleccion.length && seleccion.every(k=>ids.has(k)),'Selección incorrecta');
  for(const name of ['museo.js','museo.css','simbolo.svg','inter.woff2','OFL.txt','ACTUALIZAR.md'])
    assert(fs.existsSync(path.join(__dirname,name)),'Falta '+name);
  assert(original.has('index.html'),'Falta la portada');
}
function validateImages(){
  for(const x of obras){
    assert(fs.existsSync(image(x)),'Falta la miniatura de '+x.id);
    const buf=fs.readFileSync(image(x));
    assert(buf.length>1200 && buf.toString('ascii',8,12)==='WEBP','Revisa la miniatura de '+x.id);
    if(buf.toString('ascii',12,16)==='VP8 '){
      assert(buf.readUInt16LE(26)===960 && buf.readUInt16LE(28)===540,'Se esperan 960 × 540 en '+x.id);
    }
  }
}
// La captura solo se ejecuta al pedirla. Cada página usa un contexto de navegador limpio.
async function capture(filter){
  const list=filter==='pendientes'?obras.filter(x=>!fs.existsSync(image(x))):filter.split(',').map(k=>{
    assert(ids.has(k),'Identificador desconocido '+k);
    return ids.get(k);
  });
  if(!list.length)return;
  const {chromium}=require('playwright'),sharp=require('sharp');
  const browser=await chromium.launch({channel:process.env.CANAL || undefined,args:['--mute-audio']});
  try {
    for(const x of list){
      const width=x.ancho || 1280;
      const page=await browser.newPage({viewport:{width,height:Math.round(width*9/16)},serviceWorkers:'block',locale:'es-ES'});
      page.setDefaultTimeout(15000);
      try{
        const errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        const href=x.archivo.endsWith('.md')?url(x):pathToFileURL(path.join(root,x.archivo)).href;
        const response=await page.goto(href,{waitUntil:'domcontentloaded',timeout:30000});
        if(response && !response.ok())throw Error('HTTP '+response.status()+' en '+href);
        if(x.pulsar)await page.locator(x.pulsar).first().click();
        if(x.tecla)await page.keyboard.press(x.tecla);
        for(const [a,b] of x.clics || [])await page.mouse.click(a,b);
        await page.mouse.move(1,1);
        await page.waitForTimeout(x.espera ?? 1200);
        const capture=await page.screenshot({timeout:30000});
        if(errors.length)throw Error('Error de la página '+x.id+' · '+errors[0]);
        const out=await sharp(capture).resize(960,540).webp({quality:86}).toBuffer();
        assert(out.length>1200,'Captura vacía de '+x.id);
        fs.writeFileSync(image(x),out);
        console.log('Revisar visualmente',x.id,x.titulo);
      }finally{await page.close()}
    }
  }finally{await browser.close()}
}
const anchor = name => '#'+encodeURIComponent(name.toLowerCase().replace(/[^\p{L}\d -]/gu,'').replaceAll(' ','-'));
const link = (text,target) => '['+text+']('+target+')';
const catalog = (params={}) => site+'#'+new URLSearchParams({vista:'catalogo',...params});
function cards(list,short=false){
  const out=['<table>'];
  for(let i=0;i<list.length;i+=3){
    out.push('<tr>');
    for(let j=0;j<3;j++){
      const x=list[i+j];
      if(!x){out.push('<td width="33%"></td>');continue}
      const revised=x.revision===x.alta?'':' · Rev. '+date(x.revision);
      const md=source(x)?' · <a href="./'+encodeURIComponent(source(x))+'">Markdown</a>':'';
      out.push('<td width="33%" valign="top">',
        '<a href="'+url(x)+'"><img src="./catalogo/'+x.id+'.webp" width="320" alt="'+h(x.titulo)+'"><br><strong>'+h(x.titulo)+'</strong></a><br>',
        '<sub>'+date(x.alta)+revised+' · '+h(x.formato)+md+'</sub>'+(short?'':'<br>'+h(x.descripcion)),
        '</td>');
    }
    out.push('</tr>');
  }
  return out.concat('</table>').join('\n');
}
function generate(){
  const sorted=[...obras].sort((a,b)=>b.alta.localeCompare(a.alta));
  const groups=Object.entries(temas).map(([id,name])=>({id,name,items:sorted.filter(x=>x.tema===id)})).filter(b=>b.items.length);
  const links=groups.map(g=>link(g.name,anchor(g.name))).join(' · ');
  const matrix=[
    '| Temática | '+formatos.map(f=>link(f,catalog({formato:f}))).join(' | ')+' | Total |',
    '| :-- | '+formatos.map(()=>':--:').join(' | ')+' | --: |'
  ];
  for(const g of groups){
    const values=formatos.map(formato=>{
      const n=g.items.filter(x=>x.formato===formato).length;
      return n?link(n,catalog({tema:g.id,formato})):'·';
    });
    matrix.push('| '+link(g.name,anchor(g.name))+' | '+values.join(' | ')+' | **'+link(g.items.length,catalog({tema:g.id}))+'** |');
  }
  matrix.push('| **Total** | '+formatos.map(formato=>link(obras.filter(x=>x.formato===formato).length,catalog({formato}))).join(' | ')+' | **'+obras.length+'** |');
  const blocks=[
    '# Explorations',
    '<!-- Generado por catalogo/actualizar.cjs. Edita catalogo/coleccion.json. -->',
    '*Explorations on AI, nothing too techie.*',
    '**'+link('Entrar en el museo 3D ↗',site)+'**　 · 　'+link('Buscar en el catálogo',catalog())+'　 · 　'+link('Explorar por temática',site+'#por=tema')+'　 · 　'+link('Por formato',site+'#por=formato'),
    '**'+obras.length+' obras** de David Hurtado · '+groups.length+' temáticas · '+formatos.length+' formatos. Las miniaturas abren las páginas interactivas.',
    links,
    '## Últimas incorporaciones',
    cards(sorted.slice(0,3)),
    link('Últimos 30 días',catalog({periodo:'nuevo'}))+' · '+link('Últimas actualizaciones',catalog({orden:'revision'}))+' · '+link('Desde el principio',site+'#orden=antigua')+' · '+link('Índice alfabético',catalog({orden:'az'})),
    'La primera fecha indica cuándo se publicó la obra en GitHub. «Rev.» señala la última modificación. El museo marca las incorporaciones como **nuevas** durante 30 días.',
    '## Mapa de la colección',
    'Elige una temática para saltar a su sección. Cada cifra abre el catálogo con los filtros de esa fila y columna.',
    matrix.join('\n'),
    '## Selección',
    cards(seleccion.map(k=>ids.get(k)),true),
    link('Recorrer la selección en 3D →',site+'#por=seleccion')
  ];
  for(const {id,name,items} of groups){
    blocks.push('## '+name,link('Ver en el museo',site+'#tema='+id)+' · '+link('Volver al mapa','#mapa-de-la-colecci%C3%B3n'),cards(items));
  }
  blocks.push('## Cómo usarlas',
    'Abre una miniatura para ir a la obra. En el museo, desliza el dedo o usa las flechas del teclado. Pulsa **/** para buscar y elige el mes en la línea inferior. El corazón guarda obras en este navegador. El botón de enlace copia la dirección de la ficha con sus filtros.',
    'También puedes incrustar las páginas en Obsidian o en otra web con un iframe.',
    '~~~html\n<iframe title="Outlook Calendar Tetris" src="'+site+'outlook-tetris.html" width="600" height="810" style="border:none"></iframe>\n~~~',
    '[Prompt e instrucciones para añadir obras](./catalogo/ACTUALIZAR.md) · [Datos del catálogo](./catalogo/coleccion.json) · [Licencia](./LICENSE) · [Volver arriba](#explorations)');
  return blocks.join('\n\n')+'\n';
}
async function main(){
  const [mode,arg]=process.argv.slice(2);
  assert(!mode || mode==='--check' || (mode==='--capturar' && arg),'Uso: node catalogo/actualizar.cjs [--check | --capturar p01,p02|pendientes]');
  validate();
  if(mode==='--capturar')await capture(arg);
  validateImages();
  const result=generate();
  if(mode==='--check')assert(fs.readFileSync(index,'utf8').replace(/\r\n/g,'\n')===result,'README desactualizado. Ejecuta node catalogo/actualizar.cjs');
  else fs.writeFileSync(index,result);
  console.log(mode==='--check'?'Índice verificado':'Índice generado',obras.length,'obras,',Object.keys(temas).length,'temas,',formatos.length,'formatos.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});

