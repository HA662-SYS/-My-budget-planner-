const KEY="mymoney-split-v2";
const $=id=>document.getElementById(id);
const today=()=>new Date().toISOString().slice(0,10);
let data=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{incomes:[],expenses:[],ratios:{needs:50,wants:30,savings:20}}}catch{return {incomes:[],expenses:[],ratios:{needs:50,wants:30,savings:20}}}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function money(n){return "Rs. "+Number(n||0).toLocaleString("en-LK",{minimumFractionDigits:2,maximumFractionDigits:2})}
function sum(arr){return arr.reduce((s,x)=>s+Number(x.amount),0)}
function totalIncome(){return sum(data.incomes)}
function totalExpenses(){return sum(data.expenses)}
function savings(){return Math.max(0,totalIncome()-totalExpenses())}
function toast(msg){$("toast").textContent=msg;$("toast").style.display="block";setTimeout(()=>$("toast").style.display="none",2300)}
function validRatios(){return ["needs","wants","savings"].reduce((s,k)=>s+Number(data.ratios[k]),0)===100 && Object.values(data.ratios).every(v=>Number.isFinite(+v)&&v>=0&&v<=100)}
function render(){
 $("totalIncome").textContent=money(totalIncome());$("totalExpenses").textContent=money(totalExpenses());$("balance").textContent=money(totalIncome()-totalExpenses());$("totalSavings").textContent=money(savings());
 ["needs","wants","savings"].forEach(k=>$(k+"Ratio").value=data.ratios[k]);
 const ok=validRatios();$("ratioMessage").textContent=ok?"Your selected percentages add up to 100%.":"Please adjust the percentages so the total is exactly 100%."; $("ratioMessage").style.color=ok?"var(--accent)":"var(--danger)";
 ["needs","wants","savings"].forEach(k=>$(k+"Amount").textContent=money(ok?totalIncome()*data.ratios[k]/100:0));
 const s=savings(),stages=[{min:0,name:"Seed",emoji:"🌱",desc:"Your money tree starts here."},{min:10000,name:"Sprout",emoji:"🌿",desc:"Your savings are growing."},{min:50000,name:"Young Tree",emoji:"🌳",desc:"A strong savings habit is taking root."},{min:100000,name:"Growing Tree",emoji:"🌳",desc:"Your financial tree is flourishing."},{min:250000,name:"Money Tree",emoji:"🌳💰",desc:"A great savings milestone!"},{min:500000,name:"Golden Money Tree",emoji:"🌳✨",desc:"An impressive savings achievement."}];
 let idx=0;stages.forEach((x,i)=>{if(s>=x.min)idx=i});let next=stages[idx+1];$("tree").textContent=stages[idx].emoji;$("bigTree").textContent=stages[idx].emoji;$("treeStage").textContent=stages[idx].name;$("treeCaption").textContent=stages[idx].desc;$("treeDescription").textContent=stages[idx].desc;
 const progress=next?Math.min(100,((s-stages[idx].min)/(next.min-stages[idx].min))*100):100;$("treeBar").style.width=progress+"%";$("treeNext").textContent=next?"Next stage: "+money(next.min)+" total savings":"Maximum stage reached — keep growing!";
 renderList("incomeList",data.incomes,"income");renderList("expenseList",data.expenses,"expense");renderHistory();
}
function renderList(id,arr,type){const el=$(id);el.innerHTML="";if(!arr.length){el.innerHTML='<p class="muted">No records yet.</p>';return}
 [...arr].sort((a,b)=>b.date.localeCompare(a.date)).forEach(item=>{const row=document.createElement("div");row.className="record";const info=document.createElement("div");const title=document.createElement("strong");title.textContent=type==="income"?item.source:item.name;const meta=document.createElement("small");meta.textContent=(type==="expense"?item.category+" · ":"")+item.date;info.append(title,meta);const right=document.createElement("div");right.innerHTML="<b></b>";right.querySelector("b").textContent=money(item.amount);const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>{if(confirm("Delete this record?")){data[type==="income"?"incomes":"expenses"]=arr.filter(x=>x.id!==item.id);save()}};right.append(del);row.append(info,right);el.append(row)})}
function renderHistory(){const now=new Date(),year=Number($("historyYear").value||now.getFullYear()),month=Number($("historyMonth").value);const mode=$("historyMode").value;const filter=x=>{const d=new Date(x.date+"T12:00:00");return d.getFullYear()===year&&(mode==="yearly"||d.getMonth()===month)};const inc=sum(data.incomes.filter(filter)),exp=sum(data.expenses.filter(filter));$("historyIncome").textContent=money(inc);$("historyExpenses").textContent=money(exp);$("historySaved").textContent=money(inc-exp);$("historyMonth").disabled=mode==="yearly";const rows=$("monthRows");rows.innerHTML="";
 const names=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];(mode==="yearly"?names:[names[month]]).forEach((n,i)=>{const m=mode==="yearly"?i:month;const f=x=>{const d=new Date(x.date+"T12:00:00");return d.getFullYear()===year&&d.getMonth()===m};const a=sum(data.incomes.filter(f)),b=sum(data.expenses.filter(f));const div=document.createElement("div");div.className="monthrow";[n,"In "+money(a),"Out "+money(b),"Net "+money(a-b)].forEach(t=>{const sp=document.createElement("span");sp.textContent=t;div.append(sp)});rows.append(div)})}
$("incomeForm").addEventListener("submit",e=>{e.preventDefault();data.incomes.push({id:crypto.randomUUID(),source:$("incomeSource").value.trim(),amount:+$("incomeAmount").value,date:$("incomeDate").value});e.target.reset();$("incomeDate").value=today();save();toast("Income added")});
$("expenseForm").addEventListener("submit",e=>{e.preventDefault();data.expenses.push({id:crypto.randomUUID(),name:$("expenseName").value.trim(),category:$("expenseCategory").value,amount:+$("expenseAmount").value,date:$("expenseDate").value});e.target.reset();$("expenseDate").value=today();save();toast("Expense added")});
["needs","wants","savings"].forEach(k=>$(k+"Ratio").addEventListener("change",()=>{data.ratios[k]=Math.max(0,Math.min(100,Number($(k+"Ratio").value)||0));save()}));
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===btn));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("hidden",v.id!==btn.dataset.tab));if(btn.dataset.tab==="history")renderHistory()}));
$("historyYear").innerHTML=Array.from({length:12},(_,i)=>new Date().getFullYear()-5+i).map(y=>`<option>${y}</option>`).join("");$("historyYear").value=new Date().getFullYear();$("historyMonth").value=new Date().getMonth();["historyYear","historyMonth","historyMode"].forEach(id=>$(id).addEventListener("change",renderHistory));
$("incomeDate").value=today();$("expenseDate").value=today();
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mymoney-split-backup.json";a.click();URL.revokeObjectURL(a.href)};
$("importFile").onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const imported=JSON.parse(await file.text());if(!Array.isArray(imported.incomes)||!Array.isArray(imported.expenses)||!imported.ratios)throw Error();data=imported;save();toast("Backup restored")}catch{alert("Invalid backup file.")}e.target.value=""};
$("themeBtn").onclick=()=>document.body.classList.toggle("light");
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
render();