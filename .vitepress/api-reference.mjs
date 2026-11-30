// Object API reference. Canonical records; Markdown rendered before parsing so
// VitePress handles headings, search, links and code highlighting natively.
import { readFileSync } from 'node:fs';
const objects = JSON.parse(readFileSync(new URL('./api-reference.json', import.meta.url), 'utf8'));
const groups = [
  ['event', '事件', 'events'],
  ['method', '对象方法', 'methods'],
  ['function', '全局函数', 'functions']
];
const sources = {
  entities: 'https://docs.northstar.tf/Modding/reference/respawn/entities/',
  callbacks: 'https://docs.northstar.tf/Modding/reference/respawn/callbacks/',
  useful: 'https://docs.northstar.tf/Modding/reference/northstar/usefulfuncs/',
  damage: 'https://docs.northstar.tf/Modding/reference/respawn/native_server/damageinfo/'
};
const anchor = name => name.toLowerCase().replaceAll('_', '-');
const pathFor = id => '/development/' + id;
const link = (id, entry) => '[' + (entry || objects[id].name) + '](' + pathFor(id) + '.md' + (entry ? '#' + anchor(entry) : '') + ')';
function entriesFor(id) {
  const o = objects[id];
  const inherited = o.parent ? entriesFor(o.parent).filter(e => e.kind === 'method') : [];
  const own = new Set(o.entries.map(e => e.name));
  return [...o.entries, ...inherited.filter(e => !own.has(e.name))];
}
function typeText(type, ref) {
  const code = '`' + type + '`';
  return ref ? code + ' · ' + link(ref) : code;
}
function parameterTable(rows) {
  return ['| 参数 | 类型 | 说明 |', '| --- | --- | --- |', ...rows.map(([name,type,ref,desc]) => '| `' + name + '` | ' + typeText(type,ref) + ' | ' + desc + ' |')].join('\n');
}
function renderEntry(e) {
  const out = ['### ' + e.name + ' {#' + anchor(e.name) + '}', '', '**运行环境：** ' + e.vm, '', e.description, '', '```cpp', e.signature, '```'];
  if (e.params?.length) out.push('', '**参数**', '', parameterTable(e.params));
  if (e.callback?.length) out.push('', '**回调参数**', '', parameterTable(e.callback));
  if (e.returns) out.push('', '**返回值**', '', typeText(e.returns[0],e.returns[1]) + ' — ' + e.returns[2]);
  if (e.example) out.push('', '**示例**', '', '```cpp', e.example, '```');
  if (e.related?.length) out.push('', '**相关接口：** ' + e.related.map(([id,name])=>link(id,name)).join(' · '));
  out.push('', '[上游参考](' + sources[e.source] + ') · 未进行 EastStar 运行时验证', '');
  return out.join('\n');
}
export function renderApi(id) {
  const o = objects[id];
  if (!o) throw new Error('Unknown API object: ' + id);
  const out = [o.description, '', '> 首批参考条目，尚未覆盖完整 API。签名依据上游文档，行为仍需游戏内验证。', ''];
  if (o.parent) out.push('父对象：' + link(o.parent), '');
  if (o.related) out.push('相关接口：' + o.related.map(([target,entry])=>link(target,entry)).join(' · '), '');
  const entries = entriesFor(id);
  for (const [kind,label,slug] of groups) {
    out.push('## ' + label + ' {#' + slug + '}', '');
    const items = entries.filter(e=>e.kind===kind);
    if (!items.length) out.push('当前没有已收录的此类接口。', '');
    for (const e of items) out.push(renderEntry(e));
  }
  return out.join('\n');
}
function objectItem(id, children = []) {
  return { text: objects[id].name, link: pathFor(id), collapsed: false,
    items: [...groups.map(([,label,slug])=>({text:label,link:pathFor(id)+'#'+slug})), ...children] };
}
export const apiSidebar = [
  { text: 'API Reference', link: '/development/' },
  objectItem('entity',[objectItem('player')]),
  objectItem('damageinfo')
];
export function apiReferencePlugin(md) {
  md.core.ruler.before('block', 'eaststar_api_reference', state => {
    state.src = state.src.replace(/^<!-- eaststar-api:([a-z]+) -->[ \t]*$/gm, (_,id)=>renderApi(id));
  });
}
export function validateApi() {
  for (const [id,o] of Object.entries(objects)) {
    if (o.parent && !objects[o.parent]) throw new Error('Missing parent: '+id);
    const seen = new Set();
    for (const e of entriesFor(id)) {
      if (seen.has(anchor(e.name))) throw new Error('Duplicate anchor: '+id+'/'+e.name);
      seen.add(anchor(e.name));
      if (!sources[e.source] || !groups.some(([kind])=>kind===e.kind)) throw new Error('Invalid API entry: '+e.name);
      for (const row of [...(e.params||[]), ...(e.callback||[])]) if(row[2]&&!objects[row[2]]) throw new Error('Invalid type reference: '+row[2]);
      if(e.returns?.[1]&&!objects[e.returns[1]]) throw new Error('Invalid return reference: '+e.returns[1]);
      for (const [target,entry] of e.related||[]) if(!objects[target] || (entry&&!entriesFor(target).some(x=>x.name===entry))) throw new Error('Invalid related reference: '+target+'/'+entry);
    }
    for (const [target,entry] of o.related||[]) if(!objects[target] || (entry&&!entriesFor(target).some(x=>x.name===entry))) throw new Error('Invalid object reference: '+target+'/'+entry);
    renderApi(id);
  }
}
validateApi();
