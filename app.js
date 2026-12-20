/* 马原查漏补缺复习 —— 应用逻辑（纯静态，无外部依赖） */
(function(){
"use strict";
var D = window.MA_DATA;
var chapters = D.chapters, sections = D.sections, knowledge = D.knowledge, shortAnswer = D.shortAnswer, choice = D.choice;

/* ================= 存储 ================= */
var K = {
  rateK:"ma_knowledge_rating", rateS:"ma_sa_rating", logC:"ma_choice_log",
  wrong:"ma_wrong", forget:"ma_forget"
};
function load(key, d){ try{ var v=localStorage.getItem(key); return v?JSON.parse(v):d; }catch(e){ return d; } }
function save(key, v){ try{ localStorage.setItem(key, JSON.stringify(v)); }catch(e){ toast("保存失败：浏览器存储被禁用或空间不足"); } }
function rateK(){ return load(K.rateK, {}); }
function rateS(){ return load(K.rateS, {}); }
function logC(){ return load(K.logC, {}); }
function wrongs(){ return load(K.wrong, []); }
function forgets(){ return load(K.forget, []); }
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8); }

/* ================= 工具 ================= */
function byId(arr, id){ for(var i=0;i<arr.length;i++) if(arr[i].id===id) return arr[i]; return null; }
function chName(id){ var c=byId(chapters,id); return c?c.name:id; }
function chShort(id){ var c=byId(chapters,id); return c?c.short:id; }
function secName(id){ var s=byId(sections,id); return s?s.name:id; }
function stars(n){ n=+n||1; return Array(n+1).join("★"); }
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function pct(a,b){ return b>0 ? Math.round(a/b*100) : 0; }
function shuffle(arr){ arr=arr.slice(); for(var i=arr.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=arr[i]; arr[i]=arr[j]; arr[j]=t; } return arr; }
function fmtTime(t){ var d=new Date(t); var p=function(n){return (n<10?"0":"")+n;}; return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(d.getHours())+":"+p(d.getMinutes()); }

/* 关键词加粗标红 */
var KW = ["最终决定力量","最终决定","唯一标准","唯一源泉","唯一特性","物质承担者","根本方法","根本途径","根本规律","绝对规律","活的灵魂","生命线","第一次","最重要","直接动力","决定力量","基本矛盾","主要方面","唯一","根本","核心","实质","前提","基础","标志","决定","本质","源泉","关键","精髓","主导"];
KW.sort(function(a,b){ return b.length-a.length; });
var KWRE = new RegExp("(" + KW.map(function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}).join("|") + ")", "g");
function hl(html){ return html==null?"":html.replace(KWRE, '<b class="kw">$1</b>'); }
function fmt(text){ return hl(esc(text)); }

/* ================= toast ================= */
var toastTimer=null;
function toast(msg){
  var el=document.getElementById("toast");
  if(!el){ el=document.createElement("div"); el.id="toast"; el.className="toast"; document.body.appendChild(el); }
  el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){ el.classList.remove("show"); }, 1800);
}

/* ================= 遗忘本 ================= */
function forgetUpsert(kind, refId, chapter, title, note){
  var list=forgets(); var i=list.findIndex(function(e){return e.kind===kind && e.refId===refId;});
  var now=Date.now();
  if(i>=0){ list[i].mastered=false; list[i].title=title; if(chapter) list[i].chapter=chapter; if(note!==undefined) list[i].note=note; list[i].addedAt=now; }
  else list.push({id:uid(), kind:kind, refId:refId, chapter:chapter||"", title:title||"", note:note||"", addedAt:now, mastered:false});
  save(K.forget, list);
}
function forgetRemove(kind, refId){ save(K.forget, forgets().filter(function(e){ return !(e.kind===kind && e.refId===refId); })); }

/* 标记知识点/简答题的自评 */
function setRateK(id, r){
  var m=rateK(); m[id]=r; save(K.rateK, m);
  var k=byId(knowledge,id);
  if(r==="会"){ forgetRemove("knowledge", id); }
  else { forgetUpsert("knowledge", id, k.ch, k.title, ""); }
  toast(r==="会"?"已标记：会":(r==="模糊"?"已标记：模糊（进入遗忘本）":"已标记：忘记（进入遗忘本）"));
}
function setRateS(id, r){
  var m=rateS(); m[id]=r; save(K.rateS, m);
  var s=byId(shortAnswer,id);
  if(r==="会"){ forgetRemove("sa", id); }
  else { forgetUpsert("sa", id, s.ch, s.title, ""); }
  toast(r==="会"?"已标记：会":(r==="模糊"?"已标记：模糊（进入遗忘本）":"已标记：忘记（进入遗忘本）"));
}

/* 错题本 */
function addWrong(choiceId, myPos, correctPos){
  var list=wrongs(); var i=list.findIndex(function(e){return e.choiceId===choiceId;});
  if(i>=0){ list[i].myAns=myPos; list[i].correctAns=correctPos; list[i].wrongCount=(list[i].wrongCount||0)+1; list[i].lastTime=Date.now(); list[i].mastered=false; }
  else list.push({id:uid(), choiceId:choiceId, myAns:myPos, correctAns:correctPos, wrongCount:1, lastTime:Date.now(), mastered:false});
  save(K.wrong, list);
}
function logChoice(choiceId, ok){
  var l=logC(); if(!l[choiceId]) l[choiceId]={attempts:0,correct:0};
  l[choiceId].attempts++; if(ok) l[choiceId].correct++;
  save(K.logC, l);
}

/* ================= 视图导航 ================= */
function go(view){ render(view); }
function setNav(view){
  var btns=document.querySelectorAll(".nav-btn");
  for(var i=0;i<btns.length;i++){ btns[i].classList.toggle("active", btns[i].getAttribute("data-view")===view); }
}
function render(view){
  setNav(view);
  var main=document.getElementById("main");
  var fns={overview:renderOverview, knowledge:renderKnowledge, choice:renderChoice, sa:renderSA, wrong:renderWrong, forget:renderForget};
  if(fns[view]) fns[view]();
  wireView(view);
  window.scrollTo(0,0);
}

/* ================= 总览 ================= */
function stats(){
  var rk=rateK(), rs=rateS(), lc=logC(), wr=wrongs(), fg=forgets();
  var uniqueChoice=Object.keys(lc).length, uniqueSA=Object.keys(rs).length;
  var att=0, corr=0;
  for(var id in lc){ att+=lc[id].attempts; corr+=lc[id].correct; }
  var wrongActive=wr.filter(function(e){return !e.mastered;}).length;
  var forgetActive=fg.filter(function(e){return !e.mastered;}).length;
  return {uniqueChoice:uniqueChoice, uniqueSA:uniqueSA, practiced:uniqueChoice+uniqueSA, rate:pct(corr,att), wrong:wrongActive, forget:forgetActive};
}
function chapterStats(){
  var res={};
  chapters.forEach(function(c){ res[c.id]={choice:0, sa:0, wrong:0, forget:0}; });
  choice.forEach(function(q){ res[q.ch].choice++; });
  shortAnswer.forEach(function(s){ res[s.ch].sa++; });
  wrongs().forEach(function(w){ var q=byId(choice,w.choiceId); if(q) res[q.ch].wrong++; });
  forgets().forEach(function(f){ if(f.chapter) res[f.chapter].forget++; });
  return res;
}
function renderOverview(){
  var st=stats(), cs=chapterStats();
  var h='<h1 class="h1">总览</h1><p class="lead">选择一个章节进入，或使用顶部导航进入各功能模块。</p>';
  h+='<div class="stat-grid">'
    +'<div class="stat"><div class="num blue">'+st.practiced+'</div><div class="label">已练题数（选择+简答）</div></div>'
    +'<div class="stat"><div class="num '+(st.rate>=80?"good":st.rate>=60?"warn":"bad")+'">'+(st.practiced?st.rate+"%":"—")+'</div><div class="label">选择题正确率</div></div>'
    +'<div class="stat"><div class="num '+(st.wrong?"bad":"good")+'">'+st.wrong+'</div><div class="label">错题数（未掌握）</div></div>'
    +'<div class="stat"><div class="num '+(st.forget?"warn":"good")+'">'+st.forget+'</div><div class="label">待复习数（遗忘本）</div></div>'
    +'</div>';
  h+='<div class="section-title">章节入口</div><div class="ch-grid">';
  chapters.forEach(function(c){
    var s=cs[c.id];
    h+='<div class="ch-card" onclick="App.openChapter(\''+c.id+'\')">'
      +'<h3>'+esc(c.name)+'</h3>'
      +'<div class="ch-meta"><span>选择题 '+s.choice+'</span><span>简答题 '+s.sa+'</span><span>错题 '+s.wrong+'</span><span>待复习 '+s.forget+'</span></div>'
      +'</div>';
  });
  h+='</div>';
  h+='<div class="section-title">使用提示</div><div class="card small muted">'
    +'<p>· 选择题练习支持按章节、随机、错题重练；简答题抽背默认只显示题干，点“显示答案”再查看。'
    +'<br>· 错题本和遗忘本数据保存在本机浏览器，可随时“导出数据”备份，换设备后“导入数据”恢复。</p></div>';
  document.getElementById("main").innerHTML=h;
}
function openChapter(chId){
  kFilter=chId;
  renderKnowledge();
  refreshKList();
}

/* ================= 知识清单 ================= */
var kFilter="all", kSearch="", kExpanded={};
function knowledgeByChapter(chId){
  if(chId==="all") return knowledge;
  return knowledge.filter(function(k){return k.ch===chId;});
}
function renderKnowledge(){
  var rk=rateK();
  var h='<h1 class="h1">知识清单</h1><p class="lead">按章—节展示全部知识点：选择题考点显示结论，简答题显示题干与参考答案。可搜索、筛选、展开/收起，并对每条标记“会 / 模糊 / 忘记”。</p>';
  h+='<div class="toolbar">'
    +'<input class="search" id="kSearch" placeholder="搜索知识点或题干…" value="'+esc(kSearch)+'">'
    +'<div class="chips">'
    +'<button class="chip'+(kFilter==="all"?" active":"")+'" onclick="App.setKChapter(\'all\')">全部</button>';
  chapters.forEach(function(c){ h+='<button class="chip'+(kFilter===c.id?" active":"")+'" onclick="App.setKChapter(\''+c.id+'\')">'+esc(c.short)+'</button>'; });
  h+='</div>'
    +'<button class="btn btn-sm" onclick="App.expandK(true)">展开全部</button>'
    +'<button class="btn btn-sm" onclick="App.expandK(false)">收起全部</button>'
    +'</div>';
  h+='<div id="kList"></div>';
  document.getElementById("main").innerHTML=h;
}
function refreshKList(){
  var box=document.getElementById("kList");
  if(!box) return;
  var rk=rateK(), rs=rateS();
  var items=[];
  // 选择题考点
  knowledge.forEach(function(k){ if(kFilter!=="all" && k.ch!==kFilter) return; items.push({type:"k", k:k, sort:k.ch+"|"+k.sec+"|"+String(k.n).padStart(3,"0")}); });
  // 简答题
  shortAnswer.forEach(function(s){ if(kFilter!=="all" && s.ch!==kFilter) return; items.push({type:"s", s:s, sort:s.ch+"|"+s.sec+"|"+String(s.n).padStart(3,"0")}); });
  items.sort(function(a,b){ return a.sort<b.sort?-1:1; });

  var q=kSearch.trim().toLowerCase();
  var html="";
  var lastSec="";
  items.forEach(function(it){
    var txt, title, src, sec;
    if(it.type==="k"){ txt=it.k.content; title=it.k.title; sec=it.k.sec; src="选择P"+it.k.page; }
    else { txt=it.s.points.map(function(p){return p.t;}).join(" "); title=it.s.title; sec=it.s.sec; src="简答P"+it.s.page; }
    if(q && (title.toLowerCase().indexOf(q)<0 && txt.toLowerCase().indexOf(q)<0)) return;
    if(sec!==lastSec){ html+='<div class="section-title">'+esc(secName(sec))+'</div>'; lastSec=sec; }
    var id = it.type==="k"? it.k.id : it.s.id;
    var open = kExpanded[id] ? " open":"";
    var rating = it.type==="k" ? rk[id] : rs[id];
    html+='<div class="k-item">'
      +'<div class="k-head" onclick="App.toggleK(\''+id+'\')">'
      +'<span class="k-title">'+fmt(title)+'</span>'
      +'<span class="k-badges">'
      +(it.type==="k"?'<span class="badge src">考点 · '+esc(src)+'</span>':'<span class="badge src">简答 · '+esc(src)+'</span>')
      +(it.type==="s"&&it.s.ai?'<span class="badge ai">AI整理</span>':"")
      +'<span class="badge star">'+stars(it.type==="k"?it.k.imp:it.s.imp)+'</span>'
      +(rating?'<span class="badge key">'+esc(rating)+'</span>':"")
      +'</span></div>'
      +'<div class="k-body'+open+'">';
    if(it.type==="k"){
      html+='<p style="margin:4px 0">'+fmt(it.k.content)+'</p>';
      if(it.k.tags && it.k.tags.length) html+='<div class="tag-row">'+it.k.tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join("")+'</div>';
    } else {
      html+='<p class="small muted" style="margin:0 0 6px">参考答案（得分点）：</p>';
      html+='<ul class="k-points">'+it.s.points.map(function(p,i){return '<li>'+(p.key?'<span class="badge key">必背</span> ':"")+fmt(p.t)+'</li>';}).join("")+'</ul>';
    }
    html+='<div class="rating"><span class="rate-label">我的掌握度：</span>'
      +'<button class="rate-btn'+(rating==="会"?" active":"")+'" data-r="会" onclick="App.rateKItem(\''+it.type+'\',\''+id+'\',\'会\')">会</button>'
      +'<button class="rate-btn'+(rating==="模糊"?" active":"")+'" data-r="模糊" onclick="App.rateKItem(\''+it.type+'\',\''+id+'\',\'模糊\')">模糊</button>'
      +'<button class="rate-btn'+(rating==="忘记"?" active":"")+'" data-r="忘记" onclick="App.rateKItem(\''+it.type+'\',\''+id+'\',\'忘记\')">忘记</button>'
      +'</div></div></div>';
  });
  if(!html) html='<div class="empty"><div class="big">🔍</div>没有找到匹配的内容</div>';
  box.innerHTML=html;
}
function toggleK(id){ kExpanded[id]=!kExpanded[id]; refreshKList(); }
function expandK(on){ knowledge.forEach(function(k){kExpanded[k.id]=on;}); shortAnswer.forEach(function(s){kExpanded[s.id]=on;}); refreshKList(); }
function rateKItem(type,id,r){
  if(type==="k") setRateK(id,r); else setRateS(id,r);
  refreshKList();
}

window.App = {
  go:go, openChapter:openChapter, toggleK:toggleK, expandK:expandK, rateKItem:rateKItem,
  kFilter:null, refreshKList:refreshKList
};
/* ================= 选择题练习 ================= */
var cMode="chapter", cChs=chapters.map(function(c){return c.id;}), cCount=10, cs=null;
function choicePool(){ return choice.filter(function(q){ return cChs.indexOf(q.ch)>=0; }); }
function startChoice(){
  var list=[];
  if(cMode==="chapter") list=choicePool();
  else if(cMode==="random"){ var pool=shuffle(choicePool()); list = cCount>0? pool.slice(0,cCount) : pool; }
  else if(cMode==="wrong"){ list = wrongs().filter(function(w){return !w.mastered;}).map(function(w){return byId(choice,w.choiceId);}).filter(Boolean); }
  startChoiceWith(list);
}
function startChoiceWith(list){
  if(!list.length){ toast("没有可练习的题目"); return; }
  cs={list:list, idx:0, score:0, wrongs:[], cur:null};
  showQuestion(); renderChoice();
}
function showQuestion(){
  var q=cs.list[cs.idx];
  var opts=q.options.map(function(t,i){return {t:t, oi:i};});
  opts=shuffle(opts);
  var ansPos=-1; for(var i=0;i<opts.length;i++) if(opts[i].oi===q.ans) ansPos=i;
  cs.cur={opts:opts, ansPos:ansPos, selected:null, submitted:false};
}
function renderChoice(){
  var main=document.getElementById("main");
  if(cs){ main.innerHTML=choiceQuestionHtml(); }
  else { main.innerHTML=choiceConfigHtml(); }
}
function choiceConfigHtml(){
  var h='<h1 class="h1">选择题练习</h1><p class="lead">每次只显示一题，选择后提交，立即判定对错并显示解析。答错的题会自动进入错题本。</p>';
  h+='<div class="card"><div class="form-row"><span class="muted">练习方式：</span><div class="chips">'
    +'<button class="chip'+(cMode==="chapter"?" active":"")+'" onclick="App.cSetMode(\'chapter\')">按章节练习</button>'
    +'<button class="chip'+(cMode==="random"?" active":"")+'" onclick="App.cSetMode(\'random\')">随机练习</button>'
    +'<button class="chip'+(cMode==="wrong"?" active":"")+'" onclick="App.cSetMode(\'wrong\')">错题重练</button>'
    +'</div></div>';
  if(cMode!=="wrong"){
    h+='<div class="form-row"><span class="muted">选择章节：</span><div class="chips">';
    chapters.forEach(function(c){ h+='<button class="chip'+(cChs.indexOf(c.id)>=0?" active":"")+'" onclick="App.cToggleCh(\''+c.id+'\')">'+esc(c.short)+'</button>'; });
    h+='</div></div>';
  }
  if(cMode==="random"){
    h+='<div class="form-row"><span class="muted">题量：</span><div class="chips">'
      +[["10",10],["20",20],["50",50],["全部",0]].map(function(o){return '<button class="chip'+(cCount===o[1]?" active":"")+'" onclick="App.cSetCount('+o[1]+')">'+o[0]+'</button>';}).join("")
      +'</div></div>';
  }
  if(cMode==="wrong"){
    var n=wrongs().filter(function(w){return !w.mastered;}).length;
    h+='<div class="form-row"><span class="muted">当前未掌握错题：'+n+' 道</span></div>';
  }
  h+='<div class="form-row"><button class="btn btn-primary" onclick="App.cStart()">开始练习</button></div></div>';
  return h;
}
function choiceQuestionHtml(){
  var total=cs.list.length, q=cs.list[cs.idx], cur=cs.cur;
  var prog=cs.idx; var barW=Math.round((cs.idx)/total*100);
  var h='<div class="q-card">';
  h+='<div class="progress"><span>第 '+(cs.idx+1)+' / '+total+' 题</span><span class="muted">已对 '+cs.score+' 题</span><span class="bar"><span style="width:'+barW+'%"></span></span><button class="btn btn-sm btn-ghost" onclick="App.cExit()">退出练习</button></div>';
  h+='<div class="q-stem">'+fmt(q.stem)+'</div>';
  var labels=["A","B","C","D"];
  cur.opts.forEach(function(o,i){
    var cls="opt";
    if(cur.submitted){
      cls+=" disabled";
      if(i===cur.ansPos) cls+=" correct";
      else if(i===cur.selected) cls+=" wrong";
    } else if(cur.selected===i) cls+=" selected";
    h+='<button class="'+cls+'" onclick="App.cSelect('+i+')"><span class="opt-label">'+labels[i]+'</span>'+fmt(o.t)+'</button>';
  });
  if(!cur.submitted){
    h+='<div class="form-row"><button class="btn btn-primary" '+(cur.selected===null?"disabled":"")+' onclick="App.cSubmit()">提交答案</button></div>';
  } else {
    var ok=cur.selected===cur.ansPos;
    h+='<div class="feedback '+(ok?"good":"bad")+'">'
      +'<div class="fb-title">'+(ok?"✔ 回答正确":"✘ 回答错误")+'</div>'
      +'<div>正确答案：<b>'+labels[cur.ansPos]+'</b> · '+fmt(q.options[q.ans])+'</div>';
    if(!ok) h+='<div>你的选择：<b>'+labels[cur.selected]+'</b> · '+fmt(q.options[cur.opts[cur.selected].oi])+'</div>';
    h+='<div class="explain"><b>解析：</b>'+fmt(q.exp)+'</div>';
    var sec=secName(q.sec);
    h+='<div class="tag-row"><span class="badge src">考点 · '+esc(sec)+' · 选择P'+q.page+'</span><span class="badge star">'+stars(q.imp)+'</span></div>';
    h+='<div class="form-row"><button class="btn btn-primary" onclick="App.cNext()">'+(cs.idx+1>=total?"查看结果":"下一题")+'</button></div>';
    h+='</div>';
  }
  h+='</div>';
  return h;
}
function cSelect(i){ if(!cs||cs.cur.submitted) return; cs.cur.selected=i; renderChoice(); }
function cSubmit(){
  if(!cs||cs.cur.selected===null||cs.cur.submitted) return;
  var q=cs.list[cs.idx], cur=cs.cur;
  cur.submitted=true;
  var ok=cur.selected===cur.ansPos;
  if(ok){ cs.score++; }
  else { addWrong(q.id, cur.opts[cur.selected].oi, q.ans); cs.wrongs.push(q.id); }
  logChoice(q.id, ok);
  renderChoice();
}
function cNext(){
  if(!cs) return;
  cs.idx++;
  if(cs.idx>=cs.list.length){ renderChoiceSummary(); return; }
  showQuestion(); renderChoice();
}
function renderChoiceSummary(){
  var total=cs.list.length, score=cs.score;
  var h='<div class="card"><h1 class="h1">本轮完成</h1>';
  h+='<div class="result-grid">'
    +'<div class="stat"><div class="num blue">'+total+'</div><div class="label">总题数</div></div>'
    +'<div class="stat"><div class="num '+(score===total?"good":score>=total/2?"warn":"bad")+'">'+score+'</div><div class="label">答对</div></div>'
    +'<div class="stat"><div class="num '+(total-score?"bad":"good")+'">'+(total-score)+'</div><div class="label">答错</div></div>'
    +'<div class="stat"><div class="num blue">'+pct(score,total)+'%</div><div class="label">正确率</div></div>'
    +'</div>';
  if(cs.wrongs.length){
    h+='<div class="section-title">错题列表（已自动收入错题本）</div>';
    cs.wrongs.forEach(function(id){ var q=byId(choice,id); if(!q) return;
      h+='<div class="wrong-item"><div class="q">'+fmt(q.stem)+'</div><div class="muted small">正确答案：'+fmt(q.options[q.ans])+'</div></div>';
    });
  } else h+='<div class="empty"><div class="big">🎉</div>全部答对！</div>';
  h+='<div class="form-row"><button class="btn btn-primary" onclick="App.cStart()">再来一组</button><button class="btn" onclick="App.cExit()">返回</button></div>';
  h+='</div>';
  var main=document.getElementById("main"); main.innerHTML=h; cs=null;
}
function cExit(){ cs=null; renderChoice(); }
function cSetMode(m){ cMode=m; if(m==="wrong") cChs=chapters.map(function(c){return c.id;}); renderChoice(); }
function cToggleCh(id){ var i=cChs.indexOf(id); if(i>=0) cChs.splice(i,1); else cChs.push(id); renderChoice(); }
function cSetCount(n){ cCount=n; renderChoice(); }

/* ================= 简答题抽背 ================= */
var sChs=chapters.map(function(c){return c.id;}), sStars=["1","2","3"], sOrder="random", ss=null;
function saPool(){ return shortAnswer.filter(function(s){ return sChs.indexOf(s.ch)>=0 && sStars.indexOf(String(s.imp))>=0; }); }
function startSA(){
  var list=saPool();
  if(sOrder==="顺序"){ list=list.slice().sort(function(a,b){ return a.ch===b.ch? (a.sec===b.sec? a.n-b.n : (a.sec<b.sec?-1:1)) : (a.ch<b.ch?-1:1); }); }
  else list=shuffle(list);
  if(!list.length){ toast("没有符合条件的题目"); return; }
  ss={list:list, idx:0, revealed:false};
  renderSA();
}
function renderSA(){
  var main=document.getElementById("main");
  var h='<div class="method-box"><h4>📌 主观题答题三步法（资料开篇）</h4>'
    + D.meta.method.map(function(m){return '<p>'+esc(m)+'</p>';}).join("")
    +'</div>';
  if(ss){ h+=saQuestionHtml(); }
  else { h+=saConfigHtml(); }
  main.innerHTML=h;
}
function saConfigHtml(){
  var h='<h1 class="h1">简答题抽背</h1><p class="lead">默认只显示题干，思考后点“显示答案”；答案已按得分点拆分，必背关键词加粗标红。自评“模糊/忘记”会自动进入遗忘本。</p>';
  h+='<div class="card"><div class="form-row"><span class="muted">选择章节：</span><div class="chips">';
  chapters.forEach(function(c){ if(c.id==="ch0") return; h+='<button class="chip'+(sChs.indexOf(c.id)>=0?" active":"")+'" onclick="App.sToggleCh(\''+c.id+'\')">'+esc(c.short)+'</button>'; });
  h+='</div></div>';
  h+='<div class="form-row"><span class="muted">重点等级：</span><div class="chips">'
    +'<button class="chip'+(sStars.indexOf("3")>=0?" active":"")+'" onclick="App.sToggleStar(\'3\')">★★★</button>'
    +'<button class="chip'+(sStars.indexOf("2")>=0?" active":"")+'" onclick="App.sToggleStar(\'2\')">★★</button>'
    +'<button class="chip'+(sStars.indexOf("1")>=0?" active":"")+'" onclick="App.sToggleStar(\'1\')">★</button>'
    +'</div></div>';
  h+='<div class="form-row"><span class="muted">出题顺序：</span><div class="chips">'
    +'<button class="chip'+(sOrder==="random"?" active":"")+'" onclick="App.sSetOrder(\'random\')">随机</button>'
    +'<button class="chip'+(sOrder==="顺序"?" active":"")+'" onclick="App.sSetOrder(\'顺序\')">顺序</button>'
    +'</div></div>';
  h+='<div class="form-row"><span class="muted">符合条件：'+saPool().length+' 题</span></div>';
  h+='<div class="form-row"><button class="btn btn-primary" onclick="App.sStart()">开始抽背</button></div></div>';
  return h;
}
function saQuestionHtml(){
  var total=ss.list.length, s=ss.list[ss.idx];
  var h='<div class="q-card"><div class="progress"><span>第 '+(ss.idx+1)+' / '+total+' 题</span><span class="muted">'+esc(secName(s.sec))+'</span><button class="btn btn-sm btn-ghost" onclick="App.sExit()">退出抽背</button></div>';
  h+='<div class="q-stem">'+fmt(s.title)+'</div>';
  h+='<div class="tag-row"><span class="badge src">简答P'+s.page+'</span><span class="badge star">'+stars(s.imp)+'</span>'+(s.ai?'<span class="badge ai">AI整理</span>':"")+'</div>';
  if(!ss.revealed){
    h+='<div class="form-row"><button class="btn btn-primary" onclick="App.sShow()">显示答案</button></div>';
  } else {
    h+='<div class="answer-panel"><div class="small muted">参考答案（得分点，共 '+s.points.length+' 点）：</div><ul class="pts">'
      + s.points.map(function(p){ return '<li>'+(p.key?'<span class="badge key">必背</span> ':"")+fmt(p.t)+'</li>'; }).join("")
      +'</ul></div>';
    h+='<div class="rating" style="margin-top:14px"><span class="rate-label">我的掌握度：</span>'
      +'<button class="rate-btn" onclick="App.sRate(\'会\')">会</button>'
      +'<button class="rate-btn" onclick="App.sRate(\'模糊\')">模糊</button>'
      +'<button class="rate-btn" onclick="App.sRate(\'忘记\')">忘记</button>'
      +'</div>';
  }
  h+='<div class="form-row" style="margin-top:14px">'
    +'<button class="btn" onclick="App.sPrev()" '+(ss.idx===0?"disabled":"")+'>上一题</button>'
    +'<button class="btn" onclick="App.sNext()" '+(ss.idx+1>=total?"disabled":"")+'>下一题</button>'
    +'</div></div>';
  return h;
}
function sShow(){ if(ss){ ss.revealed=true; renderSA(); } }
function sRate(r){ if(!ss) return; setRateS(ss.list[ss.idx].id, r); if(ss.idx+1<ss.list.length){ ss.idx++; ss.revealed=false; } else { var main=document.getElementById("main"); main.innerHTML='<div class="card"><h1 class="h1">本轮抽背完成</h1><div class="empty"><div class="big">🎉</div>本轮 '+ss.list.length+' 题已全部过一遍</div><div class="form-row"><button class="btn btn-primary" onclick="App.sStart()">再来一组</button><button class="btn" onclick="App.sExit()">返回</button></div></div>'; ss=null; return; } renderSA(); }
function sPrev(){ if(!ss||ss.idx===0) return; ss.idx--; ss.revealed=false; renderSA(); }
function sNext(){ if(!ss||ss.idx+1>=ss.list.length) return; ss.idx++; ss.revealed=false; renderSA(); }
function sExit(){ ss=null; renderSA(); }
function sToggleCh(id){ var i=sChs.indexOf(id); if(i>=0) sChs.splice(i,1); else sChs.push(id); renderSA(); }
function sToggleStar(st){ var i=sStars.indexOf(st); if(i>=0) sStars.splice(i,1); else sStars.push(st); renderSA(); }
function sSetOrder(o){ sOrder=o; renderSA(); }
/* ================= 错题本 ================= */
var wFilter="all";
function wrongChapters(){
  var set={};
  wrongs().forEach(function(w){ var q=byId(choice,w.choiceId); if(q) set[q.ch]=true; });
  return chapters.filter(function(c){ return set[c.id]; });
}
function renderWrong(){
  var list=wrongs();
  var main=document.getElementById("main");
  var h='<h1 class="h1">错题本</h1><p class="lead">选择题答错会自动收入，保存题干、你的错误选项、正确答案、解析、错误次数与最近作答时间。答对不会自动删除，由你决定是否移出或标记已掌握。</p>';
  h+='<div class="toolbar"><div class="chips"><button class="chip'+(wFilter==="all"?" active":"")+'" onclick="App.wFilter(\'all\')">全部</button>';
  wrongChapters().forEach(function(c){ h+='<button class="chip'+(wFilter===c.id?" active":"")+'" onclick="App.wFilter(\''+c.id+'\')">'+esc(c.short)+'</button>'; });
  h+='</div><button class="btn btn-primary" onclick="App.wRedoAll()">重做全部未掌握错题</button></div>';
  var active=list.filter(function(e){return !e.mastered;}).length;
  if(list.length===0){
    h+='<div class="empty"><div class="big">📘</div>还没有错题。去选择题练习吧，答错的题会自动出现在这里。</div>';
  } else {
    h+='<div class="section-title">未掌握 '+active+' 道 · 共 '+list.length+' 道</div>';
    var shown=list.filter(function(e){ return wFilter==="all" || (byId(choice,e.choiceId)&&byId(choice,e.choiceId).ch===wFilter); });
    if(!shown.length) shown=list;
    shown.forEach(function(e){
      var q=byId(choice,e.choiceId); if(!q) return;
      var ch=chShort(q.ch);
      h+='<div class="wrong-item">'
        +'<div class="q">'+fmt(q.stem)+'</div>'
        +'<div class="tag-row"><span class="badge src">'+esc(ch)+' · '+esc(secName(q.sec))+' · 选择P'+q.page+'</span>'
        +'<span class="badge src">错误 '+e.wrongCount+' 次</span>'
        +'<span class="badge src">最近 '+fmtTime(e.lastTime)+'</span>'
        +(e.mastered?'<span class="badge key">已掌握</span>':"")
        +'</div>'
        +'<div class="small">你的错误选项：<b style="color:var(--bad)">'+fmt(q.options[e.myAns])+'</b></div>'
        +'<div class="small">正确答案：<b style="color:var(--good)">'+fmt(q.options[e.correctAns])+'</b></div>'
        +'<div class="small explain"><b>解析：</b>'+fmt(q.exp)+'</div>'
        +'<div class="form-row">'
        +'<button class="btn btn-sm" onclick="App.wRedo(\''+e.choiceId+'\')">重新做</button>'
        +'<button class="btn btn-sm" onclick="App.wToForget(\''+e.choiceId+'\')">加入遗忘本</button>'
        +'<button class="btn btn-sm" onclick="App.wMaster(\''+e.id+'\')">'+(e.mastered?"取消已掌握":"标记已掌握")+'</button>'
        +'<button class="btn btn-sm btn-danger" onclick="App.wRemove(\''+e.id+'\')">移出错题本</button>'
        +'</div></div>';
    });
  }
  main.innerHTML=h;
}
function wFilter(ch){ wFilter=ch; renderWrong(); }
function wRedoAll(){ var list=wrongs().filter(function(w){return !w.mastered;}).map(function(w){return byId(choice,w.choiceId);}).filter(Boolean); startChoiceWith(list); renderChoice(); }
function wRedo(id){ var q=byId(choice,id); if(q) startChoiceWith([q]); renderChoice(); }
function wRemove(id){ save(K.wrong, wrongs().filter(function(e){return e.id!==id;})); toast("已移出错题本"); renderWrong(); }
function wMaster(id){ var list=wrongs(); for(var i=0;i<list.length;i++) if(list[i].id===id) list[i].mastered=!list[i].mastered; save(K.wrong,list); renderWrong(); }
function wToForget(id){ var q=byId(choice,id); if(q){ forgetUpsert("choice", id, q.ch, q.stem, ""); toast("已加入遗忘本"); } }

/* ================= 遗忘本 ================= */
var fSearch="";
function kindLabel(k){ return k==="sa"?"简答":(k==="knowledge"?"考点":(k==="choice"?"选择题":"手动")); }
function renderForget(){
  var main=document.getElementById("main");
  var h='<h1 class="h1">遗忘本</h1><p class="lead">简答题自评“模糊/忘记”、知识点标记“模糊/忘记”会自动进入这里；也可手动加入选择题错题或自己新增知识点。</p>';
  h+='<div class="toolbar"><input class="search" id="fSearch" placeholder="搜索遗忘本…" value="'+esc(fSearch)+'"></div>';
  h+='<div class="card"><div class="small muted" style="margin-bottom:8px">手动新增“我忘了的知识点”：</div>'
    +'<div class="form-row"><input id="fTitle" placeholder="知识点内容（必填）" style="flex:2;min-width:220px">'
    +'<select id="fCh">'+chapters.map(function(c){return '<option value="'+c.id+'">'+esc(c.short)+'</option>';}).join("")+'</select></div>'
    +'<div class="form-row"><textarea id="fNote" placeholder="备注（可选）"></textarea></div>'
    +'<div class="form-row"><button class="btn btn-primary" onclick="App.fAdd()">添加</button></div></div>';
  h+='<div id="fList"></div>';
  main.innerHTML=h;
  refreshFList();
}
function refreshFList(){
  var box=document.getElementById("fList"); if(!box) return;
  var list=forgets(); var q=fSearch.trim().toLowerCase();
  if(q) list=list.filter(function(e){ return e.title.toLowerCase().indexOf(q)>=0 || (e.note||"").toLowerCase().indexOf(q)>=0; });
  var active=list.filter(function(e){return !e.mastered;}).length;
  var head='<div class="section-title">共 '+list.length+' 条 · 待复习 '+active+' 条</div>';
  var html="";
  list.forEach(function(e){
    html+='<div class="wrong-item">'
      +'<div class="q">'+fmt(e.title)+'</div>'
      +'<div class="tag-row"><span class="badge src">'+kindLabel(e.kind)+'</span>'
      +(e.chapter?'<span class="badge src">'+esc(chShort(e.chapter))+'</span>':"")
      +'<span class="badge src">'+fmtTime(e.addedAt)+'</span>'
      +(e.mastered?'<span class="badge key">已掌握</span>':"")
      +'</div>'
      +(e.note?'<div class="small muted">备注：'+fmt(e.note)+'</div>':"")
      +'<div class="form-row">'
      +'<button class="btn btn-sm" onclick="App.fEdit(\''+e.id+'\')">编辑</button>'
      +'<button class="btn btn-sm" onclick="App.fMaster(\''+e.id+'\')">'+(e.mastered?"取消已掌握":"标记已掌握")+'</button>'
      +'<button class="btn btn-sm btn-danger" onclick="App.fDelete(\''+e.id+'\')">删除</button>'
      +'</div></div>';
  });
  box.innerHTML = html ? head+html : head+'<div class="empty"><div class="big">🧠</div>遗忘本是空的，去标记一些“模糊/忘记”吧。</div>';
}
function fAdd(){
  var t=document.getElementById("fTitle").value.trim();
  if(!t){ toast("请填写知识点内容"); return; }
  var ch=document.getElementById("fCh").value;
  var n=document.getElementById("fNote").value.trim();
  var list=forgets();
  list.push({id:uid(), kind:"manual", refId:uid(), chapter:ch, title:t, note:n, addedAt:Date.now(), mastered:false});
  save(K.forget,list);
  document.getElementById("fTitle").value=""; document.getElementById("fNote").value="";
  toast("已添加"); refreshFList();
}
function fDelete(id){ save(K.forget, forgets().filter(function(e){return e.id!==id;})); toast("已删除"); refreshFList(); }
function fMaster(id){ var list=forgets(); for(var i=0;i<list.length;i++) if(list[i].id===id) list[i].mastered=!list[i].mastered; save(K.forget,list); refreshFList(); }
function fEdit(id){
  var list=forgets(); var e=null; for(var i=0;i<list.length;i++) if(list[i].id===id) e=list[i];
  if(!e) return;
  var nt = (e.kind==="manual") ? prompt("编辑知识点内容：", e.title) : null;
  var nn = prompt("编辑备注（可留空，取消则不改）：", e.note||"");
  if(nt===null && nn===null){ return; }
  if(nt!==null && nt.trim()!=="") e.title=nt.trim();
  if(nn!==null) e.note=nn.trim();
  save(K.forget,list); refreshFList();
}

/* ================= 导入 / 导出 ================= */
function exportData(){
  var data={exportedAt:fmtTime(Date.now()), version:1, data:{ma_knowledge_rating:rateK(), ma_sa_rating:rateS(), ma_choice_log:logC(), ma_wrong:wrongs(), ma_forget:forgets()}};
  var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a"); a.href=url; a.download="马原复习数据.json";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url);},500);
  toast("已导出 JSON 文件");
}
function importData(file){
  var r=new FileReader();
  r.onload=function(){
    try{
      var obj=JSON.parse(r.result);
      var d=obj.data||obj;
      var map={ma_knowledge_rating:K.rateK, ma_sa_rating:K.rateS, ma_choice_log:K.logC, ma_wrong:K.wrong, ma_forget:K.forget};
      var count=0;
      for(var key in map){ if(d[key]){ save(map[key], d[key]); count++; } }
      if(!count){ toast("文件里没有可导入的学习数据"); return; }
      toast("导入成功");
      render("overview");
    }catch(e){ toast("导入失败：文件格式不正确"); }
  };
  r.readAsText(file,"utf-8");
}

/* ================= 视图接线与初始化 ================= */
function wireView(view){
  if(view==="knowledge"){
    refreshKList();
    var si=document.getElementById("kSearch");
    if(si) si.oninput=function(){ kSearch=si.value; refreshKList(); };
  }
  if(view==="forget"){
    var fi=document.getElementById("fSearch");
    if(fi) fi.oninput=function(){ fSearch=fi.value; refreshFList(); };
  }
}
function setKChapter(ch){ kFilter=ch; render("knowledge"); }

/* 扩展全局 App */
App.cSetMode=cSetMode; App.cToggleCh=cToggleCh; App.cSetCount=cSetCount; App.cStart=startChoice;
App.cSelect=cSelect; App.cSubmit=cSubmit; App.cNext=cNext; App.cExit=cExit;
App.sStart=startSA; App.sShow=sShow; App.sRate=sRate; App.sPrev=sPrev; App.sNext=sNext; App.sExit=sExit;
App.sToggleCh=sToggleCh; App.sToggleStar=sToggleStar; App.sSetOrder=sSetOrder;
App.wFilter=wFilter; App.wRedoAll=wRedoAll; App.wRedo=wRedo; App.wRemove=wRemove; App.wMaster=wMaster; App.wToForget=wToForget;
App.fAdd=fAdd; App.fDelete=fDelete; App.fMaster=fMaster; App.fEdit=fEdit;
App.setKChapter=setKChapter; App.exportData=exportData; App.importData=importData;

/* 绑定导航与导入导出 */
document.addEventListener("DOMContentLoaded", function(){});
(function init(){
  var nav=document.getElementById("nav");
  nav.addEventListener("click", function(e){
    var b=e.target.closest?e.target.closest(".nav-btn"):null;
    if(b) render(b.getAttribute("data-view"));
  });
  document.getElementById("exportBtn").addEventListener("click", exportData);
  document.getElementById("importBtn").addEventListener("click", function(){ document.getElementById("importFile").click(); });
  document.getElementById("importFile").addEventListener("change", function(e){ if(e.target.files&&e.target.files[0]) importData(e.target.files[0]); e.target.value=""; });
  render("overview");
})();
})();