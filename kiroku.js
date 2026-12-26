// 感想とプレイ回数を送る。名前・メール・端末の情報は送らない。
const FORMS={
 kansou:{id:'1FAIpQLSduXeksgu-Bo_LT5UNlW0jTwMbNK1sHK_dCyLezl9ExkirJ2g',f:{game:1299217784,fun:1960416466,time:1055080179,text:563151243,next:159711643}},
 play:{id:'1FAIpQLScyqv0QCNsM4ZnilitNg_qJYZZKnqrjso8TmeEcBWFQ16isRA',f:{play:1261669169,result:931047289}},
 banzuke:{id:'1FAIpQLScJEiSjkGM_MSq8eBfZaI0o2TjCqdndn24q5FbhF3kQ8NML-w',f:{game:648980143,name:817506489,score:2128762599}}};
function kiroku(form,data){
 const F=FORMS[form],b=new URLSearchParams();for(const k in data)if(data[k])b.append('entry.'+F.f[k],data[k]);
 return fetch(`https://docs.google.com/forms/d/e/${F.id}/formResponse`,{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:b})}
// 公開ページで遊ばれたときだけ数える（制作中の確認は数えない）
function kazoeru(data){if(location.hostname==='showa-aruaru.github.io')kiroku('play',data).catch(()=>{})}
