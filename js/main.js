(function(){
var $=function(s,g){return Array.prototype.slice.call((g||document).querySelectorAll(s))},tinh=matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate,nay='cubic-bezier(.3,1.5,.5,1)';
if(!tinh){
  // cac tam bai bay len tu trong bia ho so khi mo trang
  $('.tam').forEach(function(t,i){t.animate([{transform:'translate(calc(var(--x)*.55),230px) rotate(0deg)'},{transform:'translate(calc(var(--x)*1.1),calc(var(--y) - 70px)) rotate(var(--r))',offset:.65},{transform:'translate(var(--x),var(--y)) rotate(var(--r))'}],{duration:1150,delay:250+i*90,easing:'cubic-bezier(.3,.9,.4,1)',fill:'backwards'})});
  $('.chuto i').forEach(function(t,i){t.style.display='inline-block';t.animate([{opacity:0,transform:'translateX(60px) rotate(4deg)'},{opacity:1,transform:'none'}],{duration:700,delay:i*220,easing:nay,fill:'backwards'})});
  var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var c=e.target.className;
    if(c=='ghi')e.target.animate([{transform:'rotate(-14deg) translateY(50px)'},{transform:'rotate(-3deg)'}],{duration:700,easing:nay});
    else e.target.animate([{transform:'translateY(120px)'},{transform:'none'}],{duration:760,delay:n++*70,easing:nay,fill:'backwards'})})},{threshold:.15});
  $('.ghi,.day li').forEach(function(x){io.observe(x)});
}
// the ten dung dua nhu con lac: re chuot ngang la bi day
var treo=document.querySelector('.treo'),goc=-6,vt=0,chay=0,cu=0;
function lac(t){var dt=Math.min(.032,(t-cu)/1000||.016);cu=t;vt+=(-34*(goc+4)-1.5*vt)*dt;goc+=vt*dt;treo.style.setProperty('--goc',goc.toFixed(2)+'deg');if(Math.abs(vt)>.25||Math.abs(goc+4)>.12)requestAnimationFrame(lac);else chay=0}
function day(v){vt=Math.max(-95,Math.min(95,vt+v));if(!chay){chay=1;cu=performance.now();requestAnimationFrame(lac)}}
if(!tinh){treo.addEventListener('pointermove',function(e){if(e.pointerType=='mouse'&&!keo)day(-e.movementX*1.1)});treo.addEventListener('click',function(){day(70)})}
// dai Mobius: cac o vuong sap theo chieu sau, keo de xoay
var cv=document.getElementById('mobius'),cx=cv.getContext('2d'),q=.5,ng=-.95,keo=0,thay=0,lx,ly;
function ve(){var W=cv.width,H=cv.height,N=72,M=6,P=[],o=[],i,j,ca=Math.cos(q),sa=Math.sin(q),cb=Math.cos(ng),sb=Math.sin(ng);
  for(i=0;i<=N;i++){P[i]=[];for(j=0;j<=M;j++){var u=i/N*2*Math.PI,v=(j/M-.5)*1.05,r=1+v*Math.cos(u/2),x=r*Math.cos(u),y=r*Math.sin(u),z=v*Math.sin(u/2),X=x*ca-y*sa,Y=x*sa+y*ca,Y2=Y*cb-z*sb,Z=Y*sb+z*cb,k=132*4/(4+Z);P[i][j]=[W/2+X*k,H/2+Y2*k,Z]}}
  for(i=0;i<N;i++)for(j=0;j<M;j++){var a=P[i][j],b=P[i+1][j],c=P[i+1][j+1],d=P[i][j+1];o.push([a,b,c,d,(a[2]+b[2]+c[2]+d[2])/4,i,j])}
  o.sort(function(a,b){return b[4]-a[4]});cx.clearRect(0,0,W,H);cx.lineJoin='round';
  var ms=['#FF0090','#FFE14A','#5FD0E8','#8CFF4F','#C79BFF','#FF5A36'];
  o.forEach(function(f){cx.beginPath();for(var n=0;n<4;n++)cx[n?'lineTo':'moveTo'](f[n][0],f[n][1]);cx.closePath();cx.fillStyle=(f[5]>>2)%2?ms[(f[5]>>3)%6]:'#fff';cx.fill();cx.strokeStyle=cx.fillStyle;cx.lineWidth=1;cx.stroke();cx.strokeStyle='#2E0F4A';cx.lineWidth=5;cx.beginPath();if(f[6]==0){cx.moveTo(f[0][0],f[0][1]);cx.lineTo(f[1][0],f[1][1])}if(f[6]==M-1){cx.moveTo(f[3][0],f[3][1]);cx.lineTo(f[2][0],f[2][1])}cx.stroke()})}
function quay(){if(!thay)return;if(!keo)q+=.006;ve();requestAnimationFrame(quay)}
ve();if(!tinh)new IntersectionObserver(function(e){var t=e[e.length-1].isIntersecting;if(t&&!thay){thay=1;requestAnimationFrame(quay)}else if(!t)thay=0}).observe(cv);
cv.addEventListener('pointerdown',function(e){keo=1;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',function(e){if(!keo)return;q+=(e.clientX-lx)*.01;ng+=(e.clientY-ly)*.01;lx=e.clientX;ly=e.clientY;if(tinh)ve()});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){keo=0})});
// danh dau phan dang xem
var nav=$('.thanh nav>a'),so=$('.so a'),bai=$('.bai'),cho=0;
function dau(){cho=0;var y=innerHeight*.35,i=-1,j=-1;bai.forEach(function(b,k){if(b.getBoundingClientRect().top<=y)i=k});nav.forEach(function(a,k){if(document.querySelector(a.getAttribute('href')).getBoundingClientRect().top<=y)j=k});if(j!=1)i=-1;nav.forEach(function(a,k){a.classList.toggle('dang',k===j)});so.forEach(function(a,k){a.classList.toggle('dang',k===i);if(k===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(dau)},{passive:true});addEventListener('resize',dau);dau();
// video: phat ngay trong trang; mo tep tai may thi YouTube chan nhung nen de link mo tab moi
var ph=document.getElementById('phat');ph.addEventListener('click',function(e){if(!/^http/.test(location.protocol))return;e.preventDefault();var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+ph.dataset.video+'?autoplay=1&rel=0';f.title='Video thuyết trình giữa kì của Nhóm 06';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';ph.replaceWith(f);f.focus()});
var d=document.getElementById('xem'),k=d.querySelector('.khung'),ten=document.getElementById('xem-ten');
function mo(n,ds,mot){ten.textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var im=new Image();im.alt=mot?n:n+', trang '+(i+1);if(!mot){im.width=1100;im.height=1424;im.loading=i>1?'lazy':'eager'}im.src=s;k.appendChild(im)});document.documentElement.style.overflow='hidden';d.showModal();k.scrollTop=0}
$('[data-bao]').forEach(function(b){b.addEventListener('click',function(){var i=b.dataset.bao,ds=[];for(var p=1;p<=+b.dataset.trang;p++)ds.push('assets/trang/b'+i+'-'+p+'.webp');mo('Báo cáo Bài '+i,ds,false)})});
$('[data-anh]').forEach(function(b){b.addEventListener('click',function(){mo(b.querySelector('img').alt,[b.dataset.anh],true)})});
document.getElementById('dong').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('close',function(){if(d.open)return;document.documentElement.style.overflow='';k.textContent=''});
})();
