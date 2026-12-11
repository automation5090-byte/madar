(function(){
  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }
  ready(function(){


    /* faq toggles */
    document.querySelectorAll('.mf-faq').forEach(function(el){
      el.setAttribute('role','button');
      el.setAttribute('tabindex','0');
      function tog(){ var a=el.querySelector('.mf-faq-a'); if(a) a.hidden=!a.hidden; }
      el.addEventListener('click',tog);
      el.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); tog(); } });
    });

    /* quote form -> whatsapp */
    var form=document.querySelector('form');
    if(form){
      form.addEventListener('submit',function(e){
        e.preventDefault();
        var g=function(sel){ var el=form.querySelector(sel); return el?(el.value||'').trim():''; };
        var lines=[];
        var pairs=[['input[name=name]','الاسم'],['input[name=email]','الإيميل'],['input[name=phone]','التليفون'],['input[name=subject]','الموضوع'],['select[name=country]','الدولة'],['select[name=service]','الخدمة'],['select[name=budget]','الميزانية'],['select[name=timeline]','الجدول الزمني'],['select[name=role]','صفة مقدم الطلب'],['textarea[name=pain]','التحدي'],['textarea[name=message]','الرسالة']];
        pairs.forEach(function(p){ var v=g(p[0]); if(v) lines.push(p[1]+': '+v); });
        var txt='طلب عرض سعر — مدار'+'\n'+lines.join('\n');
        window.open('https://wa.me/201127331488?text='+encodeURIComponent(txt),'_blank','noopener');
      });
    }

    /* enlarge tap targets on small screens */
    function tapFix(){
      if(window.innerWidth>1024) return;
      var els=document.querySelectorAll('a,button,input,select,textarea,summary');
      for(var i=0;i<els.length;i++){
        var el=els[i], r=el.getBoundingClientRect();
        if(r.width===0||r.height===0) continue;
        if(el.closest('.mdrawer')) continue;

        if(r.height<44) el.classList.add('tap44');
      }
    }
    tapFix();
    window.addEventListener('load',tapFix);

    /* floating whatsapp */
    var wa=document.createElement('a');
    wa.className='wa-float'; wa.href='https://wa.me/201127331488';
    wa.target='_blank'; wa.rel='noopener'; wa.setAttribute('aria-label','تواصل معنا على واتساب');
    wa.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.1 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1a11 11 0 0 1-5.6-4.9c-.4-.7-.9-1.6-.9-2.4 0-.8.4-1.4.7-1.7.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.4l.7 1.7c.1.2 0 .4-.1.5l-.4.5c-.1.2-.2.3 0 .6.3.5.7 1 1.2 1.4.5.4 1 .7 1.5.9.2.1.4.1.5-.1l.5-.6c.1-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.7-.1 1.3Z"/></svg><span>واتساب</span>';
    document.body.appendChild(wa);

    /* mobile drawer built from the desktop menu */
    var nav=document.querySelector('nav');
    if(!nav) return;
    var list=nav.querySelector('ul');
    if(!list) return;
    var burger=null, btns=nav.querySelectorAll('button');
    for(var i=0;i<btns.length;i++){
      var c=btns[i].className||'';
      if(c.indexOf('lg:hidden')>-1){ burger=btns[i]; break; }
    }
    if(!burger) return;
    var links=[].slice.call(list.querySelectorAll('a'));
    var cta=nav.querySelector('a[href*="get-quote"], a[href*="contact"]');
    var drawer=document.createElement('div');
    drawer.className='mdrawer'; drawer.id='mdrawer';
    var html='<div class="mdrawer__panel" role="dialog" aria-modal="true" aria-label="القائمة">';
    html+='<div class="mdrawer__head"><img class="mf-logo-img" src="assets/img/logo-madar.png" alt="مدار" style="height:30px;width:auto"/><button class="mdrawer__close" aria-label="إغلاق القائمة">&times;</button></div><ul>';
    links.forEach(function(a){
      var t=(a.textContent||'').trim(); if(!t) return;
      html+='<li><a href="'+a.getAttribute('href')+'">'+t+'</a></li>';
    });
    html+='</ul><a class="mdrawer__cta" href="'+(cta?cta.getAttribute('href'):'contact.html')+'">ابدأ مشروعك</a></div>';
    drawer.innerHTML=html;
    document.body.appendChild(drawer);
    var overlay=document.createElement('div'); overlay.className='mdrawer__overlay'; document.body.appendChild(overlay);
    function open(){ document.documentElement.classList.add('drawer-open'); burger.setAttribute('aria-expanded','true'); drawer.querySelector('.mdrawer__close').focus(); }
    function close(){ document.documentElement.classList.remove('drawer-open'); burger.setAttribute('aria-expanded','false'); burger.focus(); }
    burger.setAttribute('aria-expanded','false'); burger.setAttribute('aria-controls','mdrawer');
    burger.addEventListener('click',function(e){ e.preventDefault(); document.documentElement.classList.contains('drawer-open')?close():open(); });
    drawer.querySelector('.mdrawer__close').addEventListener('click',close);
    overlay.addEventListener('click',close);
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
    drawer.addEventListener('click',function(e){ if(e.target.tagName==='A') close(); });
  });
})();
