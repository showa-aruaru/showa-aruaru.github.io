// 番付（点数ランキング）。名前は集めず、決まった言葉の通り名を自動で付け、遊び終わると自動でのせる。
const BZ={
 csv:'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGs0lCReTfG1yhRdPvEXK567nZ0fE8I8VdBbTpOeSBneM0o5MzL9-OlgKwFsONZwqAcAmlRFRZ2Y9e/pub?output=csv',
 games:{'裏地は龍':16200,'嗚呼！憧れの短ラン':14500,'まだおるん？':870,'あと一回だけやん！':90}, // ありえない点数は載せない
 fmt:(g,p)=>p.toLocaleString('ja-JP')+(BZ.games[g]>1000?'点':'分'),
 a:['夕日町の','駄菓子屋の','銭湯帰りの','三丁目の','放課後の','土管の上の','屋上の','河川敷の','給食室の','電柱かげの','商店街の','ラジカセ背負った'],
 b:['黒龍','番長','一匹狼','裏番','風来坊','早駆け王','ボンタン王','裁縫名人','コロッケ番長','帰宅部長','カミナリ','流れ星'],
 rank:['横綱','大関','関脇','小結','前頭一','前頭二','前頭三','前頭四','前頭五','前頭六']};
BZ.ok=(g,n,p)=>g in BZ.games&&Number.isInteger(p)&&p>0&&p<=BZ.games[g]&&BZ.a.some(a=>n.startsWith(a)&&BZ.b.includes(n.slice(a.length).replace(/ ([2-9]|[1-9]\d)代目$/,'')));
BZ.mine=()=>{try{return JSON.parse(localStorage.getItem('bz-mine')||'[]')}catch(e){return[]}};
BZ.load=async()=>{let t='',err=false;try{const r=await fetch(BZ.csv,{credentials:'omit'});if(!r.ok)throw 0;t=await r.text()}catch(e){err=true}
 const rows=t.split(/\r?\n/).slice(1).map(l=>l.split(',')).filter(c=>c.length===4).map(c=>[c[1],c[2],+c[3]]).concat(BZ.mine()),top={};
 for(const g in BZ.games)top[g]={};
 for(const[g,n,p]of rows)if(BZ.ok(g,n,p)&&!(top[g][n]>=p))top[g][n]=p;
 for(const g in top)top[g]=Object.entries(top[g]).sort((x,y)=>y[1]-x[1]).slice(0,10);
 top.err=err;return top};
BZ.draw=(el,g,list,me,err)=>{el.textContent='';
 if(!list.length){const p=document.createElement('p');p.textContent=err?'番付を読みこめませんでした。少し待って開き直してください。':'まだ誰もいません。横綱の座が空いています。';el.append(p);return}
 const o=document.createElement('ol');o.className='bz';list.forEach(([n,p],i)=>{const li=document.createElement('li');if(n===me)li.className='me';for(const s of[BZ.rank[i],n,BZ.fmt(g,p)]){const x=document.createElement('span');x.textContent=s;li.append(x)}o.append(li)});el.append(o)};
{const st=document.createElement('style');st.textContent=`
.bz{list-style:none;margin:0;padding:0;font:400 17px/1.4 "DotGothic16","Hiragino Sans","Yu Gothic",sans-serif}
.bz li{display:grid;grid-template-columns:3.6em minmax(0,1fr) auto;gap:8px;padding:7px 4px;border-bottom:2px solid #2a1a1433;align-items:baseline}
.bz span:nth-child(2),#bzn,#bzt{word-break:keep-all;overflow-wrap:anywhere}
.bz li:first-child{font-size:22px;color:#b3301d}.bz .me{background:#f3d27a}@media(max-width:480px){.bz{font-size:16px}.bz li:first-child{font-size:17px}}
#bzd{border:4px solid #2a1a14;padding:22px 24px;width:min(520px,calc(100vw - 20px));max-height:92vh;overflow:auto;background:#fffaf0;color:#2a1a14;font:400 17px/1.6 "DotGothic16","Hiragino Sans","Yu Gothic",sans-serif;box-sizing:border-box;user-select:none}
#bzd::backdrop{background:#120d1acc}#bzd *{box-sizing:border-box}
#bzd h2{margin:0 0 4px;font:400 30px/1.2 "DotGothic16",sans-serif;color:#b3301d;text-shadow:none}#bzd p{margin:0 0 12px}
#bzd .bs{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}
#bzd button{font:inherit;min-height:48px;padding:8px 20px;border:0;border-radius:0;box-shadow:none;background:#2a1a14;color:#fff;cursor:pointer;transform:none}#bzd button.r{background:#c43522}#bzd button:disabled{opacity:.5}
#bzd button:focus-visible{outline:4px solid #2a6f9e;outline-offset:2px}
#bzt{position:fixed;z-index:99;left:50%;top:10px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 20px);box-sizing:border-box;background:#fffaf0;color:#2a1a14;border:4px solid #c43522;padding:8px 16px;font:400 16px/1.5 "DotGothic16","Hiragino Sans","Yu Gothic",sans-serif;text-align:center;pointer-events:none}`;document.head.append(st)}
// 通り名。端末ごとに自動で決め、次に遊ぶときも同じものを使う
BZ.hiku=()=>{const r=n=>Math.random()*n|0;BZ.me=BZ.a[r(BZ.a.length)]+BZ.b[r(BZ.b.length)]+' '+(2+r(98))+'代目';try{localStorage.setItem('bz-tori',BZ.me)}catch(e){}return BZ.me};
BZ.na=()=>{if(!BZ.me){let n='';try{n=localStorage.getItem('bz-tori')||''}catch(e){}if(BZ.ok('裏地は龍',n,1))BZ.me=n;else BZ.hiku()}return BZ.me};
BZ.best=g=>Math.max(0,...BZ.mine().filter(r=>r[0]===g&&r[1]===BZ.na()).map(r=>r[2]));
BZ.toast=t=>{document.getElementById('bzt')?.remove();const e=document.createElement('div');e.id='bzt';e.setAttribute('role','status');e.textContent=t;document.body.append(e);clearTimeout(BZ.tm);BZ.tm=setTimeout(()=>e.remove(),6000)};
// 遊び終わったときに呼ぶ。自己最高のときだけ送る
BZ.auto=async(game,score)=>{const n=BZ.na(),b=BZ.best(game);
 if(score<1)return BZ.msg='この記録では番付にのりません。もう一勝負。';
 if(score<=b)return BZ.msg=`自己最高（${BZ.fmt(game,b)}）が番付の記録です。`;
 BZ.msg='番付に書きこみ中…';
 try{if(location.hostname!=='showa-aruaru.github.io'||!BZ.ok(game,n,score))throw 0;await kiroku('banzuke',{game,name:n,score:String(score)})}
 catch(e){BZ.msg='通信できず、番付に書きこめませんでした。';return BZ.toast(BZ.msg)}
 try{localStorage.setItem('bz-mine',JSON.stringify(BZ.mine().filter(r=>r[0]!==game||r[1]!==n).concat([[game,n,score]]).slice(-40)))}catch(e){}
 BZ.msg='番付に記録しました。ほかの人の画面には5分ほどで出ます。';
 const t=await BZ.load(),i=t[game].findIndex(r=>r[0]===n);BZ.toast(`番付に記録しました　${n}${i>=0&&!t.err?'　'+BZ.rank[i]:''}`)};
// 結果画面の「番付を見る」から呼ぶ
BZ.open=(game,score)=>{document.getElementById('bzd')?.remove();const d=document.createElement('dialog');d.id='bzd';
 d.innerHTML='<h2>番付</h2><p>今回の記録　<b id="bzp"></b><br>あなたの通り名　<b id="bzn"></b></p><p id="bzm" role="status"></p><div id="bzl">読みこみ中…</div><div class="bs"><button class="r" id="bzx">閉じる</button><button id="bzc">通り名を引き直す</button></div>';
 document.body.append(d);const $=i=>document.getElementById(i);d.addEventListener('keydown',e=>e.stopPropagation());
 $('bzp').textContent=BZ.fmt(game,score);$('bzn').textContent=BZ.na();$('bzm').textContent=BZ.msg||'';
 BZ.load().then(t=>BZ.draw($('bzl'),game,t[game],BZ.na(),t.err));
 $('bzx').onclick=()=>d.close();$('bzc').onclick=()=>{$('bzn').textContent=BZ.hiku();$('bzm').textContent='次に遊んだ記録から、この通り名でのります。'};
 d.showModal()};
