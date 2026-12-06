(function(){
  // Theme toggle
  document.getElementById('theme').onclick=function(){
    var h=document.documentElement,t=h.dataset.theme==='dark'?'light':'dark';
    h.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}
  };
})();
