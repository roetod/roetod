(function(){
 var tok=(document.querySelector('meta[name=csrf]')||{}).content||'';
 var P='۰۱۲۳۴۵۶۷۸۹',A='٠١٢٣٤٥٦٧٨٩';
 function fa(n){return String(n).replace(/\d/g,function(d){return P[d]})}
 function num(v){return String(v).replace(/[۰-۹]/g,function(c){return P.indexOf(c)}).replace(/[٠-٩]/g,function(c){return A.indexOf(c)}).replace(/\D/g,'')}
 function clamp(n){n=parseInt(n,10);if(!n||n<1)n=1;return Math.min(n,9999)}
 function pill(lines){var p=document.getElementById('cartpill'),b=document.getElementById('cartn');if(!p)return;
  if(b){b.textContent=fa(lines);b.hidden=!lines}p.classList.toggle('has',lines>0);p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump')}
 function post(id,qty){var b=new URLSearchParams();b.set('csrf',tok);b.set('id',id);b.set('qty',qty);
  return fetch('cart_add.php',{method:'POST',body:b,credentials:'same-origin',headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw new Error('x');return r.json()})}
 function setInc(card,n){var i=card.querySelector('.inc');if(!i)return;i.hidden=!n;var b=i.querySelector('b');if(b)b.textContent=fa(n)}
 document.addEventListener('click',function(e){
  var t=e.target.closest('button');
  var qa=e.target.closest('.qa');
  if(qa&&t){
   var inp=qa.querySelector('.qn'),card=qa.closest('.card');
   if(t.classList.contains('add')){qa.classList.add('open');inp.value='1';inp.focus();inp.select();return}
   if(t.classList.contains('qm')){inp.value=Math.max(1,clamp(num(inp.value))-1);return}
   if(t.classList.contains('qp')){inp.value=clamp(num(inp.value))+1;return}
   if(t.classList.contains('qk')){var q=clamp(num(inp.value)),id=card.getAttribute('data-id');t.disabled=true;
    post(id,q).then(function(r){qa.classList.remove('open');setInc(card,r.inCart);pill(r.lines);card.classList.add('added');setTimeout(function(){card.classList.remove('added')},900)})
     .catch(function(){inp.title='افزودن انجام نشد؛ دوباره تلاش کنید.';inp.focus()}).then(function(){t.disabled=false});return}
  }
 });
 document.addEventListener('input',function(e){if(e.target.classList.contains('qn')){var v=num(e.target.value);e.target.value=v}});
 document.addEventListener('keydown',function(e){var qa=e.target.closest&&e.target.closest('.qa');if(!qa)return;
  if(e.key==='Enter'&&e.target.classList.contains('qn')){e.preventDefault();qa.querySelector('.qk').click()}
  if(e.key==='Escape')qa.classList.remove('open')});
 var f=document.getElementById('addf');
 if(f)f.addEventListener('submit',function(e){e.preventDefault();var q=clamp(num(f.qty.value));
  post(f.getAttribute('data-id'),q).then(function(r){pill(r.lines);var m=document.getElementById('addmsg');if(m)m.hidden=false}).catch(function(){f.submit()})});
})();
