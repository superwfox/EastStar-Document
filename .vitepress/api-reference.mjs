import objects from './api-reference.json' with { type: 'json' };
const groups = [['event','事件','events'],['method','对象方法','methods'],['function','全局函数','functions']];
const anchor=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const pathFor=id=>'/development/'+id;
const visibleParent=id=>{let p=objects[id].parent;while(p&&objects[p].hidden)p=objects[p].parent;return p};
const link=(id,name,label)=>'['+(label||name||objects[id].name)+']('+pathFor(id)+'.md'+(name?'#'+entryAnchorFor(id,name):'')+')';
const vms=vm=>vm.split(' / ').filter(v=>['SERVER','CLIENT','UI'].includes(v));
function entriesFor(id,seen=new Set()){
  if(seen.has(id))throw Error('Cyclic parent '+id);seen.add(id);
  const o=objects[id], own=o.entries.filter(e=>e.sourceAudit && !['removed','internal','developer-unverified'].includes(e.availability) && e.description);if(!o.parent)return own;
  const allowed=['CTurret','CNPC_Drone','CParticleSystem','CEnvExplosion'].includes(o.native)?['SERVER']:o.native==='CTitan_Cockpit'?['CLIENT']:['SERVER','CLIENT'];
  for(const e of entriesFor(o.parent,new Set(seen)).filter(e=>e.kind==='method')){
    const remaining=vms(e.vm).filter(v=>allowed.includes(v)&&!own.some(a=>a.kind==='method'&&a.name===e.name&&vms(a.vm).includes(v)));
    if(remaining.length)own.push({...e,vm:remaining.join(' / ')});
  }return own;
}
// Reserve the page title and section headings before allocating any API IDs.
// The same registry drives headings and all generated deep links.
const anchorCache = new Map();
function anchorsFor(id) {
  if (anchorCache.has(id)) return anchorCache.get(id);
  const o = objects[id];
  const used = new Set([anchor(o.name), ...groups.map(g=>g[2]), 'types']);
  const entries = new Map(), types = new Map();
  function allocate(base, suffix) {
    let candidate=base;
    if(used.has(candidate)) candidate=base+'-'+suffix;
    let n=2; while(used.has(candidate)) candidate=base+'-'+suffix+'-'+n++;
    used.add(candidate); return candidate;
  }
  const all=entriesFor(id);
  for(const [kind] of groups) {
    for(const e of all.filter(e=>e.kind===kind)) {
      const base=anchor(e.name), key=kind+':'+base;
      if(!entries.has(key)) entries.set(key,allocate(base,kind));
    }
  }
  for(const [i,t] of (o.types||[]).entries()) types.set(i,allocate(anchor(t.name),'type'));
  const result={entries,types}; anchorCache.set(id,result); return result;
}
function entryAnchorFor(id,name) {
  const a=anchorsFor(id).entries, base=anchor(name);
  for(const [kind] of groups) if(a.has(kind+':'+base)) return a.get(kind+':'+base);
  throw Error('Unknown API anchor: '+id+'/'+name);
}
function clean(s=''){
  let fence=false;
  return s.split('\n').map(l=>{
    if(/^\s*```/.test(l)){const opening=!fence;fence=!fence;return opening?l.replace(/^(\s*```\s*)squirrel\b/i,'$1cpp'):l}
    if(fence)return l;
    return l.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/:doc:`([^`]+)`/g,'`$1`').replace(/^\s*!!!\s*(note|warning|tip|danger|info|important).*$/,'**$1:**').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\{/g,'&#123;').replace(/\}/g,'&#125;');
  }).join('\n').trim();
}
function renderEntry(es,id,entryAnchor=anchor(es[0].name)){
  const out=['### '+es[0].name+' {#'+entryAnchor+'}',''];
  for(const a of es){
    const desc=a.description||'用途尚未核实，暂仅提供上游签名。';
    if(a.vm!=='未注明'||desc)out.push((a.vm==='未注明'?'':'**'+a.vm+'**'+(desc?' · ':''))+desc,'');
    out.push('```cpp',a.compact||a.signature,'```','');
    if(!a.sourceAudit || !/[\u3400-\u9fff]/.test(a.description||''))throw Error('Missing audited API description: '+a.name);
    if(a.callback?.length)out.push('| 回调参数 | 类型 | 说明 |','| --- | --- | --- |',...a.callback.map(([n,t,r,d])=>'| `'+n+'` | `'+t+'`'+(r&&objects[r]?' · '+link(r):'')+' | '+d+' |'),'');
    const refs=(a.refs||[]).filter(r=>objects[r.target]&&!objects[r.target].hidden&&r.target!==id&&!a.callback?.some(row=>row[0]===r.label));
    if(refs.length)out.push('**相关对象：** '+[...new Map(refs.map(r=>[r.label+'|'+r.target,r])).values()].map(r=>'`'+r.label+'` → '+link(r.target)).join(' · '),'');
    if(a.example&&!a.compact)out.push('**示例**','','```cpp',a.example,'```','');
    if (a.sourceAudit.vm) {
      const sources = [a.sourceAudit, ...(a.sourceAudit.additionalSources || [])];
      out.push('源码依据 · ' + sources.map(source => `[${source.vm}](${source.url})`).join(' · '), '');
    }
    const related=(a.related||[]).filter(([t,n])=>objects[t]&&!objects[t].hidden&&(!n||entriesFor(t).some(x=>x.name===n)));
    if(related.length)out.push('**相关接口：** '+related.map(([t,n])=>link(t,n)).join(' · '),'');
  }return out.join('\n');
}
export function renderApi(id){
  const o=objects[id];if(!o)throw Error('Unknown object '+id);
  const out=[o.description,''];const parent=visibleParent(id);if(parent)out.push('父对象：'+link(parent),'');
  if(id==='damageinfo'){const access=[['player','AddCallback_OnPlayerKilled'],['entity','AddDamageCallback']].filter(([t,n])=>entriesFor(t).some(e=>e.name===n));if(access.length)out.push('获取伤害信息：'+access.map(([t,n])=>link(t,n)).join(' · '),'')}
  const all=entriesFor(id), ids=anchorsFor(id);
  for(const [kind,label,slug] of groups){
    out.push('## '+label+' {#'+slug+'}','');const grouped=new Map();
    for(const e of all.filter(e=>e.kind===kind)){const k=anchor(e.name);if(!grouped.has(k))grouped.set(k,[]);grouped.get(k).push(e)}
    out.push(grouped.size?[...grouped.values()].map(es=>{return renderEntry(es,id,ids.entries.get(kind+':'+anchor(es[0].name)))}).join('\n---\n\n'):'暂无此类接口。','');
  }
  if(o.types?.length){out.push('## 数据类型 {#types}','');for(const [i,t] of o.types.entries()){out.push('### '+t.name+' {#'+ids.types.get(i)+'}','',t.description||'原文未提供类型用途说明。','','```cpp',t.signature,'```','');for(const f of t.fields)out.push('- `'+f.signature.replaceAll('`','')+'`'+(f.description?' — '+f.description:(f.upstream?' — 原文说明待翻译。':'')));out.push('','---','')}}
  return out.join('\n');
}
function hasContent(id){return entriesFor(id).length>0 || !!objects[id].types?.length || Object.keys(objects).some(k=>!objects[k].hidden&&visibleParent(k)===id&&hasContent(k))}
function item(id) {
  const object = objects[id];
  return {
    text: object.sidebarTitle ? object.sidebarTitle + ' · ' + object.name : object.name,
    link: pathFor(id),
    collapsed: id !== 'entity',
    items: [
      ...groups.map(([, label, slug]) => ({ text: label, link: pathFor(id) + '#' + slug })),
      ...Object.keys(objects).filter(k => !objects[k].hidden && visibleParent(k) === id && hasContent(k)).map(item),
      ...(object.types?.length ? [{ text: '数据类型', link: pathFor(id) + '#types' }] : [])
    ]
  };
}
export const apiSidebar = [
  { text: '开发入门', link: '/development/getting-started' },
  { text: '消耗战手感与节奏参数', link: '/development/aitdm-tuning' },
  { text: '泰坦争斗分队与换边', link: '/development/ttdm-balance' },
  { text: 'API 参考', link: '/development/' },
  ...Object.keys(objects).filter(k => !objects[k].hidden && !visibleParent(k) && hasContent(k)).map(item)
];
export function apiReferencePlugin(md){md.core.ruler.before('block','eaststar_api_reference',state=>{state.src=state.src.replace(/^<!-- eaststar-api:([a-z]+) -->[ \t]*$/gm,(_,id)=>renderApi(id))})}
for(const [id,o] of Object.entries(objects)){for(const e of o.entries){if(!e.signature||!groups.some(([k])=>k===e.kind))throw Error('Invalid entry '+id);for(const r of e.refs||[])if(!objects[r.target])throw Error('Invalid reference '+r.target)}if(!o.hidden)validatePage(id)}

// Preflight includes the actual H1 (previously omitted), all section headings,
// generated entries, type headings, and any extra headings in imported notes.
export function validatePage(id) {
  const o=objects[id], markdown='# '+o.name+'\n\n'+renderApi(id);
  const seen=new Set(); let fence=false;
  for(const line of markdown.split('\n')){
    if(/^\s*```/.test(line)){fence=!fence;continue}
    if(fence)continue;
    const h=line.match(/^#{1,6}\s+(.+)$/);
    if(!h)continue;
    const explicit=h[1].match(/\{#([^}]+)\}\s*$/);
    const key=explicit?explicit[1]:anchor(h[1]);
    if(seen.has(key))throw Error('Duplicate heading ID '+key+' in '+id);
    seen.add(key);
  }
  return seen;
}
