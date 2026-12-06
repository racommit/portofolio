(function(){
  // Projects: [title, category, short, long, tech[], progress, image]
  var P=[
    ['GoesTi Serve','Business / Founded','Custom app development service, from concept to deployment.','A business offering custom application development for business and personal needs. From concept, design, and development through deployment — digital solutions that hit the mark.',['Laravel','React','Node.js','Python','MySQL'],100,'goestiserve.png'],
    ['Asset Tooling','Web App','Inventory management & tooling part monitoring for manufacturing.','An inventory management and tooling part monitoring system for the manufacturing industry: data input, real-time monitoring, entity management, and comprehensive reports.',['Laravel','MySQL','Bootstrap'],100,'assettolling.jpeg'],
    ['PDF Invoice Mobile','Mobile App','Mobile app for creating and managing PDF invoices automatically.','A mobile app to create and manage PDF invoices automatically: auto-generated invoice numbers, customer data, item lists, history, and PDF export.',['Mobile App','PDF Engine','Invoice System'],100,'invoice.jpeg'],
    ['Best Importir','Web App','Import-export e-commerce platform with order tracking.','A web e-commerce platform for import and export: product categories, order tracking, order reports, package tracking, and a user account system.',['PHP','MySQL','Bootstrap'],100,'ecommerce.jpeg'],
    ['Bot Angkatan','Bot + AI','Community WhatsApp bot with AI, finance, and an analytics dashboard.','A WhatsApp bot for a class-cohort community with AI integration (Groq/LLaMA), member management, dues tracking, auto-reply, broadcast, and a 10+ page React analytics dashboard.',['Node.js','Baileys','React','Groq AI'],90,'bot-angkatan.png'],
    ['Trading Finance','Finance','IDX stock analysis with technical analysis & market regime detection.','An Indonesia Stock Exchange analysis system with rule-based decision support: technical analysis, market regime detection, candlestick charts, and a scoring system.',['Python','Pandas','Matplotlib'],85,'trading.png'],
    ['Grooky','Finance','AI-powered personal finance assistant. Log transactions & get insights via chat.','An AI-based personal finance assistant: record transactions, track budgets, and get insights through chat, complete with a web dashboard, reporting, and Groq AI.',['Python','Flask','Groq AI'],75,'urmoney.jpg']
  ];

  var list=document.getElementById('grid');
  var wimg=document.getElementById('wimg'),wcat=document.getElementById('wcat'),
      wchips=document.getElementById('wchips'),wframe=document.querySelector('.wframe');
  var rows=[],cur=-1;

  function chips(a){return a.map(function(t){return'<span>'+t+'</span>'}).join('')}
  function pad(n){return n<10?'0'+n:''+n}

  function setActive(i){
    if(i===cur)return;
    cur=i;var p=P[i];
    rows.forEach(function(r,k){r.classList.toggle('on',k===i)});
    wimg.classList.add('swap');
    setTimeout(function(){
      if(cur!==i)return;                       // sudah pindah baris lain
      wimg.onload=wimg.onerror=function(){
        // gambar tinggi (screenshot mobile) => tampil penuh potret; selain itu => kartu landscape
        var portrait=wimg.naturalHeight>wimg.naturalWidth*1.15;
        wframe.classList.toggle('port',portrait);
        wframe.classList.toggle('land',!portrait);
        wimg.classList.remove('swap');
      };
      wimg.src='img/projects/'+p[6];wimg.alt=p[0];
    },140);
    wcat.textContent=p[1];
    wchips.innerHTML=chips(p[4]);
  }

  P.forEach(function(p,i){
    var li=document.createElement('li');
    li.style.transitionDelay=(i*70)+'ms';
    var b=document.createElement('button');b.className='wrow';b.type='button';
    b.innerHTML='<img class="wthumb" loading="lazy" src="img/projects/'+p[6]+'" alt="'+p[0]+'">'+
      '<span class="wn">'+pad(i+1)+'</span>'+
      '<span class="wt"><h3>'+p[0]+'</h3><p>'+p[2]+'</p></span>'+
      '<span class="wc">'+p[1]+'</span>'+
      '<span class="warr" aria-hidden="true">→</span>';
    var th=b.querySelector('.wthumb');
    th.addEventListener('load',function(){th.classList.toggle('port',th.naturalHeight>th.naturalWidth*1.15)});
    b.addEventListener('mouseenter',function(){list.classList.add('hov');setActive(i)});
    b.addEventListener('focus',function(){setActive(i)});
    b.onclick=function(){openProj(i)};
    li.appendChild(b);list.appendChild(li);rows.push(b);
  });
  list.addEventListener('mouseleave',function(){list.classList.remove('hov')});
  setActive(0);

  // munculkan baris satu per satu saat terlihat
  var lis=list.querySelectorAll('li');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
    },{threshold:.15});
    lis.forEach(function(li){io.observe(li)});
  }else lis.forEach(function(li){li.classList.add('in')});

  // Modal Projects
  var m=document.getElementById('modal');
  function openProj(i){
    var p=P[i];
    document.getElementById('mi').src='img/projects/'+p[6];
    document.getElementById('mi').alt=p[0];
    document.getElementById('mc').textContent=p[1];
    document.getElementById('mt').textContent=p[0];
    document.getElementById('md').textContent=p[3];
    document.getElementById('mk').innerHTML=p[4].map(function(t){return'<span>'+t+'</span>'}).join('');
    m.classList.add('on');document.body.style.overflow='hidden';
  }
  function closeProj(){
    m.classList.remove('on');
    document.body.style.overflow='';
  }
  document.getElementById('mx').onclick=closeProj;
  m.onclick=function(e){if(e.target===m)closeProj()};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on'))closeProj()});
})();
