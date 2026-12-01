(function(){
'use strict';
var root=document.documentElement,theme=document.getElementById('mode-toggle'),menu=document.getElementById('menu-toggle'),nav=document.getElementById('main-nav');
function updateTheme(){
 var dark=root.dataset.mode==='dark',zh=root.lang.indexOf('zh')===0;
 var label=zh?(dark?'切换为浅色模式':'切换为深色模式'):(dark?'Switch to light mode':'Switch to dark mode');
 theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',label);theme.title=label;
 document.getElementById('theme-color').content=dark?'#10283F':'#F8F2EC';
}
function setMenu(open){
 var zh=root.lang.indexOf('zh')===0;
 menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',zh?(open?'关闭导航':'打开导航'):(open?'Close navigation':'Open navigation'));nav.classList.toggle('is-open',open);
}
theme.addEventListener('click',function(){root.dataset.mode=root.dataset.mode==='dark'?'light':'dark';try{localStorage.setItem('mode',root.dataset.mode);}catch(e){}updateTheme();});
menu.addEventListener('click',function(){setMenu(menu.getAttribute('aria-expanded')!=='true');});
nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
document.addEventListener('click',function(e){if(!e.target.closest('.site-header'))setMenu(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
document.addEventListener('site:language',function(){updateTheme();setMenu(false);});
window.matchMedia('(min-width:801px)').addEventListener('change',function(e){if(e.matches)setMenu(false);});
updateTheme();setMenu(false);
var workerUrl=document.body.dataset.workerSrc;
if(workerUrl&&'serviceWorker' in navigator){
 var hadController=Boolean(navigator.serviceWorker.controller),refreshing=false;
 navigator.serviceWorker.addEventListener('controllerchange',function(){
  if(hadController&&!refreshing){refreshing=true;window.location.reload();}
 });
 window.addEventListener('load',function(){
  navigator.serviceWorker.register(workerUrl,{updateViaCache:'none'}).then(function(registration){
   if(registration.waiting)registration.waiting.postMessage('SKIP_WAITING');
   registration.addEventListener('updatefound',function(){
    var worker=registration.installing;
    if(worker)worker.addEventListener('statechange',function(){if(worker.state==='installed'&&navigator.serviceWorker.controller)worker.postMessage('SKIP_WAITING');});
   });
  }).catch(function(){});
 });
}
})();
