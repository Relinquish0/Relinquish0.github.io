(function(){
'use strict';
var current='en';try{current=localStorage.getItem('preferred-lang')==='zh'?'zh':'en';}catch(e){}
function apply(){
 document.documentElement.lang=current==='zh'?'zh-CN':'en';
 document.querySelectorAll('[data-i18n-en]').forEach(function(el){var value=current==='zh'?el.dataset.i18nZh:el.dataset.i18nEn;if(value)el.textContent=value;});
 var button=document.getElementById('lang-toggle');var label=current==='zh'?'Switch to English':'切换为中文';
 button.querySelector('.lang-label').textContent=current==='zh'?'EN':'中';button.title=label;button.setAttribute('aria-label',label);
 document.dispatchEvent(new CustomEvent('site:language',{detail:{lang:current}}));
}
document.getElementById('lang-toggle').addEventListener('click',function(){current=current==='zh'?'en':'zh';try{localStorage.setItem('preferred-lang',current);}catch(e){}apply();});
apply();
})();
