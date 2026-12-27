/* Picks the language: ?lang=ml in the link, then the last choice, then the phone's language, then English */
(function(){
  var L=["en","ml","hi","ta"], ok=function(x){return L.indexOf(x)>=0}, root=document.documentElement;
  var l=new URLSearchParams(location.search).get("lang")||location.hash.slice(1);
  if(!ok(l)){ try{ l=localStorage.getItem("guide-lang"); }catch(e){} }
  if(!ok(l)) l=(navigator.languages||[navigator.language||""]).map(function(x){return x.slice(0,2)}).filter(ok)[0]||"en";
  function set(x){
    root.lang=x; try{ localStorage.setItem("guide-lang",x); }catch(e){}
    document.querySelectorAll(".lang button").forEach(function(b){ b.setAttribute("aria-pressed",String(b.dataset.l===x)); });
    document.dispatchEvent(new CustomEvent("langchange",{detail:x}));
  }
  root.lang=l;
  document.addEventListener("DOMContentLoaded",function(){
    set(l);
    document.querySelectorAll(".lang button").forEach(function(b){ b.onclick=function(){
      set(b.dataset.l);
      var u=new URL(location.href); u.searchParams.set("lang",b.dataset.l); u.hash=""; try{ history.replaceState(null,"",u); }catch(e){}
    }; });
  });
})();
