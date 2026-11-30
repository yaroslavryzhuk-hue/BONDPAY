'use strict';
const q=s=>document.querySelector(s), qa=s=>Array.from(document.querySelectorAll(s));
const menu=q('.menu'), nav=q('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
qa('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
 document.documentElement.classList.add('motion-ready');qa('.reveal').forEach(el=>observer.observe(el));
}
const charts={'1W':['1 week','M0 85 50 97 100 73 150 85 200 58 250 65 300 40 350 48 400 29 450 38 500 20'],'1M':['1 month','M0 108 50 87 100 98 150 61 200 76 250 40 300 54 350 23 400 41 450 12 500 20'],'3M':['3 months','M0 105 50 95 100 112 150 70 200 80 250 43 300 56 350 33 400 49 450 16 500 20'],'1Y':['1 year','M0 120 50 99 100 109 150 86 200 92 250 55 300 74 350 36 400 50 450 11 500 20']};
qa('[data-period]').forEach(b=>b.addEventListener('click',()=>{const data=charts[b.dataset.period];if(!data)return;qa('[data-period]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));q('#period-label').textContent='Example chart · '+data[0];q('#chart-line').setAttribute('d',data[1]);q('#chart-fill').setAttribute('d',data[1]+'V130H0Z');}));
const balanceToggle=q('#balance-toggle');
balanceToggle.addEventListener('click',()=>{const hidden=balanceToggle.getAttribute('aria-pressed')!=='true';balanceToggle.setAttribute('aria-pressed',String(hidden));balanceToggle.setAttribute('aria-label',hidden?'Show example balance':'Hide example balance');q('#balance').textContent=hidden?'••••••••':'$18,640.00';});
const dialog=q('#dialog');let previousFocus;
const assets={BTC:['Bitcoin','Bitcoin','$9,320.00'],ETH:['Ethereum','Ethereum','$5,592.00'],USDT:['Tether','ERC-20 / TRC-20','$2,796.00'],TRX:['TRON','TRON','$932.00']};
function openDialog(title,label,paragraphs,fields=[]){previousFocus=document.activeElement;q('#dialog-title').textContent=title;q('#dialog-label').textContent=label;const body=q('#dialog-body');body.replaceChildren();paragraphs.forEach(value=>{const p=document.createElement('p');p.textContent=value;body.append(p);});fields.forEach(([key,value])=>{const div=document.createElement('div');div.className='dialog-field';const strong=document.createElement('strong');strong.textContent=value;div.append(document.createTextNode(key+': '),strong);body.append(div);});if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
function closeDialog(){if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');previousFocus?.focus();}}
qa('.dialog-close,.dialog-done').forEach(b=>b.addEventListener('click',closeDialog));dialog.addEventListener('close',()=>previousFocus?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog();});
qa('[data-asset]').forEach(b=>b.addEventListener('click',()=>{const a=assets[b.dataset.asset];if(a)openDialog(a[0],'DIGITAL ASSET',['Contact our team to confirm asset and network availability for your account. The portfolio value shown is illustrative.'],[['Network',a[1]],['Example value',a[2]]]);}));
qa('[data-action]').forEach(b=>b.addEventListener('click',()=>{q('#apply').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});q('#app-name').focus({preventScroll:true});}));
qa('[data-notice]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.notice==='risk')openDialog('Digital asset risk','IMPORTANT INFORMATION',['Digital assets involve risks including price volatility, network disruptions and irreversible transfers. Consider network compatibility, fees and applicable restrictions before using a wallet.','This website does not provide investment advice.']);else openDialog('Website privacy','APPLICATION INFORMATION',['BONDPAY SOLUTIONS LTD collects the name and email address you submit to respond to your application and discuss onboarding. Application details are transmitted through our hosting and email delivery providers to our company mailbox.','Technical request data may be processed for security and abuse prevention. Do not submit passwords, wallet keys, identity documents or financial information through this form.','For privacy questions or requests concerning your information, email BONDPAY_SOLUTIONS@proton.me.']);}));
q('#year').textContent=String(new Date().getFullYear());

const form=q('#application-form'), status=q('#application-status'), submit=form.querySelector('button[type="submit"]');
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!form.reportValidity()||submit.disabled)return;
 const values=new FormData(form);submit.disabled=true;status.textContent='Submitting your application…';status.dataset.state='pending';
 try{
  const result=await fetch('/api/application',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:values.get('name'),email:values.get('email'),website:values.get('website')}),signal:AbortSignal.timeout(20000)});
  const data=await result.json();
  if(!result.ok||data.ok!==true)throw new Error(data.message||'Unable to send your application.');
  status.textContent='Thank you! Your application has been submitted. Our team will contact you.';status.dataset.state='success';form.reset();
 }catch(error){status.textContent=(error instanceof Error?error.message:'Unable to submit.')+' If needed, contact BONDPAY_SOLUTIONS@proton.me.';status.dataset.state='error';}
 finally{submit.disabled=false;}
});
