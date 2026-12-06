/* ================= 随堂题 / 读后自测 ================= */
(function(){
'use strict';
const KEY = 'hlm3.quiz.v1';
const $  = (s, r) => (r || document).querySelector(s);

/* ---------- 题库 ---------- */
const QS = [
{
  id:'q1', no:'一', title:'王熙凤出场', score:'4 分',
  stem:'第三回中，作者是如何描写王熙凤的出场的？塑造了一个怎样的王熙凤形象？',
  material:'',
  items:[{
    label:'作答（任举三点即可，须结合原文）',
    ph:'例如：未见其人先闻其声……',
    kws:['先声','未闻','肖像','服饰','装扮','语言','动作','衬托','反衬','侧面','凤辣子','贾母','张扬','精明','逢迎','泼辣','机变','气势','奢华'],
    ans:`<h4>参考答案</h4>
<ol>
<li><b>未见其人，先闻其声。</b>黛玉初见贾母，满屋人「皆敛声屏气，恭肃严整」，忽听后院一声「我来迟了，不曾迎接远客」，人还未露面，笑语先到。既写出她地位特殊、深得贾母宠爱，也写出她行事张扬、毫不收敛。</li>
<li><b>以众人之肃静反衬她的放诞。</b>一屋屏声敛气，独她高声说笑，冷热相形，人物的突出不待作者出面已自见。</li>
<li><b>肖像与服饰。</b>「彩绣辉煌，恍若神妃仙子」，金丝八宝攒珠髻、朝阳五凤挂珠钗、赤金盘螭璎珞圈、缕金百蝶穿花大红洋缎窄裉袄、五彩刻丝石青银鼠褂、翡翠撒花洋绉裙——地位之尊与奢华炫耀并见；容貌「一双丹凤三角眼，两弯柳叶吊梢眉」「粉面含春威不露，丹唇未启笑先闻」，美而有威，笑里藏锋。</li>
<li><b>借贾母之口侧面点染。</b>「有名的泼皮破落户儿」「凤辣子」，语似贬抑，实是溺爱的戏称，既点出泼辣，也补出她在贾母心上的分量。</li>
<li><b>语言与动作。</b>先赞黛玉「标致」，随即一转「竟不像老祖宗的外孙女儿，竟是个嫡亲的孙女」，一句奉承贾母、一句安抚三春；又为黛玉拭泪，听贾母一说即「忙转悲为喜」，自责「竟忘记了老祖宗，该打，该打」；随后以当家奶奶的身份安排住处、吩咐婆子。王夫人一提给黛玉裁衣裳，她当即应「这倒是我先料着了……我已预备下了」。一串言笑、眼泪与吩咐，见其八面玲珑、机变逢迎，也见其借机显示当家的权势。</li>
</ol>
<p><b>形象概括</b>：容貌美丽、衣着华贵，精明能干、八面玲珑，刁钻狡黠、机变逢迎。</p>
<p class="note">评分：写法任举三点各 1 分，形象概括 1 分，结合原文语句 1 分。</p>`
  }]
},
{
  id:'q2', no:'二', title:'《西江月》与「背面敷粉」', score:'4 分',
  stem:'背面敷粉法是中国古典小说的常用技法。周汝昌先生认为，该方法「是一种从反面来烘染人物的奇招」，《红楼梦》中「拿宝玉作例最是醒目」。请从下面三句中<em>任选一句</em>，题写批语，解说这一手法的运用。',
  material:'无故寻愁觅恨，有时似傻如狂。纵然生得好皮囊，<em>腹内原来草莽</em>。\n潦倒不通世务，愚顽怕读文章。<em>行为偏僻性乖张，那管世人诽谤！</em>',
  pick:{ label:'我选的是哪一句（三选一）', options:['① 无故寻愁觅恨','② 腹内原来草莽','③ 行为偏僻性乖张，那管世人诽谤'] },
  items:[{
    label:'作答（反面写了什么 → 正面写了什么 → 突出什么特点 → 有何效果，四点各 1 分）',
    ph:'先说世人之口贬的是什么，再说它其实写出了什么……',
    kws:['反面','正面','贬','褒','世人','旁人','叛逆','才','痴','平等','孤高','草莽','诽谤','科举','时文'],
    ans:`<h4>参考答案（三句任选其一，按你选的那句对照）</h4>
<p><b>①「无故寻愁觅恨」</b><br>字面是旁人眼中宝玉的怪相：过着富贵闲人的日子，却常没来由地发愁、哀伤，近乎傻狂（反面）。其实写的是他与旁人不同——他肯为身边的一切动情、设身处地：与鱼儿说话，参与葬花，听说别人都没有玉便摔自己的玉（正面）。这就烘染出他痴于情、重平等、不循常理的性情（特点）。以旁人的不解作贬，愈见其真，是似骂实褒（效果）。</p>
<p><b>②「腹内原来草莽」</b><br>字面是世人讥他空有好皮囊、胸无点墨（反面）。实写他才华横溢：为大观园题额拟联，作《芙蓉女儿诔》，杂学旁收，连宝钗也说他懂得多（正面）。这就突出他不肯走仕途经济一路的叛逆（特点）。以世人之见作贬，反衬出他的真才与世人的误解，表面是贬，实为褒（效果）。</p>
<p><b>③「行为偏僻性乖张，那管世人诽谤」</b><br>字面是世人骂他行事不合常轨、性情乖张，全不顾旁人非议（反面）。实则写他不肯随俗俯就：不读科举时文，不与贾雨村一路的禄蠹往来，宁可被目为「无能」「不肖」（正面）。由此更见其独立不迁、不与世俗妥协的叛逆（特点）。借世人之口作贬，愈显其孤高可贵，也照出正统舆论对异端的压迫（效果）。</p>`
  }]
},
{
  id:'q3', no:'三', title:'林黛玉的两句话', score:'4 分',
  stem:'同一回里，同一个人，回答贾母与回答宝玉，说法一变。这两句改口反映了她怎样的身份和性格？',
  material:'① 只刚念了《四书》。\n② 不曾读，只上了一年学，些许认得几个字。',
  items:[{
    label:'作答',
    ph:'想一想：她为什么改口？',
    kws:['改口','贾母','宝玉','四书','留心','在意','谨慎','步步','寄人篱下','身份','教养','收敛','读书'],
    ans:`<h4>参考答案</h4>
<ol>
<li>第一句是对外祖母的问话，照实而答，不掩不夸。可见她本出读书人家，自幼识字，也见初见长辈时规矩有礼、应答得体。</li>
<li>第二句是对宝玉的问话，同一件事却往低处说了一大截。改口的缘由在中间那一节：她问姊妹们读什么书，贾母说「读的是什么书，不过是认得两个字，不是睁眼的瞎子罢了」，她听出贾母并不看重女子读书，便连忙改口。这一改，正见其「步步留心，时时在意，不肯轻易多说一句话，多行一步路」的谨慎，也见其寄人篱下、唯恐一言失当的心境。</li>
</ol>
<p class="note">评分：两处说法各 1 分（须指出改口及其直接原因），性格概括 2 分。</p>`
  }]
},
{
  id:'q4', no:'四', title:'人物关系', score:'单选', type:'choice',
  stem:'下列人物关系分析不正确的一组是（　）',
  options:['A．王夫人—薛姨妈（姐妹）','B．贾迎春—贾惜春（同父异母姐妹）','C．贾雨村—林黛玉（师生）','D．贾宝玉—贾探春（同父异母兄妹）'],
  answer:1,
  explain:'迎春是贾赦之女，惜春是贾敬之女（贾珍之妹），二人是堂姐妹，并非同父异母，故 B 项错。A 王夫人与薛姨妈是亲姐妹；C 贾雨村曾任黛玉塾师；D 宝玉与探春同为贾政之子女、异母兄妹。'
}
];

/* ---------- 状态 ---------- */
let S = load() || fresh();
function fresh(){ return { v:1, q1:{}, q2:{}, q3:{}, q4:{}, t:0 }; }
function load(){ try{ const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; }catch(e){ return null; } }
let tm = null;
function save(){ S.t = Date.now(); try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function saveSoon(){ clearTimeout(tm); tm = setTimeout(save, 300); }
function done(id){ return !!(S[id] && S[id].status); }

/* ---------- 落点 ---------- */
const ANCHORS = [ {line:56, ids:['q1']}, {line:121, ids:['q2']}, {line:132, ids:['q3','q4']} ];

/* ---------- 敷衍识别 ---------- */
function junk(s, stem){
  const t = (s||'').trim();
  if (!t) return '这一题还是空的，写一句再交吧。';
  const bare = t.replace(/[\s\p{P}]/gu, '');
  if (bare.length < 2) return '只写了符号，补一句自己的话。';
  if (/^[0-9\s\p{P}]+$/u.test(t)) return '只填了数字，这不算回答。';
  if (/(.)\1{5,}/u.test(bare)) return '全是重复的字，请认真作答。';
  const BL = /^(不知道|不会|不会写|不会做|不想写|不想做|懒得写|懒得|随便|不懂|没兴趣|没想法|略|无|123|abc|test|aaa|hhh|hh|哈哈|呵呵|额|嗯)$/i;
  if (bare.length <= 8 && BL.test(bare)) return '这句不像是答案，写点具体的分析。';
  if (bare.length <= 4 && /^(不知道|不会|不想|懒得|随便|没兴趣)/.test(bare)) return '这句不像是答案，写点具体的分析。';
  if (bare.length < 6) return '太短了，再写一句完整的。';
  if (stem && t.length > 14 && stem.indexOf(t.slice(0, 14)) >= 0) return '这是照抄题干，用自己的话说。';
  return '';
}
function hitKw(t, kws){ return kws.some(k => t.indexOf(k) >= 0); }

/* ---------- 渲染 ---------- */
function el(html){ const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
let toastT = null;
function toast(msg){
  let n = document.getElementById('qtoast');
  if (!n){
    n = el('<div id="qtoast" class="note" style="position:sticky;bottom:0;background:#f7e8cf;border:1px solid #d9b878;padding:.5em .7em;margin-top:.6em;border-radius:4px"></div>');
    document.getElementById('qbody').appendChild(n);
  }
  n.textContent = msg;
  clearTimeout(toastT);
  toastT = setTimeout(() => { n.textContent = ''; n.style.display = 'none'; }, 4000);
  n.style.display = 'block';
}

function buildQ(q){
  const wrap = el(`<div class="q" data-id="${q.id}"></div>`);
  wrap.appendChild(el(`<div class="ttl">${q.no}、${q.title}<span style="font-weight:400;color:#8a7660;font-size:.85em"> · ${q.score}</span></div>`));
  wrap.appendChild(el(`<div class="stem">${q.stem}</div>`));
  if (q.material) wrap.appendChild(el(`<div class="mat">${q.material}</div>`));
  if (q.pick){
    const pf = el(`<div class="f"><div class="lb">${q.pick.label}</div></div>`);
    S[q.id] = S[q.id] || {};
    const curPick = S[q.id].pick;
    q.pick.options.forEach((o, i) => {
      const lb = el(`<label class="opt"><input type="radio" name="${q.id}_pick" value="${i}">${o}</label>`);
      pf.appendChild(lb);
    });
    wrap.appendChild(pf);
    pf.querySelectorAll('input').forEach((r, i) => {
      if (curPick === i) r.checked = true;
      r.onchange = () => {
        S[q.id].pick = i;
        if (!S[q.id].status) S[q.id].status = 'draft';
        saveSoon();
      };
    });
  }

  if (q.type === 'choice'){
    const box = el('<div class="f"></div>');
    q.options.forEach((o, i) => box.appendChild(el(
      `<label class="opt"><input type="radio" name="${q.id}" value="${i}">${o}</label>`)));
    wrap.appendChild(box);
    wrap.appendChild(el(`<div class="res" id="${q.id}_res"></div>`));
    box.addEventListener('change', e => {
      const v = +e.target.value;
      S[q.id] = { status:'submitted', choice:v, time:Date.now() };
      save(); showChoice(q, v);
      refreshSkip();
    });
    return wrap;
  }

  const store = S[q.id];
  q.items.forEach((it, i) => {
    const f = el(`<div class="f" data-i="${i}"></div>`);
    if (it.label) f.appendChild(el(`<div class="lb">${it.label}</div>`));
    const ta = document.createElement('textarea');
    ta.placeholder = it.ph || '';
    ta.addEventListener('input', () => {
      S[q.id].draft = S[q.id].draft || [];
      S[q.id].draft[i] = ta.value;
      if (!S[q.id].status) S[q.id].status = 'draft';
      saveSoon(); refreshSkip();
    });
    f.appendChild(ta);
    f.appendChild(el(`<div class="err"></div>`));
    f.appendChild(el(`<div class="warn">答案里没看到与这道题相关的分析，确认要提交吗？
      <button class="b ghost sure" style="margin-left:.6em">仍然提交</button></div>`));
    f.appendChild(el(`<div class="ans">${it.ans || ''}</div>`));
    wrap.appendChild(f);

    const v0 = (store && store.draft && store.draft[i]) || (store && store.texts && store.texts[i]) || '';
    if (v0) ta.value = v0;
  });

  const row = el(`<div class="row">
      <button class="b go">提交</button>
      <button class="b ghost noidea">我确实不会</button>
    </div>`);
  wrap.appendChild(row);
  if (q.note) wrap.appendChild(el(`<div class="note">${q.note}</div>`));
  const cont = el(`<div class="row sticky" style="display:none"><button class="b nextline">继续阅读</button></div>`);
  wrap.appendChild(cont);

  const tas = () => Array.from(wrap.querySelectorAll('textarea'));
  const setAns = on => wrap.querySelectorAll('.ans').forEach(a => a.style.display = on ? 'block' : 'none');

  function submit(force){
    const vs = tas().map(t => t.value);
    if (q.pick && S[q.id].pick == null){ toast('先在上面选一句，再作答。'); return; }
    let badIdx = -1, msg = '';
    vs.forEach((v, i) => { const m = junk(v, q.stem); if (m && badIdx < 0){ badIdx = i; msg = m; } });
    if (badIdx >= 0){
      const f = wrap.querySelectorAll('.f')[badIdx];
      const e = f.querySelector('.err');
      e.textContent = msg; e.style.display = 'block';
      f.querySelector('textarea').focus();
      return;
    }
    if (!force){
      const miss = q.items.some((it, i) => !hitKw(vs[i], it.kws));
      if (miss){
        wrap.querySelectorAll('.warn').forEach((w, i) => {
          w.style.display = hitKw(vs[i], q.items[i].kws) ? 'none' : 'block';
          const sure = w.querySelector('.sure');
          sure.onclick = () => { w.style.display = 'none'; write('unmatched'); };
        });
        return;
      }
    }
    write(force ? 'unmatched' : 'ok');
  }
  function write(status){
    const vs = tas().map(t => t.value);
    const keep = S[q.id] ? S[q.id].pick : null;
    S[q.id] = { status: status === 'unmatched' ? 'unmatched' : 'submitted', texts: vs, pick: keep, time: Date.now() };
    save();
    wrap.querySelectorAll('.err,.warn').forEach(n => n.style.display = 'none');
    row.style.display = 'none';
    setAns(true);
    wrap.querySelectorAll('textarea').forEach(t => t.readOnly = true);
    if (QZ.line === 132) wrap.querySelector('.nextline').style.display = 'none';
    else cont.style.display = 'flex';
    refreshSkip(); updateNext();
    const y = wrap.getBoundingClientRect().top;
    $('#quiz').scrollTop += y - 6;
  }
  row.querySelector('.go').onclick = () => submit(false);
  let armed = false;
  row.querySelector('.noidea').onclick = (e) => {
    if (!armed){
      armed = true; e.target.textContent = '再点一次确认';
      setTimeout(() => { armed = false; if (e.target) e.target.textContent = '我确实不会'; }, 3200);
      return;
    }
    S[q.id] = { status:'declared', time:Date.now() };
    save();
    row.style.display = 'none';
    setAns(false);
    wrap.querySelectorAll('textarea').forEach(t => { t.readOnly = true; });
    const n = el('<div class="note" style="color:#a33a2a">已记为「未作答（本人声明不会）」。想再试可以点下面的按钮。</div>');
    wrap.appendChild(n);
    const again = el('<div class="row"><button class="b ghost retry">再试一次</button></div>');
    wrap.appendChild(again);
    again.querySelector('.retry').onclick = () => { S[q.id] = {}; save(); render(); };
    if (QZ.line !== 132){
      cont.style.display = 'flex';
    }
    refreshSkip(); updateNext();
  };
  cont.querySelector('.nextline').onclick = () => QZ.resume();

  if (store && (store.status === 'submitted' || store.status === 'unmatched')){
    row.style.display = 'none';
    setAns(true);
    wrap.querySelectorAll('textarea').forEach(t => t.readOnly = true);
    if (QZ.line !== 132) cont.style.display = 'flex';
  } else if (store && store.status === 'declared'){
    row.style.display = 'none';
    wrap.appendChild(el('<div class="note" style="color:#a33a2a">已记为「未作答（本人声明不会）」。</div>'));
    const again = el('<div class="row"><button class="b ghost retry">再试一次</button></div>');
    wrap.appendChild(again);
    again.querySelector('.retry').onclick = () => { S[q.id] = {}; save(); render(); };
    if (QZ.line !== 132) cont.style.display = 'flex';
  }
  return wrap;
}

function showChoice(q, v){
  const res = document.getElementById(q.id + '_res');
  const ok = v === q.answer;
  res.style.display = 'block';
  res.innerHTML = `<b class="${ok?'ok':'no'}">${ok ? '答对了' : '答错了，正确答案是 ' + String.fromCharCode(65 + q.answer)}</b><br>${q.explain}`;
  document.querySelectorAll(`input[name="${q.id}"]`).forEach((r, i) => {
    const lb = r.parentElement;
    lb.classList.toggle('picked', i === v);
    lb.classList.toggle('right', i === q.answer && v !== q.answer);
    r.checked = i === v; r.disabled = true;
  });
}

/* ---------- 页面 ---------- */
const QZ = {
  line: -1, ids: [], openFlag: false,
  gate(line){
    if (this.openFlag) return true;
    const a = ANCHORS.find(x => x.line === line);
    if (!a) return false;
    if (line === 132) { this.show(['q3','q4'], line); return true; }
    if (a.ids.some(i => !done(i))) { this.show(a.ids, line); return true; }
    return false;
  },
  show(ids, line){
    this.ids = ids; this.line = line; this.openFlag = true;
    const sb = document.getElementById('skipbtn'); if (sb) sb.style.display = 'none';
    const rb0 = document.getElementById('rewindbtn'); if (rb0) rb0.style.display = 'none';
    const ov = $('#quiz');
    ov.classList.add('on');
    render();
    refreshSkip();
  },
  close(){
    this.openFlag = false;
    $('#quiz').classList.remove('on');
    const sb = document.getElementById('skipbtn'); if (sb) sb.style.display = 'block';
    const rb0 = document.getElementById('rewindbtn'); if (rb0) rb0.style.display = 'block';
    refreshSkip();
  },
  resume(){
    const line = this.line;
    this.close();
    if (line >= 132){
      hideVeil(); return;
    }
    show(line + 1);
  }
};
var FIN = document.getElementById('qfin');
function render(){
  const body = $('#qbody');
  body.innerHTML = '';
  QZ.ids.forEach(id => {
    const q = QS.find(x => x.id === id);
    body.appendChild(buildQ(q));
  });
  const fin = FIN;
  fin.style.display = (QZ.line === 132) ? 'block' : 'none';
  body.appendChild(fin);
  const st = $('#qstat');
  if (st) st.textContent = summaryLine();
  updateNext();
  const q4 = S.q4;
  if (QZ.ids.indexOf('q4') >= 0 && q4 && q4.choice != null){
    const q = QS.find(x => x.id === 'q4');
    document.querySelectorAll('input[name="q4"]').forEach((r, i) => { r.checked = i === q4.choice; r.disabled = true; });
    showChoice(q, q4.choice);
  }
}
function updateNext(){
  const b = document.getElementById('qnext');
  if (!b) return;
  const show = QZ.line !== 132 && QZ.ids.length > 0 && QZ.ids.every(done);
  b.style.display = show ? 'inline-block' : 'none';
}
function summaryLine(){
  const n = ['q1','q2','q3','q4'].filter(done).length;
  return `已完成 ${n} / 4　·　作答保存在本机浏览器`;
}

/* ---------- 顶部跳过 ---------- */
function refreshSkip(){
  const b = $('#skipbtn');
  if (!b) return;
  const left = ANCHORS.reduce((n, a) => n + a.ids.filter(i => !done(i)).length, 0);
  b.textContent = left ? `跳过剧情 · 去答题（剩 ${left}）` : '查看题目';
}
function jump(){
  const a = ANCHORS.find(x => x.ids.some(i => !done(i))) || ANCHORS[2];
  hideVeil();
  started = true;
  show(a.line);
  QZ.show(a.ids, a.line);
}
function hideVeil(){ const v = document.getElementById('veil'); if (v) v.classList.add('gone'); }

/* ---------- 导出 / 导入 / 清空 ---------- */
function strip(h){ return (h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<\/li>/gi, '\n').replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim(); }
function buildText(){
  const L = ['《红楼梦》第三回 · 读后自测  作答记录', '导出时间：' + new Date().toLocaleString('zh-CN'), ''];
  const rep = { submitted:'已提交', unmatched:'已提交（未命中关键词）', declared:'未作答（本人声明）', draft:'未提交（草稿）' };
  QS.forEach(q => {
    L.push('—— ' + q.no + '、' + q.title + '（' + q.score + '）');
    L.push('题干：' + q.stem);
    if (q.material) L.push('材料：' + strip(q.material).replace(/\n/g, ' / '));
    const s = S[q.id] || {};
    if (q.type === 'choice'){
      L.push('我的选择：' + (s.choice != null ? q.options[s.choice] : '（未选）'));
      L.push('正确答案：' + q.options[q.answer]);
      L.push('解析：' + q.explain);
    } else {
      if (q.pick) L.push('我选的句子：' + (s.pick != null ? q.pick.options[s.pick] : '（未选）'));
      q.items.forEach((it, i) => {
        const t = (s.texts && s.texts[i]) || (s.draft && s.draft[i]) || '';
        L.push('我的作答' + (q.items.length > 1 ? '（' + (i + 1) + '）' : '') + '：' + (t || '（空）'));
        L.push('参考答案：' + strip(it.ans));
      });
    }
    L.push('状态：' + (rep[s.status] || '未作答'));
    L.push('');
  });
  return L.join('\n');
}
function doExport(){
  const txt = buildText();
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  const blob = new Blob([txt + '\n\n#SYNC#\n' + code + '\n'], { type:'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '红楼梦第三回_作答_' + new Date().toISOString().slice(0, 10) + '.txt';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function doImport(file){
  const fr = new FileReader();
  fr.onload = () => {
    try{
      const txt = String(fr.result);
      const i = txt.indexOf('#SYNC#');
      const code = i >= 0 ? txt.slice(i + 6).trim() : txt.trim();
      const obj = JSON.parse(decodeURIComponent(escape(atob(code))));
      if (!obj || typeof obj !== 'object') throw 0;
      S = obj; save(); render(); refreshSkip();
      render(); refreshSkip(); toast('导入成功，恢复 ' + ['q1','q2','q3','q4'].filter(done).length + ' 题作答。');
    }catch(e){ toast('这段内容读不出来，请确认是本站导出的文件。'); }
  };
  fr.readAsText(file, 'utf-8');
}
let clearArm = 0;
function doClear(){
  const b = document.getElementById('clr');
  if (!b) return;
  if (Date.now() - clearArm > 4000){
    clearArm = Date.now(); b.textContent = '再点一次清空';
    setTimeout(() => { if (Date.now() - clearArm > 3800) b.textContent = '清空'; }, 4000);
    return;
  }
  clearArm = 0; b.textContent = '清空';
  try{ localStorage.removeItem(KEY); }catch(e){}
  S = fresh(); render(); refreshSkip();
  toast('已清空本机作答。');
}

/* ---------- 装配 ---------- */
const ov = document.getElementById('quiz');
if (ov){
  ov.addEventListener('click', e => e.stopPropagation());
  const hd = ov.querySelector('.qh');
  hd.querySelector('.close').onclick = () => { if (QZ.line === 132) QZ.close(); else QZ.resume(); };
  ov.querySelector('#exp').onclick = doExport;
  ov.querySelector('#imp').onclick = () => ov.querySelector('#impf').click();
  ov.querySelector('#impf').onchange = e => { if (e.target.files[0]) doImport(e.target.files[0]); e.target.value = ''; };
  ov.querySelector('#qnext').onclick = () => QZ.resume();
  ov.querySelector('#clr').onclick = doClear;
  ov.querySelector('#replay').onclick = () => {
    QZ.close(); hideVeil(); started = true; show(0);
  };
  refreshSkip();
}
const sb = document.getElementById('skipbtn');
if (sb) sb.addEventListener('click', e => { e.stopPropagation(); jump(); });

const rb = document.getElementById('rewindbtn');
if (rb) rb.addEventListener('click', e => {
  e.stopPropagation();
  QZ.close();
  hideVeil();
  started = true;
  show(0);
});

window.__qzGate = line => QZ.gate(line);
window.__qzJump = jump;
window.__qzExport = buildText;
})();

