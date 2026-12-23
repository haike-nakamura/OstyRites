const cards=[
  {"id":"pneumatize","art":"seal","cost":1,"rare":true,"attack":false,"title":["点主","Pneumatize"],"text":["如果奥斯提存活，召唤{30|40}，将其更名为奥提斯。\n消耗。","If Osty is alive, Summon {30|40} and Rename him Outis.\nExhaust."],"note":["更名后，他仍替你承伤，也能接受召唤。等他死后，下一次召唤出来的还是奥斯提。新名字可以在 Mod 设置里改。","Outis still takes damage for you and benefits from Summon. Once he dies, the next Summon brings Osty back. Choose a new name in the mod settings."]},
  {"id":"reprieve","art":"scales","cost":1,"uncommon":true,"attack":false,"title":["缓刑","Reprieve"],"text":["移除一名敌人身上至多{20|10}层灾厄。\n每移除1层，获得{1|2}点格挡。","Remove up to {20|10} Doom from an enemy.\nGain {1|2} Block per Doom removed."],"note":["敌人有23层灾厄时，两版都能获得20点基础格挡。基础版留下3层灾厄，升级版留下13层。","Against 23 Doom, both versions grant 20 base Block. Reprieve leaves 3 Doom and Reprieve+ leaves 13."]},
  {"id":"eusebeia","art":"vessel","cost":0,"uncommon":true,"attack":false,"title":["虔敬","Eusebeia"],"text":["失去所有格挡。\n每失去{5|4}点格挡，将一张灵魂加入你的抽牌堆。\n消耗。","Lose all Block.\nAdd a Soul to your Draw Pile for every {5|4} Block lost.\nExhaust."],"note":["9点格挡能换一张灵魂，升级后能换两张。无论哪种情况，剩下的格挡也会失去。","With 9 Block you get one Soul, or two after upgrading. Either way you lose all 9 Block."]},
  {"id":"death-toll","art":"bell","cost":2,"rare":true,"attack":true,"title":["命数","Death Toll"],"text":["奥斯提死去。召唤1。\n奥斯提造成{2|3}倍召唤次数的伤害。\n本场战斗中每有一个生物死亡，重复一次。\n消耗。","Osty dies. Summon 1.\nOsty deals {2|3} damage for each time you Summoned this combat.\nRepeat the attack once per death this combat.\nExhaust."],"note":["召唤40也只算一次。算上这张牌开头的效果，如果你召唤了5次、共发生3次死亡，奥斯提先攻击1次，再重复3次。基础版造成10点伤害4次，升级后为15点伤害4次。","Summon 40 counts once. With five Summons and three deaths, including this card’s effects, Osty attacks once and repeats three times. That’s four hits of 10, or four hits of 15 after upgrading."]},
  {"id":"oblation","art":"oblation","cost":0,"common":true,"attack":false,"title":["供奉","Oblation"],"text":["奥斯提死去。\n在你的手牌和抽牌堆中各加入一张灵魂{|+}。\n消耗。","Osty dies.\nAdd a Soul{|+} to your Hand and a Soul{|+} to your Draw Pile.\nExhaust."],"note":["没有奥斯提也能获得两张灵魂。已经更名的手不会死去。","You still get both Souls if Osty is absent. A renamed hand survives."]},
  {"id":"goety","art":"goety","cost":2,"common":true,"attack":false,"title":["招祸","Goety"],"text":["召唤{9|11}。\n给予{12|14}层灾厄。","Summon {9|11}.\nApply {12|14} Doom."],"note":["先召唤，再给予灾厄。奥斯提更名后仍能获得召唤带来的生命值。","Summon resolves before Doom. A renamed hand still gains HP from Summon."]},
  {"id":"systole","art":"systole","cost":0,"uncommon":true,"attack":false,"title":["捡骨","Systole"],"text":["{|保留。\n}将奥斯提的最大生命值降至当前生命值。\n每降低1点，获得1点格挡。","{|Retain.\n}Reduce Osty’s Max HP to his current HP.\nGain Block equal to the amount lost."],"note":["奥斯提有6/20点生命时，打出后变为6/6，你获得14点基础格挡。奥斯提已死或更名时没有效果。","At 6/20 HP, Osty goes to 6/6 and you gain 14 base Block. Nothing happens if he is dead or renamed."]},
  {"id":"miasma","art":"miasma","cost":2,"uncommon":true,"attack":false,"title":["一祸千里","Miasma"],"text":["给予{20|26}层灾厄。\n若目标的灾厄大于等于其当前生命值，杀死它，并将其全部灾厄复制给其他敌人。","Apply {20|26} Doom.\nIf the target has at least as much Doom as HP, kill it and copy its Doom to ALL other enemies."],"note":["目标剩25点生命、已有12层灾厄。再给予20层后，它会立即死亡，其他每名敌人各获得32层灾厄。只有最初的目标会被立即处决。","A target with 25 HP and 12 Doom dies when you add 20 Doom. Each other enemy gets 32 Doom. Only the original target can be killed immediately."]},
  {"id":"pharmakos","art":"pharmakos","cost":1,"uncommon":true,"attack":false,"title":["万厄一身","Pharmakos"],"text":["虚无。\n给予{10|14}层灾厄。\n将其他敌人的全部灾厄转移给目标。","Ethereal.\nApply {10|14} Doom.\nMove all Doom from other enemies to the target."],"note":["其他敌人的灾厄合并后一次转移。有灾厄可转移时，厄运之衣触发两次，否则只触发一次。","Doom from all other enemies moves in a single batch. Shroud triggers twice if any Doom moves and once otherwise."]}
];
const $=s=>document.querySelector(s), modal=$("dialog");
let lang=0,filter=0,up=0,current=0;
try{lang=localStorage.getItem("glau-language")==="en"?1:0}catch{}
const t=(a,b)=>lang?b:a;
const path=c=>"cards/"+t("","eng/")+c.art+(up?"-plus":"")+".png?v=022";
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
 $("#meta").textContent=c.cost+t(" 费 · "," Energy · ")+(c.rare?t("稀有","Rare "):c.common?t("普通","Common "):t("罕见","Uncommon "))+(c.attack?t("攻击","Attack"):t("技能","Skill"));
 tierControl("#tier");
 $("#effect").innerHTML=c.text[lang].replace(/\{([^|{}]*)\|([^{}]*)\}/g,(_,a,b)=>up?"<mark>"+b+"</mark>":a);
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
