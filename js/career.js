(function(){
  // Durasi kerja otomatis
  document.querySelectorAll('[data-dyn]').forEach(function(el){
    var n=new Date(),y=+el.dataset.y,mo=+el.dataset.m;
    var t=Math.max(1,(n.getFullYear()-y)*12+(n.getMonth()+1-mo)+1);
    el.textContent=el.dataset.l+' — Present · '+t+' '+(t===1?'mo':'mos');
  });
})();
