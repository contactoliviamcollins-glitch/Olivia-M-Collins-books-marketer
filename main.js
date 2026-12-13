document.querySelector('.burger').addEventListener('click',function(){var n=document.querySelector('nav');n.classList.toggle('open');this.setAttribute('aria-expanded',n.classList.contains('open'))});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
document.querySelectorAll('form[data-fs]').forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var t=f.parentElement.querySelector('.thanks'),er=f.querySelector('.err');
fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}}).then(function(r){if(r.ok){f.style.display='none';t.style.display='block';t.scrollIntoView({behavior:'smooth',block:'center'})}else{er.style.display='block'}}).catch(function(){er.style.display='block'})})});
