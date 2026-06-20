/* Barre de progression de lecture */
(function(){
  var fill=document.getElementById('progress');
  function upd(){
    if(!fill)return;
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    var p=max>0?(h.scrollTop/max)*100:0;
    fill.style.width=p+'%';
  }
  window.addEventListener('scroll',upd,{passive:true});
  window.addEventListener('resize',upd);
  upd();

  /* Sommaire mobile */
  var t=document.getElementById('menuToggle'),s=document.getElementById('sidebar');
  if(t&&s){t.addEventListener('click',function(){s.classList.toggle('open');});
    s.addEventListener('click',function(e){if(e.target.tagName==='A'&&window.innerWidth<=920)s.classList.remove('open');});}

  /* Scroll-spy : surligne la section active dans le sommaire */
  var links=[].slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var secs=links.map(function(a){var el=document.getElementById(a.getAttribute('href').slice(1));return el?{a:a,el:el}:null;}).filter(Boolean);
  function spy(){
    var pos=window.scrollY+120,cur=null;
    secs.forEach(function(o){if(o.el.offsetTop<=pos)cur=o;});
    links.forEach(function(a){a.classList.remove('active');});
    if(cur)cur.a.classList.add('active');
  }
  window.addEventListener('scroll',spy,{passive:true});spy();

  /* Marque le chapitre comme lu une fois arrivé à 92% (localStorage) */
  var id=document.body.getAttribute('data-chapter');
  function mark(){
    if(!id)return;
    var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;
    if(max>0 && h.scrollTop/max>0.92){
      try{localStorage.setItem('bpl_done_'+id,'1');}catch(e){}
    }
  }
  window.addEventListener('scroll',mark,{passive:true});
})();
