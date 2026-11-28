'use strict';
// Navigation metadata only: never modify COURSE or KP_MATERIALS.
const KPFlow=(()=>{
 const extra={};
 for(let i=16;i<=24;i++)extra['M2-'+String(i).padStart(3,'0')]=['M3:1'];
 for(let i=25;i<=28;i++)extra['M2-'+String(i).padStart(3,'0')]=['M1:7','M2:4'];
 Object.assign(extra,{'M2-029':['M4:15'],'M2-030':['M5:2'],'M5-019':['M5:17','M5:18','M5:19'],'M5-020':['M5:16'],'M5-021':['M5:2'],'M5-022':['M5:21']});
 const stepsFor=id=>[...new Set([...Object.entries(KP_MATERIALS.steps).filter(([,d])=>d.practice.includes(id)).map(([k])=>k),...(extra[id]||[])])];
 const idsFor=k=>[...new Set([...(KP_MATERIALS.steps[k]?.practice||[]),...Object.keys(extra).filter(id=>extra[id].includes(k))])];
 function target(k){const [m,n]=k.split(':');return COURSE.modules.find(x=>x.id===m)?.steps[+n-1]}
 function theoryHref(k,back=''){return '#theory/'+k.replace(':','/')+(back?'/'+back.replace(/^#/, ''):'')}
 function lessonButtons(l,n,review){const back='#'+(review?'review':'lesson')+'/'+l.id+'/'+n,ks=stepsFor(l.id);return ks.length?`<div class="flow-links"><a class="secondary flow-button" href="${theoryHref(ks[0],back)}">← К теории: ${esc(target(ks[0]).title)}</a>${ks.slice(1).map(k=>`<a class="flow-alt" href="${theoryHref(k,back)}">${esc(target(k).title)} ↗</a>`).join('')}${extra[l.id]?'<small class="muted">Связанный шаг методички для дополнительного упражнения из исходников.</small>':''}</div>`:''}
 function returnButton(m,i){const [v,id,n,kind,lid,lvl]=location.hash.slice(1).split('/');if(v!=='theory'||id!==m.id||+n!==i+1)return '';if(kind==='er'&&['1','2','3'].includes(lid)&&m.id==='M1'){const h=lvl&&map.get(lvl)?.module==='M1'?'#review/'+lvl+'/3':'#er/'+lid+'/'+Math.max(4,Math.min(10,i+1));return `<div class="flow-return"><a class="primary flow-button" href="${h}">← Вернуться к визуальной практике · уровень ${lid}</a></div>`}if(!['lesson','review'].includes(kind)||!['1','2','3'].includes(lvl)||!idsFor(m.id+':'+(i+1)).includes(lid))return '';const l=COURSE.lessons.find(x=>x.id===lid&&!x.referenceOnly);if(!l)return '';return `<div class="flow-return"><a class="primary flow-button" href="#${kind}/${lid}/${lvl}">← Вернуться к практике · уровень ${lvl}</a><small>${esc(l.title)} · черновик сохранён</small></div>`}
 function erStepButton(m,i){if(m.id!=='M1')return '';const step=i+1;if(step<4)return `<a class="primary flow-button" href="#theory/M1/${step+1}">Следующий шаг теории →</a>`;const s=Math.max(4,Math.min(10,step));return `<section class="step-resources"><h3>Практика этого шага</h3><p>${step===12?'Откройте готовый холст и скачайте редактируемый файл .drawio.':'Выполните три уровня этого этапа по порядку: по образцу, с подсказками, самостоятельно. На каждом уровне вводите таблицы и поля вручную.'}</p><div class="actions">${[1,2,3].map(n=>KPER.levelButton(n,s,n===KPER.stageLevel(s)?'primary':'secondary')).join('')}</div></section>`}
 return {stepsFor,idsFor,target,theoryHref,lessonButtons,returnButton,erStepButton};
})();
