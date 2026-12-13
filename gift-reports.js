'use strict';
(()=>{
const base='https://alec-gift-reports.strollingowlet1.chatgpt.site';
const link=(label,url)=>{const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.className='source-link';return a;};
const detail=link('Tell Alec about this gift',base+'/report');detail.id='detailReport';detail.style.display='block';document.getElementById('detailFund').after(detail);
const funding=link('I sent it — tell Alec which gift',base+'/report');funding.id='fundReport';funding.style.display='block';document.getElementById('paymentStatus').after(funding);
const explanation=document.createElement('p');explanation.className='small';explanation.textContent='After paying, save a gift report so Alec knows which item you chose. Your name is optional. Opening a payment link does not verify payment.';funding.after(explanation);
const footer=document.querySelector('footer');footer.append(link('Report a gift',base+'/report'),link('Alec’s gift records',base+'/admin'));
function sync(){detail.href=base+'/report?gift='+encodeURIComponent(current?.id||'general');funding.href=base+'/report?gift='+encodeURIComponent(fundingItem?.id||'general');}
new MutationObserver(sync).observe(document.getElementById('fundDialog'),{attributes:true,attributeFilter:['open']});new MutationObserver(sync).observe(document.getElementById('productDialog'),{attributes:true,attributeFilter:['open']});window.addEventListener('hashchange',sync);sync();
let statuses={confirmed:[],pending:[]};
const style=document.createElement('style');style.textContent='.gift-tracking-status{margin:8px 16px 12px;font-size:.9rem;line-height:1.5;color:#5b3477}.gift-tracking-status strong{font-weight:650}.gift-tracking-status a{display:block;text-decoration:underline}';document.head.append(style);
function annotate(){const confirmed=new Map(statuses.confirmed.map(r=>[r.gift_id,r.status]));const pending=new Set(statuses.pending);for(const card of document.querySelectorAll('.product-card')){const id=card.querySelector('[data-open]')?.dataset.open;if(!id)continue;let p=card.querySelector('.gift-tracking-status');const s=confirmed.get(id);const text=s?({funded:'Already funded',bought:'Already bought',received:'Gift received'}[s]||'Gift confirmed'):pending.has(id)?'Gift reported · awaiting Alec’s confirmation':'';if(!text){p?.remove();continue;}if(!p){p=document.createElement('p');p.className='gift-tracking-status';card.append(p);}p.textContent=text;}}
new MutationObserver(annotate).observe(document.getElementById('productGrid'),{childList:true});
async function refresh(){try{const r=await fetch(base+'/api/status',{cache:'no-store',credentials:'omit'});if(!r.ok)return;const data=await r.json();if(Array.isArray(data.confirmed)&&Array.isArray(data.pending)){statuses=data;annotate();}}catch{/* Gift reports remain usable if status refresh is unavailable. */}}
refresh();document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
})();
