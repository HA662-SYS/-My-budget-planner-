const KEY='mymoney_split_v1';
const today=()=>new Date().toISOString().slice(0,10);
const defaults={income:200000,budgets:{Needs:120000,Wants:40000,Savings:40000},expenses:[],goals:[{id:'bike',name:'Dream Bike',target:800000,saved:245000}]};
let data=load();
function load(){try{return {...structuredClone(defaults),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){return structuredClone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function money(n){return 'Rs. '+Number(n||0).toLocaleString('en-LK',{maximumFractionDigits:2})}
function monthExpenses(){let m=new Date().toISOString().slice(0,7);return data.expenses.filter(x=>x.date?.slice(0,7)===m)}
function sum(arr){return arr.reduce((a,b)=>a+Number(b.amount||0),0)}
function spentFor(cat){return sum(monthExpenses().filter(x=>x.category===cat))}
function toast(s){let t=document.getElementById('toast');t.textContent=s;t.style.display='block';setTimeout(()=>t.style.display='none',2200)}
function openModal(id){document.getElementById(id).classList.remove('hidden')}
function closeModals(){document.querySelectorAll('.modal').forEach(x=>x.classList.add('hidden'))}
function navigate(page){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===page));document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));window.scrollTo(0,0)}
function budgetHtml(cat){let budget=Number(data.budgets[cat]||0),spent=spentFor(cat),pct=budget?Math.min(100,spent/budget*100):0;let cls=cat.toLowerCase();return `<div class="budget-row"><div class="budget-label"><span>${cat==='Needs'?'🔵':cat==='Wants'?'🟠':'🟢'} ${cat}</span><strong>${money(budget)}</strong></div><div class="bar"><div class="fill ${cls}" style="width:${pct}%"></div></div><div class="budget-label muted small"><span>Spent ${money(spent)}</span><span>${money(budget-spent)} left</span></div></div>`}
function expenseItem(x){return `<div class="list-item"><div><strong>${escapeHtml(x.name)}</strong><small>${x.category} · ${x.date}</small></div><div class="item-actions"><span class="amount">${money(x.amount)}</span><button class="mini-btn" data-edit="${x.id}">✎</button><button class="mini-btn" data-delete="${x.id}">✕</button></div></div>`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function goalHtml(g){let p=Math.min(100,g.target?g.saved/g.target*100:0);return `<div class="goal-card"><div class="section-head"><div><h2>🎯 ${escapeHtml(g.name)}</h2><small class="muted">${money(g.saved)} / ${money(g.target)}</small></div><button class="mini-btn" data-goal-delete="${g.id}">✕</button></div><div class="progress"><div style="width:${p}%"></div></div><div class="section-head"><span class="goal-percent">${p.toFixed(1)}% complete</span><button class="primary-btn" data-contribute="${g.id}">＋ Add savings</button></div></div>`}
function render(){
 document.getElementById('incomeValue').textContent=money(data.income);
 document.getElementById('budgetSummary').innerHTML=['Needs','Wants','Savings'].map(budgetHtml).join('');
 document.getElementById('allocatedTotal').textContent=money(Object.values(data.budgets).reduce((a,b)=>a+Number(b||0),0));
 let ex=monthExpenses(),spent=sum(ex);document.getElementById('spentValue').textContent=money(spent);document.getElementById('remainingValue').textContent=money(Number(data.income)-spent);document.getElementById('monthLabel').textContent=new Date().toLocaleDateString('en',{month:'long',year:'numeric'});
 document.getElementById('recentExpenses').innerHTML=ex.length?ex.slice().reverse().slice(0,4).map(expenseItem).join(''):'<div class="empty">No expenses added this month.</div>';
 document.getElementById('expenseTotal').textContent=money(spent);document.getElementById('expenseCount').textContent=ex.length;
 let filter=document.getElementById('expenseFilter').value;let filtered=data.expenses.filter(x=>filter==='All'||x.category===filter).slice().reverse();document.getElementById('expenseList').innerHTML=filtered.length?filtered.map(expenseItem).join(''):'<div class="empty">No expenses found.</div>';
 document.getElementById('goalList').innerHTML=data.goals.length?data.goals.map(goalHtml).join(''):'<div class="empty">No savings goals yet. Add your first goal.</div>';
 document.getElementById('homeGoals').innerHTML=data.goals.length?data.goals.slice(0,2).map(g=>{let p=Math.min(100,g.saved/g.target*100);return `<div class="budget-row"><div class="budget-label"><strong>${escapeHtml(g.name)}</strong><span>${p.toFixed(1)}%</span></div><div class="progress"><div style="width:${p}%"></div></div></div>`}).join(''):'<div class="empty">Create a savings goal to get started.</div>';
 document.getElementById('categoryStats').innerHTML=['Needs','Wants','Savings'].map(c=>`<div class="stat-line"><div><span>${c}</span><strong>${money(sum(ex.filter(x=>x.category===c)))}</strong></div><div class="bar"><div class="fill ${c.toLowerCase()}" style="width:${spent?sum(ex.filter(x=>x.category===c))/spent*100:0}%"></div></div></div>`).join('');
 document.getElementById('budgetStats').innerHTML=['Needs','Wants','Savings'].map(c=>{let b=Number(data.budgets[c]||0),s=spentFor(c),p=b?Math.min(100,s/b*100):0;return `<div class="stat-line"><div><span>${c}: ${money(s)} / ${money(b)}</span><strong>${p.toFixed(0)}%</strong></div><div class="bar"><div class="fill ${c.toLowerCase()}" style="width:${p}%"></div></div></div>`}).join('');
}
document.addEventListener('click',e=>{
 let p=e.target.closest('[data-page]');if(p)navigate(p.dataset.page);
 let op=e.target.closest('[data-open]');if(op)openModal(op.dataset.open);
 if(e.target.closest('[data-close]'))closeModals();
 let q=e.target.closest('[data-quick]');if(q){document.getElementById('expenseName').value=q.dataset.quick;document.getElementById('expenseCategory').value=q.dataset.quick==='Savings'?'Savings':(['Food','Fuel','Travel','Bills'].includes(q.dataset.quick)?'Needs':'Wants');document.getElementById('expenseDate').value=today();document.getElementById('expenseId').value='';document.getElementById('expenseModalTitle').textContent='Add '+q.dataset.quick;openModal('expenseModal')}
 let ed=e.target.closest('[data-edit]');if(ed){let x=data.expenses.find(z=>z.id===ed.dataset.edit);if(x){document.getElementById('expenseId').value=x.id;document.getElementById('expenseName').value=x.name;document.getElementById('expenseAmount').value=x.amount;document.getElementById('expenseCategory').value=x.category;document.getElementById('expenseDate').value=x.date;document.getElementById('expenseModalTitle').textContent='Edit Expense';openModal('expenseModal')}}
 let del=e.target.closest('[data-delete]');if(del&&confirm('Delete this expense?')){data.expenses=data.expenses.filter(x=>x.id!==del.dataset.delete);save();toast('Expense deleted')}
 let gd=e.target.closest('[data-goal-delete]');if(gd&&confirm('Delete this goal?')){data.goals=data.goals.filter(x=>x.id!==gd.dataset.goalDelete);save();toast('Goal deleted')}
 let co=e.target.closest('[data-contribute]');if(co){document.getElementById('contributeGoalId').value=co.dataset.contribute;openModal('contributeModal')}
});
document.getElementById('incomeValue').addEventListener('click',()=>{document.getElementById('incomeInput').value=data.income;openModal('incomeModal')});
document.querySelector('[data-open="incomeModal"]').addEventListener('click',()=>document.getElementById('incomeInput').value=data.income);
document.querySelector('[data-open="budgetModal"]').addEventListener('click',()=>{needsInput.value=data.budgets.Needs;wantsInput.value=data.budgets.Wants;savingsInput.value=data.budgets.Savings});
document.getElementById('incomeForm').addEventListener('submit',e=>{e.preventDefault();data.income=Number(incomeInput.value);save();closeModals();toast('Income updated')});
document.getElementById('budgetForm').addEventListener('submit',e=>{e.preventDefault();data.budgets={Needs:Number(needsInput.value),Wants:Number(wantsInput.value),Savings:Number(savingsInput.value)};save();closeModals();toast('Manual budgets saved')});
function showExpense(){expenseId.value='';expenseName.value='';expenseAmount.value='';expenseCategory.value='Needs';expenseDate.value=today();expenseModalTitle.textContent='Add Expense';openModal('expenseModal')}
document.getElementById('addExpenseBtn').onclick=showExpense;document.getElementById('navAdd').onclick=showExpense;
document.getElementById('expenseForm').addEventListener('submit',e=>{e.preventDefault();let id=expenseId.value||String(Date.now());let item={id,name:expenseName.value.trim(),amount:Number(expenseAmount.value),category:expenseCategory.value,date:expenseDate.value};let i=data.expenses.findIndex(x=>x.id===id);if(i>=0)data.expenses[i]=item;else data.expenses.push(item);save();closeModals();toast('Expense saved')});
document.getElementById('expenseFilter').onchange=render;
document.getElementById('addGoalBtn').onclick=()=>{goalForm.reset();goalSaved.value=0;openModal('goalModal')};
document.getElementById('goalForm').addEventListener('submit',e=>{e.preventDefault();data.goals.push({id:String(Date.now()),name:goalName.value.trim(),target:Number(goalTarget.value),saved:Number(goalSaved.value)});save();closeModals();toast('Goal created')});
document.getElementById('contributeForm').addEventListener('submit',e=>{e.preventDefault();let g=data.goals.find(x=>x.id===contributeGoalId.value);if(g){g.saved+=Number(contributeAmount.value);save();closeModals();toast('Savings added')}})
document.getElementById('themeBtn').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('mms_theme',document.body.classList.contains('light')?'light':'dark')};
if(localStorage.getItem('mms_theme')==='light')document.body.classList.add('light');
document.getElementById('exportBtn').onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mymoney-backup.json';a.click();URL.revokeObjectURL(a.href)};
document.getElementById('importFile').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let d=JSON.parse(await f.text());if(!d.budgets||!Array.isArray(d.expenses)||!Array.isArray(d.goals))throw Error();data=d;save();toast('Backup imported')}catch(err){alert('Invalid backup file')}e.target.value=''};
document.getElementById('clearBtn').onclick=()=>{if(confirm('This will permanently delete all income, budgets, expenses and goals on this device. Continue?')){data={income:0,budgets:{Needs:0,Wants:0,Savings:0},expenses:[],goals:[]};save();toast('All data cleared')}};
render();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
