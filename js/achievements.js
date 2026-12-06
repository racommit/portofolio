(function(){
  var section = document.getElementById('Achievement');
  var row1 = document.getElementById('achRow1');
  var row2 = document.getElementById('achRow2');
  var row3 = document.getElementById('achRow3');
  if(!section || !row1 || !row2 || !row3) return;
  var rows = [row1, row2, row3];

  // ---------- 1. Daftar sertifikat ----------
  // Cepat : window.CERTS (dibuat oleh tools/build-certs.py, sudah ada thumbnail kecil)
  // Fallback: tebak img/sertifN.* secara PARALEL (lebih lambat, tanpa thumbnail)
  function getCerts(){
    if(window.CERTS && window.CERTS.length) return Promise.resolve(window.CERTS);
    var exts = ['jpg','png','JPG','PNG'], max = 30, jobs = [];
    function probe(n, ext){
      return new Promise(function(res){
        var im = new Image(), src = 'img/sertif' + n + '.' + ext;
        im.onload = function(){ res({n:n, title:'Certificate ' + n, full:src, thumb:src}); };
        im.onerror = function(){ res(null); };
        im.src = src;
      });
    }
    for(var n = 1; n <= max; n++){
      (function(n){
        jobs.push(Promise.all(exts.map(function(e){ return probe(n, e); }))
          .then(function(r){ return r.filter(Boolean)[0] || null; }));
      })(n);
    }
    return Promise.all(jobs).then(function(list){
      var out = [];
      for(var i = 0; i < list.length; i++){ if(!list[i]) break; out.push(list[i]); } // berhenti di nomor kosong pertama
      return out;
    });
  }

  // ---------- 2. Render baris marquee ----------
  var ITEM = 186; // lebar kartu 170 + gap 16 (samakan dengan .ach-img-item di CSS)
  function card(cert, eager){
    var btn = document.createElement('button');
    btn.className = 'ach-img-item';          // punya skeleton shimmer sampai gambar siap
    btn.type = 'button';
    var img = new Image();
    img.alt = cert.title; img.width = 170; img.height = 100;
    img.decoding = 'async';
    img.loading = eager ? 'eager' : 'lazy';
    if(eager) img.fetchPriority = 'high';
    img.onload = function(){ btn.classList.add('ld'); };
    img.onerror = function(){ btn.classList.add('ld'); };
    img.src = cert.thumb;
    btn.appendChild(img);

    var warmed = false;                      // pemanasan: unduh versi penuh saat hover/sentuh
    function warm(){ if(warmed) return; warmed = true; (new Image()).src = cert.full; }
    btn.addEventListener('pointerenter', warm);
    btn.addEventListener('touchstart', warm, {passive:true});
    btn.onclick = function(e){ e.stopPropagation(); openAchievementModal(cert.full, cert.title); };
    return btn;
  }

  function render(certs){
    if(!certs.length) return;
    rows.forEach(function(row, ri){
      var list = certs.slice();
      if(ri === 1) list.reverse();                                  // baris 2: urutan terbalik
      if(ri === 2){ var k = Math.floor(list.length / 2); list = list.slice(k).concat(list.slice(0, k)); } // baris 3: digeser setengah
      // satu "salinan" harus cukup lebar menutup layar
      var reps = Math.max(1, Math.ceil(1600 / (list.length * ITEM)));
      var copy = [];
      for(var r = 0; r < reps; r++) copy = copy.concat(list);
      var loopPx = copy.length * ITEM;
      var frag = document.createDocumentFragment();
      // 2 salinan saja (sebelumnya 3) => DOM lebih ringan; loop mulus karena geser tepat 1 salinan
      for(var c = 0; c < 2; c++){
        copy.forEach(function(cert, i){
          var node = card(cert, c === 0 && i < 7);   // ±layar pertama dimuat langsung
          if(c === 1){ node.tabIndex = -1; node.setAttribute('aria-hidden','true'); }
          frag.appendChild(node);
        });
      }
      row.appendChild(frag);
      row.style.setProperty('--loop', loopPx + 'px');
      row.style.animationDuration = Math.max(30, loopPx / 30) + 's';   // ~30px/detik
    });
  }

  // ---------- 3. Mulai hanya saat section hampir terlihat ----------
  // (tidak berebut bandwidth dengan hero & projects saat halaman baru dibuka)
  var started = false;
  function start(){
    if(started) return; started = true;
    getCerts().then(render);
  }
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      if(es.some(function(e){ return e.isIntersecting; })){ io.disconnect(); start(); }
    }, {rootMargin:'600px 0px'});
    io.observe(section);
  } else start();

  // ---------- Klik untuk pause / play ----------
  [1,2,3].forEach(function(num){
    var marqueeEl = document.getElementById('achMarquee' + num);
    var trackEl = document.getElementById('achRow' + num);
    if(marqueeEl && trackEl){
      marqueeEl.addEventListener('click', function(){
        trackEl.style.animationPlayState = trackEl.style.animationPlayState === 'paused' ? 'running' : 'paused';
      });
    }
  });

  // ---------- Modal ----------
  var modal = document.getElementById('achievementModal');
  var image = document.getElementById('achievementImage');
  var closeButton = document.getElementById('achievementClose');
  var titleEl = document.getElementById('achievementModalTitle');
  var descEl = document.getElementById('achievementDescription');

  function openAchievementModal(src, title){
    image.style.display = 'block';
    image.src = src;
    image.alt = title;
    descEl.textContent = 'Certificate and achievement documentation.';
    titleEl.textContent = title;
    modal.classList.add('on');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  }
  function closeAchievement(){
    modal.classList.remove('on');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  closeButton.addEventListener('click', closeAchievement);
  modal.addEventListener('click', function(e){ if(e.target === modal) closeAchievement(); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal.classList.contains('on')) closeAchievement();
  });
})();
