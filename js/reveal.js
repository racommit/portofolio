(function(){
  // Scroll-linked emphasis: lingkaran & garis bawah "tergambar" sesuai posisi
  // elemen terhadap tengah layar. Tepat di tengah = penuh, menjauh = menghilang.
  // Lingkaran juga dapat efek parallax (geser + miring + skala tipis).
  var els=[].slice.call(document.querySelectorAll('.mk-c,.mk-u'));
  if(!els.length)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    els.forEach(function(el){el.style.setProperty('--p',1)});return;
  }
  function ease(t){return t*t*(3-2*t)}          // smoothstep
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  var ticking=false;
  function update(){
    ticking=false;
    var vh=innerHeight,mid=vh/2;
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.bottom<-100||r.top>vh+100){return}   // di luar layar: lewati
      var off=(r.top+r.height/2-mid)/mid;        // -1 (atas) .. 0 (tengah) .. 1 (bawah)
      var d=Math.abs(off);
      var p=ease(clamp((0.55-d)/0.3,0,1));       // penuh saat d<=0.25, nol saat d>=0.55
      el.style.setProperty('--p',p.toFixed(3));
      if(el.classList.contains('mk-c')){
        el.style.setProperty('--py',(off*-14).toFixed(1)+'px');
        el.style.setProperty('--rot',(off*-4).toFixed(2)+'deg');
        el.style.setProperty('--sc',(1+(1-clamp(d,0,1))*0.04).toFixed(3));
      }
    });
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',req);
  update();
})();
