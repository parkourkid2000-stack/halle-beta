(function(){
var TO='https://formsubmit.co/ajax/hallemski@gmail.com';
function send(d){d._template='table';d._captcha='false';d['Page']=location.pathname;
 return fetch(TO,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok||String(j.success)!=='true')throw new Error('send failed')})})}
var OOPS='That didn’t send. Please try again, or message me on Instagram @halleliftss.';
var mail=function(s){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)};
var phone=function(s){return s.replace(/\D/g,'').length>=10};
document.addEventListener('submit',function(e){
 var f=e.target;if(!f.matches('.enq,.cf'))return;e.preventDefault();
 var v=function(n){var x=f.elements[n];return x&&x.value?x.value.trim():''},st=f.querySelector('.fst'),b=f.querySelector('button[type=submit]'),t=b.textContent;
 if(v('_honey'))return;
 var c=v('contact'),em=v('email'),bad='';
 if(!v('name'))bad='Pop your first name in so I know who to say hi to.';
 else if(f.elements.contact&&!mail(c)&&!phone(c))bad='Add a mobile number or email so I can reply.';
 else if(f.elements.email&&!mail(em))bad='Add your email so I can reply.';
 else if(f.matches('.cf')&&!v('message'))bad='Write me a little message first.';
 if(bad){st.textContent=bad;return}
 var d={'First name':v('name')},src=f.dataset.source;
 if(c)d['Mobile or email']=c;if(em)d['Email']=em;if(mail(c)||em)d._replyto=em||c;
 if(v('topic9'))d['About']=v('topic9');if(v('detail'))d['Chose']=v('detail');if(v('mobile'))d['Mobile']=v('mobile');
 if(v('message'))d['Message']=v('message');if(v('injuries'))d['Injuries or health']=v('injuries');
 if(f.elements.news)d['Wants training tips by email']=f.elements.news.checked?'Yes':'No';
 d._subject=(src==='guide'?'Free guide request from ':'Website enquiry from ')+v('name')+(src?' ('+src+' page)':'');
 b.disabled=true;b.textContent='Sending…';st.textContent='';
 send(d).then(function(){location.href=b.dataset.next||'/thank-you'},function(){b.disabled=false;b.textContent=t;st.textContent=OOPS});
});
window.hlQuiz=function(c,b,done){
 var box=b.closest('.card'),q=function(s){var x=box.querySelector(s);return x?x.value.trim():''},nm=q('input[autocomplete=given-name]'),tel=q('input[type=tel]'),n=box.querySelector('.fst');
 if(!n){n=document.createElement('p');n.className='fst';n.setAttribute('role','status');n.style.color='#FFB4A6';box.querySelector('.cbody').appendChild(n)}
 if(!nm||!phone(tel)){n.textContent='Add your first name and mobile so I can say hello.';return}
 var s=c.state,d={'First name':nm,'Mobile':tel,'Starting point':({'new':'New to the gym',build:'Training already, wants more',event:'Has an event coming up'})[s.level]||'','Hoping for':s.goals.join(', ')||'(none picked)'};
 Object.keys(s.answers).forEach(function(k,i){d['Answer '+(i+1)]=[].concat(s.answers[k]).join(', ')});
 d['Message']=q('textarea')||'(nothing added)';d._subject='Quiz enquiry from '+nm;
 b.disabled=true;n.textContent='';send(d).then(function(){b.disabled=false;done()},function(){b.disabled=false;n.textContent=OOPS});
};
document.addEventListener('click',function(e){
 var m=document.querySelector('.mnav[open]');if(m&&(!e.target.closest('.mnav')||e.target.closest('.mnav a')))m.removeAttribute('open');
 var a=e.target.closest('.plan .tl');if(a){var s=document.querySelector('.enq select'),t=a.closest('.plan').querySelector('h3').textContent;if(s)s.value=t}
});
var dl;
document.addEventListener('click',function(e){
 var a=e.target.closest('.vd[data-reel]');if(!a||e.metaKey||e.ctrlKey||!window.HTMLDialogElement)return;e.preventDefault();
 if(!dl){dl=document.createElement('dialog');dl.className='vm';dl.innerHTML='<div class="vmb"><a target="_blank" rel="noopener">Open in Instagram</a><button type="button">Close</button></div><iframe allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';document.body.appendChild(dl);
  dl.addEventListener('click',function(x){if(x.target===dl||x.target.closest('button'))dl.close()});dl.addEventListener('close',function(){dl.querySelector('iframe').src='about:blank'})}
 dl.setAttribute('aria-label',a.querySelector('b').textContent);dl.querySelector('a').href=a.href;var f=dl.querySelector('iframe');f.title=a.querySelector('b').textContent;f.src='https://www.instagram.com/reel/'+a.dataset.reel+'/embed/';dl.showModal();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var m=document.querySelector('.mnav[open]');if(m)m.removeAttribute('open')}});
})();
