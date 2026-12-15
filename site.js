var b=document.querySelector(".theme"),r=document.documentElement;
function sync(){var d=r.dataset.theme=="dark";b.setAttribute("aria-pressed",d);document.querySelector('meta[name="theme-color"]').content=d?"#12233a":"#f2f0ea"}
b.onclick=function(){r.dataset.theme=r.dataset.theme=="dark"?"light":"dark";localStorage.setItem("theme",r.dataset.theme);sync()};sync();
if(document.querySelector(".reel")){
// reel: one silent looping clip at a time; hover/focus picks it on desktop, the middle one on touch
var vids=[].slice.call(document.querySelectorAll(".reel video")),reel=document.querySelector(".reel"),
still=matchMedia("(prefers-reduced-motion:reduce)").matches,seen=false;
function only(a){reel.classList.toggle("live",!!a);vids.forEach(function(v){var on=v==a;v.parentNode.classList.toggle("on",on);if(on&&!still)v.play().catch(function(){});else v.pause()})}
function mid(){if(!seen)return only(null);var r=reel.getBoundingClientRect(),c=r.left+r.width/2,best,d=1e9;
  vids.forEach(function(v){var b=v.getBoundingClientRect(),x=Math.abs(b.left+b.width/2-c);if(x<d){d=x;best=v}});only(best)}
if(matchMedia("(hover:hover)").matches){reel.onmouseleave=function(){only(null)};reel.addEventListener("focusout",function(e){if(!reel.contains(e.relatedTarget))only(null)})}
else{new IntersectionObserver(function(es){seen=es[0].isIntersecting;mid()},{threshold:.5}).observe(reel);reel.addEventListener("scroll",mid,{passive:true})}
vids.forEach(function(v){
  v.onmouseenter=v.onfocus=function(){only(v)};
  function t(){if(!v.parentNode.classList.contains("on")){only(v);if(still)v.play()}else if(v.paused)v.play();else v.pause()}
  v.onclick=t;v.onkeydown=function(e){if(e.key==" "||e.key=="Enter"){e.preventDefault();t()}}});
}
