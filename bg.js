(function(){
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.addEventListener('DOMContentLoaded',function(){
var c=document.createElement('canvas');c.id='bg';
document.body.insertBefore(c,document.body.firstChild);
var x=c.getContext('2d');
var w,h,dpr=Math.min(window.devicePixelRatio||1,2),P=[],N=44,mx=-999,my=-999,run=true,running=true,f=0;
function size(){w=window.innerWidth;h=window.innerHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
size();
window.addEventListener('resize',size);
function rnd(a,b){return a+Math.random()*(b-a)}
for(var i=0;i<N;i++){P.push({x:rnd(0,w),y:rnd(0,h),vx:rnd(-.25,.25),vy:rnd(-.25,.25),r:rnd(1.2,2.6)})}
function move(e){var t=e.touches?e.touches[0]:e;if(t){mx=t.clientX;my=t.clientY}}
window.addEventListener('touchmove',move,{passive:true});
window.addEventListener('touchstart',move,{passive:true});
window.addEventListener('mousemove',move);
window.addEventListener('touchend',function(){mx=-999;my=-999});
document.addEventListener('visibilitychange',function(){
run=!document.hidden;
if(run&&!running){running=true;loop()}});
function col(){var h=(getComputedStyle(document.documentElement).getPropertyValue('--ac')||'').trim();if(/^#[0-9a-f]{6}$/i.test(h)){return parseInt(h.slice(1,3),16)+','+parseInt(h.slice(3,5),16)+','+parseInt(h.slice(5,7),16)}return '88,166,255'}
var sc=0;window.addEventListener('scroll',function(){sc=Date.now()},true);
function loop(){
if(!run){running=false;return}
f++;
if(f%2||Date.now()-sc<160||document.body.classList.contains('lock')){requestAnimationFrame(loop);return}
x.clearRect(0,0,w,h);
var rgb=col();
for(var i=0;i<N;i++){
var p=P[i];
var dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy);
if(d<110&&d>0){p.x+=dx/d*2;p.y+=dy/d*2}
p.x+=p.vx;p.y+=p.vy;
if(p.x<0)p.x=w;
if(p.x>w)p.x=0;
if(p.y<0)p.y=h;
if(p.y>h)p.y=0;
x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='rgba('+rgb+',.75)';x.fill();
for(var j=i+1;j<N;j++){
var q=P[j],ex=p.x-q.x,ey=p.y-q.y,e=ex*ex+ey*ey;
if(e<9000){x.strokeStyle='rgba('+rgb+','+(0.22*(1-e/9000))+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}
requestAnimationFrame(loop)}
loop()})
})();
