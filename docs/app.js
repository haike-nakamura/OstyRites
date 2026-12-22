const cards=[
  {id:"pneumatize",art:"seal",cost:1,rare:true,title:["点主","Pneumatize"],
   text:["如果奥斯提存活，召唤40，将其更名为奥提斯。\n消耗。","If Osty is alive, Summon 40 and Rename him Outis.\nExhaust."],
   note:["更名后，他仍替你承伤，也能接受召唤。等他死后，下一次召唤出来的还是奥斯提。新名字可以在 Mod 设置里改。","Outis still takes damage for you and benefits from Summon. Once he dies, the next Summon brings Osty back. Choose a new name in the mod settings."],
  },
  {id:"reprieve",art:"scales",cost:1,title:["缓刑","Reprieve"],
   text:["移除一名敌人身上至多{20|25}层灾厄。\n每移除1层，获得1点格挡。","Remove up to {20|25} Doom from an enemy.\nGain 1 Block per Doom removed."],
   note:["敌人有23层灾厄时，缓刑会留下3层，获得20点基础格挡。升级后可移除全部23层。","Against 23 Doom, the base card leaves 3 and grants 20 base Block. The upgraded card removes all 23."],
  },
  {id:"eusebeia",art:"vessel",cost:0,title:["虔敬","Eusebeia"],
   text:["失去所有格挡。\n每失去{5|4}点格挡，将一张灵魂加入你的抽牌堆。\n消耗。","Lose all Block.\nAdd a Soul into your Draw Pile for every {5|4} Block lost.\nExhaust."],
   note:["9点格挡能换一张灵魂，升级后能换两张。无论哪种情况，剩下的格挡也会失去。","With 9 Block you get one Soul, or two after upgrading. Either way you lose all 9 Block."],
  },
  {id:"death-toll",art:"bell",cost:2,rare:true,attack:true,title:["命数","Death Toll"],
   text:["奥斯提死去。召唤1。\n奥斯提造成6点伤害1次。你每召唤一次，造成的伤害增加{2|3}点。\n本场战斗中，每有一个生物死亡，额外造成伤害1次。","Osty dies. Summon 1.\nOsty deals 6 damage once. Increase this damage by {2|3} for each time you Summoned this combat.\nHit once more for each creature that died this combat."],
   note:["召唤40也只算一次。牌面开头的召唤和奥斯提的死亡，都计入本次攻击。","Summon 40 counts once. Osty’s death and the Summon at the start of the card both count toward this attack."],
  }
];
const $=s=>document.querySelector(s), modal=$("dialog");
let lang=0,filter=0,up=0,current=0;
try{lang=localStorage.getItem("glau-language")==="en"?1:0}catch{}
const t=(a,b)=>lang?b:a;
const path=c=>"cards/"+t("","eng/")+c.art+(up?"-plus":"")+".png";
const label=(c,language=lang)=>c.title[language]+(up?"+":"");
function tierControl(id){
 if(!$(id))return;
 $(id).setAttribute("role","group");
 $(id).setAttribute("aria-label",t("卡面版本","Card version"));
 group(id,[t("基础","Base"),t("升级","Upgraded")],up,i=>{
  if(up===i)return;
  up=i;
  tierControl("#grid-tier");
  const visible=indices();
  document.querySelectorAll("#grid button").forEach((button,j)=>preview(button,cards[visible[j]]));
  if(modal.open)show();
 });
}
function preview(button,c){
 const img=button.querySelector("img");
 img.src=path(c);img.alt=label(c);
 button.querySelector("span").textContent=label(c,1-lang);
}
function group(id,items,index,handler){
 const buttons=items.map((label,i)=>{
   const b=document.createElement("button");
   b.textContent=label;b.setAttribute("aria-pressed",String(index===i));
   b.onclick=()=>{handler(i);$(id).children[i].focus({preventScroll:true})};return b
 });
 $(id).replaceChildren(...buttons);
}
function indices(){return cards.map((c,i)=>i).filter(i=>!filter||(filter===1?!cards[i].attack:cards[i].attack))}
function gallery(){
 tierControl("#grid-tier");
 $("#filters").setAttribute("aria-label",t("卡牌类型","Card type"));
 group("#filters",[t("全部","All"),t("技能","Skills"),t("攻击","Attacks")],filter,i=>{filter=i;gallery()});
 $("#grid").replaceChildren(...indices().map(i=>{
  const c=cards[i],b=document.createElement("button");
  b.append(document.createElement("img"),document.createElement("span"));
  preview(b,c);
  b.onclick=()=>{current=i;show();modal.showModal()};
  return b;
 }));
}
function show(){
 const c=cards[current],l=indices();
 $("#portrait").src=path(c);$("#portrait").alt=label(c);
 $("#name").textContent=label(c);
 $("#name").classList.toggle("upgraded",!!up);
 $("#meta").textContent=(up&&current===0?0:c.cost)+t(" 费 · "," Energy · ")+(c.rare?t("稀有","Rare "):t("罕见","Uncommon "))+(c.attack?t("攻击","Attack"):t("技能","Skill"));
 tierControl("#tier");
 $("#effect").innerHTML=c.text[lang].replace(/\{(\d+)\|(\d+)\}/g,(_,a,b)=>up?"<mark>"+b+"</mark>":a);
 $("#note").textContent=c.note[lang];
 $("#number").textContent=(l.indexOf(current)+1)+" / "+l.length;
 $("#prev").disabled=$("#next").disabled=l.length===1;
 $(".pager").hidden=l.length===1;
 modal.scrollTop=0;
}
function move(d){const l=indices();current=l[(l.indexOf(current)+d+l.length)%l.length];show()}
$("#prev").onclick=()=>move(-1);$("#next").onclick=()=>move(1);
$("#close").onclick=()=>modal.close();
modal.onclick=e=>{
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
modal.onkeydown=e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)};
function render(){
 document.documentElement.lang=t("zh-CN","en");
 if($("#plate")){
  const art=$(".rites-plate img"),open=$("#open-plate");
  art.dataset.zhAlt??=art.alt;
  $("#plate img").alt=art.alt=t(art.dataset.zhAlt,art.dataset.alt);
  open.title=t("查看完整插画","View full illustration");
  open.setAttribute("aria-label",open.title);
 }
 document.querySelectorAll("[data-en]").forEach(el=>{el.dataset.zh??=el.textContent;el.textContent=t(el.dataset.zh,el.dataset.en)});
 gallery();
}
$("#language").onclick=()=>{lang=1-lang;try{localStorage.setItem("glau-language",t("zh","en"))}catch{}render()};
render();
if($("#plate")){
 $("#open-plate").onclick=()=>$("#plate").showModal();
 $("#close-plate").onclick=()=>$("#plate").close();
 $("#plate").onclick=e=>{if(e.target===$("#plate"))$("#plate").close()};
}
