try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}
// Si falla la carga de un módulo (por ejemplo, durante un despliegue), recargar solo una vez.
try{(function(){
 var key='bdm-module-reload';
 function recover(){
  try{
   if(window.sessionStorage.getItem(key))return;
   window.sessionStorage.setItem(key,'1');
   window.location.reload();
  }catch(e){}
 }
 window.addEventListener('error',function(e){
  var t=e.target;
  if(!t||!t.tagName)return;
  var src=t.tagName==='SCRIPT'&&t.type==='module'?t.src:t.tagName==='LINK'&&(t.rel==='modulepreload'||t.rel==='stylesheet')?t.href:'';
  if(!src)return;
  try{var u=new URL(src,window.location.href);if(u.origin===window.location.origin&&u.pathname.indexOf('/assets/')!==-1)recover();}catch(err){}
 },true);
 window.addEventListener('vite:preloadError',recover);
})()}catch(e){}
