(function(){
"use strict";
var T={
fr:{title:"Apps by Chrysaliide Solutions",subtitle:"Applications Android gratuites de Chrysaliide Solutions, à télécharger directement.",
loading:"Chargement…",error:"Impossible de charger la liste des applis. Réessayez plus tard.",
version:"Version",size:"Taille",android:"Android",updated:"Mise à jour",download:"Télécharger l'APK",
sha:"Empreinte SHA-256 (pour vérifier le fichier)",copy:"Copier",copied:"Copié",copiedToast:"Empreinte copiée",
whatsnew:"Nouveautés",history:"Versions précédentes",
installTitle:"Installer sur Android",
step1:"Touchez « Télécharger l'APK » et attendez la fin du téléchargement.",
step2:"Ouvrez le fichier depuis la notification ou l'appli « Fichiers ».",
step3:"Si Android le demande, touchez « Paramètres » puis activez « Autoriser les sources inconnues » (autoriser cette source) pour votre navigateur ou « Fichiers ».",
step4:"Revenez en arrière et touchez « Installer ». Vos réglages et données sont conservés lors d'une mise à jour.",
step5:"Par sécurité, vérifiez que l'empreinte SHA-256 du fichier correspond à celle affichée ici.",
updNote:"Ensuite, l'appli se met à jour toute seule : {path}.",
downloadsOne:"1 téléchargement",downloadsMany:"{n} téléchargements",
privacy:"Confidentialité",kicker:"Applications Android",allCats:"Toutes",back:"Toutes les applis",open:"Voir l'appli",details:"Informations",versions:"Versions disponibles",current:"Actuelle",guide:"Mode d'emploi",legal:"Mentions légales",mb:"Mo"},
en:{title:"Apps by Chrysaliide Solutions",subtitle:"Free Android apps from Chrysaliide Solutions, to download directly.",
loading:"Loading…",error:"Couldn't load the app list. Please try again later.",
version:"Version",size:"Size",android:"Android",updated:"Updated",download:"Download the APK",
sha:"SHA-256 fingerprint (to verify the file)",copy:"Copy",copied:"Copied",copiedToast:"Fingerprint copied",
whatsnew:"What's new",history:"Previous versions",
installTitle:"Install on Android",
step1:"Tap “Download the APK” and wait for the download to finish.",
step2:"Open the file from the notification or the “Files” app.",
step3:"If Android asks, tap “Settings” and turn on “Allow from this source” (unknown apps) for your browser or the “Files” app.",
step4:"Go back and tap “Install”. Your settings and data are kept when you update.",
step5:"For safety, check that the file's SHA-256 fingerprint matches the one shown here.",
updNote:"After that, the app updates itself: {path}.",
downloadsOne:"1 download",downloadsMany:"{n} downloads",
privacy:"Privacy",kicker:"Android apps",allCats:"All",back:"All apps",open:"View app",details:"Details",versions:"Available versions",current:"Current",guide:"User guide",legal:"Legal notice",mb:"MB"}};
var DL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M12 3v12M6 10l6 6 6-6M4 20h16"/></svg>';
var AR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var BK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
var data=null,lang="fr",cat="";
function catKey(app){return app.category?(app.category.fr||pick(app.category)):""}
function catLabel(app){return app.category?pick(app.category):""}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function pick(o){return o&&typeof o==="object"&&!Array.isArray(o)?(o[lang]||o.fr||""):(o||"")}
function size(b){return (b/1048576).toFixed(1).replace(".",lang==="fr"?",":".")+"\u00a0"+T[lang].mb}
function date(d){try{return new Date(d+"T12:00:00").toLocaleDateString(lang==="en"?"en-GB":"fr-FR",{day:"numeric",month:"short",year:"numeric"})}catch(e){return d}}
function list(a){return "<ul>"+(a||[]).map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul>"}
function privacyHref(url){
 if(!url)return "";
 if(/^confidentialite\.html(\?|$)/.test(url))return url+(url.indexOf("?")>=0?"&":"?")+"lang="+lang;
 return url;
}
function find(id){if(!data)return null;for(var i=0;i<data.apps.length;i++)if(data.apps[i].id===id)return data.apps[i];return null}
/* tile: app.image (screenshot/banner, optional) else app.icon */
function tile(app){
 var L=app.latest,t=T[lang];
 var vis=app.image?'<img class="shot" src="'+esc(app.image)+'" alt="" loading="lazy">':'<img class="icon" src="'+esc(app.icon)+'" alt="" width="150" height="150" loading="lazy">';
 return '<a class="tile" href="#'+esc(app.id)+'" aria-label="'+esc(t.open+" : "+app.name)+'">'+
 '<div class="vis">'+vis+'</div>'+
 '<div class="cap"><div>'+(catLabel(app)?'<span class="cat">'+esc(catLabel(app))+'</span>':'')+'<h2>'+esc(app.name)+'</h2>'+
 '<p class="v">'+t.version+' <bdi dir="ltr">'+esc(L.versionName)+'</bdi> · '+esc(date(L.date))+'</p></div>'+
 '<span class="go" aria-hidden="true">'+AR+'</span></div></a>';
}
function detail(app){
 var L=app.latest,t=T[lang],h='';
 h+='<a class="back" href="#">'+BK+'<span>'+t.back+'</span></a>';
 h+='<div class="dhead"><img src="'+esc(app.icon)+'" alt="" width="128" height="128"><div>'+(catLabel(app)?'<span class="cat">'+esc(catLabel(app))+'</span>':'')+'<h1>'+esc(app.name)+'</h1>'+
  '<p class="v">'+t.version+' <bdi dir="ltr">'+esc(L.versionName)+'</bdi> · '+esc(date(L.date))+'</p></div></div>';
 h+='<ul class="tags">'+(pick(app.tags)||[]).map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+'</ul>';
 h+='<p class="desc">'+esc(pick(app.description))+'</p>';
 h+='<div class="actions"><a class="btn pri" href="'+esc(L.apkUrl)+'" download>'+DL+'<span>'+t.download+' · <bdi dir="ltr">v'+esc(L.versionName)+'</bdi></span></a>';
 if(app.privacyUrl)h+='<a class="btn sec" href="'+esc(privacyHref(app.privacyUrl))+'">'+t.privacy+'</a>';
 if(app.guideUrl)h+='<a class="btn sec" href="'+esc(app.guideUrl)+'">'+t.guide+'</a>';
 h+='</div><p class="dlcount" hidden></p>';
 h+='<div class="detail-grid"><div>';
 h+='<h2 class="sec-t">'+t.whatsnew+' · <bdi dir="ltr">v'+esc(L.versionName)+'</bdi></h2><div class="panel">'+list(pick(L.changelog))+'</div>';
 h+='<h2 class="sec-t">'+t.details+'</h2><div class="meta"><div><b>'+t.version+'</b><bdi dir="ltr">'+esc(L.versionName)+'</bdi></div><div><b>'+t.size+'</b>'+size(L.sizeBytes)+'</div><div><b>'+t.android+'</b><bdi dir="ltr">'+esc(L.android||("API "+L.minSdk))+'</bdi></div></div>'+
  '<div class="sha"><label>'+t.sha+'</label><div class="sha-row"><code>'+esc(L.sha256)+'</code><button class="copy" type="button" data-sha="'+esc(L.sha256)+'">'+t.copy+'</button></div></div>';
 h+='</div><div>';
 h+='<h2 class="sec-t">'+t.installTitle+'</h2><ol class="steps">'+["step1","step2","step3","step4","step5"].map(function(k){return"<li>"+esc(t[k])+"</li>"}).join("")+'</ol>'+(app.updatePath?'<p class="note">'+esc(t.updNote.replace("{path}",pick(app.updatePath)))+'</p>':'');
 h+='</div></div>';
 return h;
}
function fmtDownloads(n){var t=T[lang];if(n===1)return t.downloadsOne;return t.downloadsMany.replace("{n}",String(n))}
function route(){
 var id=decodeURIComponent((location.hash||"").replace(/^#\/?/,"")),app=find(id),home=document.getElementById("home"),det=document.getElementById("detail"),t=T[lang];
 if(app){
  det.innerHTML=detail(app);det.hidden=false;home.hidden=true;
  document.title=app.name+" · "+t.title;
 }else{
  det.hidden=true;det.innerHTML="";home.hidden=false;document.title=t.title;
 }
}
function renderList(){
 var t=T[lang],seen={},cats=[];
 data.apps.forEach(function(a){var k=catKey(a);if(k&&!seen[k]){seen[k]=1;cats.push({k:k,l:catLabel(a)})}});
 if(cat&&!seen[cat])cat="";
 var box=document.getElementById("cats");
 if(box){box.hidden=cats.length<2;box.innerHTML=[{k:"",l:t.allCats}].concat(cats).map(function(c){return '<button type="button" class="chip'+(c.k===cat?' on':'')+'" data-cat="'+esc(c.k)+'" aria-pressed="'+(c.k===cat)+'">'+esc(c.l)+'</button>'}).join("")}
 document.getElementById("apps").innerHTML=data.apps.filter(function(a){return !cat||catKey(a)===cat}).map(tile).join("");
}
function render(){
 var t=T[lang],root=document.documentElement;
 root.lang=lang;
 document.querySelectorAll("[data-i]").forEach(function(el){var k=el.getAttribute("data-i");if(t[k])el.textContent=t[k]});
 var lb=document.getElementById("lang");lb.innerHTML='<span'+(lang==="fr"?' class="on"':'')+'>FR</span> | <span'+(lang==="en"?' class="on"':'')+'>EN</span>';lb.setAttribute("aria-label",lang==="fr"?"Switch to English":"Passer en français");
 if(data)renderList();
 route();
}
function toast(msg){var el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove("show")},1800)}
function copy(txt,btn){
 function done(){btn.textContent=T[lang].copied;btn.classList.add("ok");toast(T[lang].copiedToast);setTimeout(function(){btn.textContent=T[lang].copy;btn.classList.remove("ok")},1800)}
 function legacy(){var ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(ta);done()}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(done,legacy);else legacy();
}
document.addEventListener("click",function(e){
 var ch=e.target.closest(".chip");if(ch&&data){cat=ch.getAttribute("data-cat")||"";renderList();return}
 var b=e.target.closest(".copy");if(b){copy(b.getAttribute("data-sha"),b);return}
 if(e.target.closest("#lang")){lang=lang==="fr"?"en":"fr";try{localStorage.setItem("lang",lang)}catch(x){}render()}
});
window.addEventListener("hashchange",function(){route();window.scrollTo(0,0)});
var q=(location.search.match(/[?&]lang=(fr|en)/)||[])[1],s=null;try{s=localStorage.getItem("lang")}catch(x){}
if(s!=="fr"&&s!=="en")s=null;
lang=q||s||((navigator.language||"").toLowerCase().indexOf("fr")===0?"fr":"en");
document.getElementById("yr").textContent=new Date().getFullYear();
render();
fetch("apps.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw r;return r.json()}).then(function(j){data=j;render()})
.catch(function(){document.getElementById("apps").innerHTML='<p class="loading">'+T[lang].error+'</p>'});
var tt=document.getElementById("totop");if(tt){var onS=function(){tt.classList.toggle("show",window.scrollY>400)};window.addEventListener("scroll",onS,{passive:true});onS();tt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})})}
})();
