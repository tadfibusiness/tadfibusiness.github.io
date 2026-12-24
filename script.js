(function(){
var d=document.documentElement,T=window.TITLES||{};
function set(l,save){if(["ar","fr","en"].indexOf(l)<0)l="fr";d.lang=l;d.dir=l==="ar"?"rtl":"ltr";if(T[l])document.title=T[l];
document.querySelectorAll("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.lang===l)});
if(save){try{localStorage.setItem("lang",l)}catch(e){}}}
var s;try{s=localStorage.getItem("lang")}catch(e){}
var q=new URLSearchParams(location.search).get("lang");
set(q||s||(navigator.language||"fr").slice(0,2),false);
document.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){set(b.dataset.lang,true)})});
var p=document.querySelector("[data-until]");
if(p&&Date.now()>Date.parse(p.dataset.until)){p.hidden=true}
var lb=document.getElementById("lb");
if(lb&&lb.showModal){var im=lb.querySelector("img");document.querySelectorAll("[data-full]").forEach(function(b){b.addEventListener("click",function(){im.src=b.dataset.full;im.alt=b.querySelector("img").alt;lb.showModal()})});lb.addEventListener("click",function(e){if(e.target!==im)lb.close()})}
})();
