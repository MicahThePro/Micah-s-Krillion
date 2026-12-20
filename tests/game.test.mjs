import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker, { validateReference } from '../src/worker.mjs';
import { DEMO } from '../src/demo.mjs';
import { BANK, buildPuzzle } from '../src/bank.mjs';
import { SITE } from '../src/config.mjs';
import { documents, aiLinks } from '../src/docs.mjs';
import { etDate, resetAt, normalize, matchAnswer, TIERS, shareText } from '../public/rules.mjs';
import { homePage } from '../src/html.mjs';

function database(){
  const db=new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0001_initial.sql',import.meta.url),'utf8'));
  db.exec(readFileSync(new URL('../migrations/0002_pause.sql',import.meta.url),'utf8'));
  db.exec(readFileSync(new URL('../migrations/0003_run_puzzle.sql',import.meta.url),'utf8'));
  const prepare=sql=>({
    bind(...args){
      const s=db.prepare(sql);
      return {
        async first(){return s.get(...args)||null},
        async all(){return {results:s.all(...args)}},
        async run(){const r=s.run(...args);return {success:true,meta:{changes:Number(r.changes)}}},
      };
    },
    async first(){return db.prepare(sql).get()||null},
  });
  return{prepare,async batch(statements){db.exec('BEGIN');try{const r=[];for(const s of statements)r.push(await s.run());db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}},close:()=>db.close()};
}
function service(){const env={DB:database(),BUCKET:{put:async()=>{},get:async()=>null},LOCAL_DEVELOPMENT:'true',REFERENCE_SYNC:'false',ASSETS:{fetch:async()=>new Response('not found',{status:404})}};let cookie='';return{env,async call(path,data,extra={}){const r=await worker.fetch(new Request('http://localhost:3051'+path,{...(data===undefined?{}:{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'application/json','Cookie':cookie,...extra}}),...(data===undefined?{headers:{Cookie:cookie,...extra}}:{})}),env,{});if(r.headers.get('Set-Cookie'))cookie=r.headers.get('Set-Cookie').split(';')[0];return{status:r.status,body:await r.json()}},cookie:()=>cookie};}

test('New York reset follows DST rather than device midnight',()=>{
  assert.equal(etDate(Date.parse('2026-10-17T03:59:59Z')),'2026-10-16');
  assert.equal(etDate(Date.parse('2026-10-17T04:00:00Z')),'2026-10-17');
  assert.equal(new Date(resetAt('2026-10-17')).toISOString(),'2026-10-18T04:00:00.000Z');
  assert.equal(new Date(resetAt('2026-12-17')).toISOString(),'2026-12-18T05:00:00.000Z');
});
test('answer matching normalizes accents, uses known aliases and avoids short fuzzy guesses',()=>{
  assert.equal(normalize('São Tomé & Príncipe'),'saotomeandprincipe');
  const planets=BANK.find(prompt=>prompt.id==='planets').answers;
  assert.equal(matchAnswer('mars',planets).answer,'Mars');
  const languages=BANK.find(prompt=>prompt.id==='languages').answers;
  assert.equal(matchAnswer('C++',languages).answer,'C++');
  assert.equal(matchAnswer('C#',languages).answer,'C#');
  assert.equal(matchAnswer('C',languages).answer,'C');
  assert.equal(matchAnswer('Jupitor',planets).correction,true);
  assert.equal(matchAnswer('xyz',planets),null);
  assert.equal(matchAnswer('zzzzzzzzzz',planets),null);
  assert.notDeepEqual(buildPuzzle('2026-12-18').prompts.map(prompt=>prompt.id),buildPuzzle('2026-12-19').prompts.map(prompt=>prompt.id));
  assert.ok(BANK.length>=60);
  assert.equal(new Set(BANK.map(prompt=>prompt.id)).size,BANK.length);
  assert.ok(BANK.every(prompt=>prompt.answers.length>=5));
  assert.ok(BANK.find(prompt=>prompt.id==='states').answers.length>=50);
  assert.ok(BANK.find(prompt=>prompt.id==='dogs').answers.length>=100);
  assert.ok(BANK.find(prompt=>prompt.id==='zoo').answers.length>=150);
  assert.ok(BANK.filter(prompt=>!['planets','months','weekdays','chess','continents','oceans','states','elements'].includes(prompt.id)).every(prompt=>prompt.answers.length>=35));
  const dive=buildPuzzle('2026-12-19');
  assert.equal(new Set(dive.prompts.map(prompt=>prompt.id)).size,7);
  const later=buildPuzzle('2026-12-19','practice:next',dive.prompts.map(prompt=>prompt.id));
  assert.equal(later.prompts.some(prompt=>dive.prompts.some(other=>other.id===prompt.id)),false);
  assert.notDeepEqual(buildPuzzle('2026-12-19','practice:a').prompts.map(prompt=>prompt.id),buildPuzzle('2026-12-19','practice:b').prompts.map(prompt=>prompt.id));
  const dogs=BANK.find(prompt=>prompt.id==='dogs').answers;
  assert.equal(matchAnswer('a Labrador',dogs).answer,'Labrador');
  assert.equal(matchAnswer('a Labrador',dogs).correction,false);
  assert.equal(matchAnswer('poodles',dogs).correction,false);
  assert.equal(matchAnswer('not a real breed xyz',dogs),null);
  assert.equal(BANK.find(prompt=>prompt.id==='weather').answers.some(answer=>answer.answer==='Rainbow'),false);
  const board=BANK.find(prompt=>prompt.id==='board').answers;
  assert.equal(matchAnswer('Uno',board),null);
  assert.equal(matchAnswer('Yahtzee',board),null);
  assert.equal(matchAnswer('Chess',board).answer,'Chess');
  assert.equal(board.length>=35,true);
  assert.match(shareText(157,[{tier:'rare',score:60}]),/https:\/\/micahthepro\.github\.io\/Micah-s-Krillion\//);
  assert.match(shareText(157,[{tier:'rare',score:60},{tier:null,score:0}]),/Micah's Krillion #157\n60\n\n/);
  assert.match(shareText(157,[{tier:null,score:0}]),/⬛/);
});
test('reference import validates date, question identity and tier whitelist',()=>{
  const date='2026-10-17';const today={date,dayNumber:94,prompts:DEMO.prompts.map(({id,text})=>({id,text}))},reveal={date,prompts:structuredClone(DEMO.prompts)};
  assert.equal(validateReference(today,reveal,date).prompts.length,7);
  assert.throws(()=>validateReference(today,{...reveal,date:'2026-10-18'},date));
  reveal.prompts[0].text='Different question';assert.throws(()=>validateReference(today,reveal,date));
});
test('seven rounds are scored on server; retries cannot duplicate points; other browsers cannot read the run',async()=>{
  const s=service();let{body:game}=await s.call('/api/start',{});const id=game.runId;
  const puzzle=buildPuzzle(etDate());
  const first=puzzle.prompts[0].answers.find(answer=>answer.answer.length>=8).answer;
  const typo=first.slice(0,-1)+(first.endsWith('x')?'y':'x');
  const correction=await s.call('/api/answer',{runId:id,round:0,answer:typo});assert.equal(correction.body.correction,first);
  const rejected=await s.call('/api/answer',{runId:id,round:0,answer:'zzzzzzzzzz'});assert.equal(rejected.body.rejected,true);
  for(let i=0;i<7;i++){
    const answer=puzzle.prompts[i].answers.find(a=>a.tier==='krillion').answer;
    const result=await s.call('/api/answer',{runId:id,round:i,answer,confirm:true,score:99999});assert.equal(result.status,200);assert.equal(result.body.result.score,TIERS.krillion.score);game=result.body.state;
    const duplicate=await s.call('/api/answer',{runId:id,round:i,answer});assert.equal(duplicate.body.alreadyScored,true);assert.equal(duplicate.body.state.results.length,i+1);
    if(i<6){const n=await s.call('/api/next',{runId:id});assert.equal(n.body.round,i+1);}
  }
  assert.equal(game.score,700);assert.equal(game.completed,true);
  const same=await s.call('/api/start',{});assert.equal(same.body.runId,id);
  const review=await s.call('/api/review?run='+id);assert.equal(review.status,200);assert.equal(review.body.betterThan,null);assert.equal(review.body.population,0);
  const other=service();const missing=await other.call('/api/state?run='+id);assert.equal(missing.status,404);
  const csrf=await s.call('/api/start',{}, {Origin:'https://evil.example'});assert.equal(csrf.status,403);
  const pages=await worker.fetch(new Request('http://localhost:3051/api/today',{headers:{Origin:'https://micahthepro.github.io'}}),s.env,{});assert.equal(pages.status,200);assert.equal(pages.headers.get('Access-Control-Allow-Origin'),'https://micahthepro.github.io');assert.equal(pages.headers.get('Access-Control-Allow-Credentials'),'true');
  const preflight=await worker.fetch(new Request('http://localhost:3051/api/start',{method:'OPTIONS',headers:{Origin:'https://micahthepro.github.io'}}),s.env,{});assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),'https://micahthepro.github.io');
  s.env.DB.close();other.env.DB.close();
});
test('review stays locked, pause is server-side and practice is separate',async()=>{
  const s=service();const{body:g}=await s.call('/api/start',{});
  assert.equal((await s.call('/api/review?run='+g.runId)).status,403);
  const paused=await s.call('/api/pause',{runId:g.runId,paused:true});assert.ok(paused.body.pausedAt);
  const resumed=await s.call('/api/pause',{runId:g.runId,paused:false});assert.equal(resumed.body.pausedAt,null);assert.ok(resumed.body.roundStart>=g.roundStart);
  const practice=await s.call('/api/start',{practice:true});assert.notEqual(practice.body.runId,g.runId);assert.equal(practice.body.mode,'practice');
  const again=await s.call('/api/start',{practice:true});
  const third=await s.call('/api/start',{practice:true});
  const texts=[g,practice.body,again.body,third.body].map(run=>run.prompts.map(prompt=>prompt.text));
  for(const run of texts)assert.equal(new Set(run).size,7);
  const seen=new Set(texts[0]);
  for(const run of texts.slice(1)){assert.equal(run.some(text=>seen.has(text)),false);run.forEach(text=>seen.add(text));}
  s.env.DB.close();
});
test('expired server windows cannot score late answers or be revived by pausing',async()=>{
  const s=service();const{body:g}=await s.call('/api/start',{});
  s.env.LOCAL_DEVELOPMENT='false';
  await s.env.DB.prepare('UPDATE runs SET round_start=? WHERE id=?').bind(Date.now()-30000,g.runId).run();
  const paused=await s.call('/api/pause',{runId:g.runId,paused:true});assert.equal(paused.body.pausedAt,null);
  const late=await s.call('/api/answer',{runId:g.runId,round:0,answer:'Pommes soufflées',confirm:true,timeout:true});
  assert.equal(late.body.result.score,0);assert.equal(late.body.state.round,1);s.env.DB.close();
});
test('four docs share product facts, full composes all three, config mutations propagate without private keys',()=>{
  const a=documents();assert.equal(Object.keys(a).length,4);
  for(const key of ['/llms.txt','/pricing.md','/models.md'])assert.ok(a['/llms-full.txt'].includes(a[key]));
  const changed=structuredClone(SITE);changed.price.amount=7;changed.price.label='Test pricing';changed.features.push('Isolated capability test');changed.secret='DO_NOT_LEAK';
  const b=documents(changed);assert.ok(b['/pricing.md'].includes('7 USD'));assert.ok(b['/models.md'].includes('Isolated capability test'));assert.ok(b['/llms-full.txt'].includes('Test pricing'));assert.ok(!JSON.stringify(b).includes('DO_NOT_LEAK'));
});
test('five AI destinations share one localized prompt, canonical docs and native link safety',()=>{
  for(const lang of SITE.languages){const links=aiLinks(lang);assert.equal(links.length,5);const q=links.map(a=>new URL(a.href).searchParams.get('q'));assert.equal(new Set(q).size,1);assert.ok(q[0].includes(SITE.origin+'/llms-full.txt'));assert.ok(q[0].includes(lang==='zh'?'用中文回答':'answer in English'));assert.equal(new URL(links.find(a=>a.name==='Google AI Mode').href).searchParams.get('udm'),'50');const html=homePage(lang);assert.ok(html.includes('noopener noreferrer nofollow'));assert.ok(html.includes('original-footer'));assert.ok(html.includes('AI &amp; Agent Docs'));}
});
test('SSR SEO exposes an expandable guide, correct canonical and no crawler-specific cloaking',()=>{
  const html=homePage();assert.ok(html.includes(`<h1 aria-label="Micah's Krillion"`));assert.ok(html.includes("Micah's Krillion"));assert.ok(html.includes('This is a clone of OpenKrillion.'));assert.ok(html.includes("<h2>My Micah's Krillion</h2>"));assert.ok(html.includes("MICAH'S KRILLION · THE DIVER"));assert.ok(!html.includes('<h2>My OpenKrillion</h2>'));assert.ok(html.includes('<details id="guide"'));assert.ok(html.includes('https://micahthepro.github.io/Micah-s-Krillion/assets/og.png'));assert.ok(html.includes('This is a clone of OpenKrillion.'));assert.ok(!html.includes('play OpenKrillion'));assert.ok(html.includes("Is Micah's Krillion the official Krillion game?"));
  const text=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' '),words=text.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g),density=words.filter(w=>w.toLowerCase()==='krillion').length/words.length;
  assert.ok(words.length>1500);assert.ok(density>.03);assert.ok(!html.includes('googlebot'));
});
test('public docs GET and HEAD are readable UTF-8 and not SPA HTML',async()=>{
  const s=service();for(const path of Object.keys(documents()))for(const method of ['GET','HEAD']){const r=await worker.fetch(new Request('http://localhost:3051'+path,{method}),s.env,{});assert.equal(r.status,200);assert.match(r.headers.get('Content-Type'),/text\/plain; charset=utf-8/);const body=await r.text();if(method==='HEAD')assert.equal(body,'');else{assert.ok(body.startsWith("# Micah's Krillion"));assert.ok(!body.includes('<!doctype html>'));}}s.env.DB.close();
});
