// 현황판 화면을 가짜 데이터로 미리 보는 파일(test/dash_preview.html)을 만들어요. 실행: node test/make_dash_preview.js
// 나눠 줄 허브: node test/make_dash_preview.js hub-guide/Code.gs [empty]
//   → test/dash_preview_kit.html (empty면 학습지가 하나도 안 들어온 첫 화면: dash_preview_kit_empty.html). 이름은 모두 가짜예요.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ctx = {console};
vm.createContext(ctx);
const CODE = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..', 'hub', 'Code.gs');
const KIT = !!process.argv[2], EMPTY = process.argv[3] === 'empty';
vm.runInContext(fs.readFileSync(CODE, 'utf8'), ctx);
let html = vm.runInContext('dashboardHtml_', ctx)('K');
const KIT_ROWS = [['10101', '가온', '제출함', '0', '10:41:00', '9'], ['10102', '나래', '풀이 중', '1', '10:44:10', ''],
  ['10103', '다온', '자리 비움', '3', '10:45:00', ''], ['10104', '라온', '풀이 중', '0', '10:44:40', ''],
  ['10105', '마루', '제출함', '1', '10:39:00', '8'], ['10107', '사랑', '풀이 중', '0', '10:44:00', '']]
  .map(r => `{ws:'rhythm-1',title:'리듬 학습지 1차시',num:'${r[0]}',name:'${r[1]}',state:'${r[2]}',away:'${r[3]}',last:'2026-12-14 ${r[4]}',score:'${r[5]}'}`)
  .concat(["{ws:'listen-quiz',title:'감상 퀴즈',num:'10201',name:'하늘',state:'제출함',away:'0',last:'2026-12-14 09:40:00',score:'10'}"]);
const KIT_ROSTER = ['가온', '나래', '다온', '라온', '마루', '바다', '사랑', '아라'].map((n, i) => `{num:'1010${i + 1}',name:'${n}'}`);
const KIT_DATA = `{today:'2026-12-14',now:'10:45:00',rows:[${EMPTY ? '' : KIT_ROWS.join(',')}],roster:[${EMPTY ? '' : KIT_ROSTER.join(',')}]}`;
const shim = `<script>
var FAKE=${KIT ? KIT_DATA + ';\nvar OLD_FAKE=' : ''}{today:'2026-11-10',now:'10:45:00',rows:[
 {ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'00000',name:'연결시험',state:'자리 비움',away:'2',last:'2026-11-09 20:37:53',score:'1'},
 {ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'10701',name:'김하늘',state:'제출함',away:'0',last:'2026-11-10 10:42:00',score:'11'},
 {ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'10702',name:'이바다',state:'풀이 중',away:'1',last:'2026-11-10 10:44:00',score:''},
 {ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'10703',name:'<b>박구름</b>',state:'자리 비움',away:'3',last:'2026-11-10 10:45:00',score:''},
 {ws:'dance-1',title:'춤 학습지',num:'10704',name:'최별',state:'제출함',away:'0',last:'2026-11-10 09:41:00',score:'13'},
 {ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'10706',name:'한솔',state:'풀이 중',away:'0',last:'2026-11-10 10:44:30',score:''},{ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'10706',name:'한솔이',state:'풀이 중',away:'0',last:'2026-11-10 10:40:00',score:''},{ws:'gugak-class',title:'국악기 · 수업과 학습지',num:'10812',name:'오늘',state:'풀이 중',away:'0',last:'2026-11-10 10:44:00',score:''}],
 roster:[{num:'10701',name:'김하늘'},{num:'10702',name:'이바다'},{num:'10703',name:'박구름'},{num:'10704',name:'최별'},{num:'10705',name:'정바람'},{num:'10706',name:'한솔'}]};
window.CALLS=[];
function runner(){var ok=function(){},fail=function(){};var r={withSuccessHandler:function(f){ok=f;return r},withFailureHandler:function(f){fail=f;return r},
 dashboardData:function(){var d=JSON.parse(JSON.stringify(FAKE));setTimeout(function(){ok(d)},10)},
 dashboardDelete:function(k,ws,people,hard){CALLS.push(['delete',ws,people.length,hard]);var gone={};people.forEach(function(p){gone[p.num+'|'+p.name]=1});var removed=[];
  FAKE.rows=FAKE.rows.filter(function(x){if(x.ws===ws&&gone[x.num+'|'+x.name]){removed.push([x.ws,x.title,x.num,x.name,x.state,x.away,x.last,x.score]);return false}return true});
  setTimeout(function(){ok({removed:removed,removedLog:hard?removed.length*3:0,removedSubmit:hard?1:0})},10)},
 dashboardRestore:function(k,rows){CALLS.push(['restore',rows.length]);rows.forEach(function(v){FAKE.rows.push({ws:v[0],title:v[1],num:v[2],name:v[3],state:v[4],away:v[5],last:v[6],score:v[7]})});setTimeout(function(){ok({restored:rows.length})},10)}};return r}
window.google={script:{get run(){return runner()}}};
</script>`;
html = html.replace('<script>', shim + '<script>');
const OUT = KIT ? (EMPTY ? 'dash_preview_kit_empty.html' : 'dash_preview_kit.html') : 'dash_preview.html';
fs.writeFileSync(path.join(__dirname, OUT), html);
console.log('wrote test/' + OUT);
