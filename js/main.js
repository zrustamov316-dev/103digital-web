(function(){
  var NS='http://www.w3.org/2000/svg',svg=document.getElementById('mapsvg');
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
  el('rect',{width:520,height:370,fill:'#1e3658'});
  for(var i=0;i<4;i++)for(var j=0;j<3;j++){
    var park=(i==1&&j==1)||(i==3&&j==2);
    el('rect',{x:20+130*i,y:20+120*j,width:100,height:90,rx:10,fill:park?'#10343a':'#0e1e34'});
  }
  var route='M135 360V245H395V125';
  var rt=el('path',{d:route,fill:'none',stroke:'#408cff','stroke-width':7,'stroke-linecap':'round','stroke-linejoin':'round',opacity:0});
  var len=rt.getTotalLength();rt.style.strokeDasharray=len;rt.style.strokeDashoffset=len;
  [[10,125],[500,360]].forEach(function(p){el('circle',{cx:p[0],cy:p[1],r:13,fill:'#6e82a6'});el('path',{d:'M'+(p[0]-5)+' '+p[1]+'h10M'+p[0]+' '+(p[1]-5)+'v10',stroke:'#0e1e34','stroke-width':3})});
  var pin=el('g',{opacity:0,transform:'translate(395 125)'});
  var ring=el('circle',{r:10,fill:'none',stroke:'#19d3c5','stroke-width':2.5},pin);
  var pb=el('g',{},pin);
  el('path',{d:'M0 0L-12-14a14 14 0 1 1 24 0z',fill:'#ff4557'},pb);
  el('circle',{cy:-26,r:5,fill:'#fff'},pb);
  var am=el('g',{transform:'translate(135 360)'});
  el('circle',{r:17,fill:'#408cff'},am);el('path',{d:'M-3-9h6v6h6v6h-6v6h-6v-6h-6v-6h6z',fill:'#fff'},am);
  var lamp=el('circle',{cy:-24,r:5,fill:'#ff4557'},am);

  var steps=[].slice.call(document.querySelectorAll('#steps li')),eta=document.getElementById('eta'),etav=document.getElementById('etav'),btn=document.getElementById('sos');
  var busy=false,tmr;
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function reset(){
    steps.forEach(function(s){s.classList.remove('on')});eta.classList.remove('on','done');
    pin.setAttribute('opacity',0);rt.setAttribute('opacity',0);rt.style.strokeDashoffset=len;
    am.setAttribute('transform','translate(135 360)');etav.textContent='8 daqiqa';
  }
  function ringAnim(){var t0=performance.now();(function f(n){var p=((n-t0)/1400)%1;ring.setAttribute('r',10+p*38);ring.setAttribute('opacity',1-p);if(busy||pin.getAttribute('opacity')==1)requestAnimationFrame(f)})(t0)}
  async function run(){
    if(busy)return;busy=true;btn.disabled=true;btn.classList.remove('sos-pulse');reset();await sleep(150);
    pin.setAttribute('opacity',1);
    pb.animate([{transform:'translateY(-90px)'},{transform:'translateY(0)'}],{duration:600,easing:'cubic-bezier(.3,1.6,.5,1)'});
    ringAnim();steps[0].classList.add('on');await sleep(1100);
    steps[1].classList.add('on');rt.setAttribute('opacity',1);
    rt.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:700,fill:'forwards'});rt.style.strokeDashoffset=0;
    eta.classList.add('on');await sleep(1000);steps[2].classList.add('on');
    var D=6000,t0=performance.now();
    await new Promise(function(res){(function f(n){
      var p=Math.min(1,(n-t0)/D),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,pt=rt.getPointAtLength(len*e);
      am.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
      lamp.setAttribute('fill',Math.floor(n/160)%2?'#ff4557':'#408cff');
      etav.textContent=p<1?Math.max(1,Math.ceil(8*(1-e)))+' daqiqa':'Yetib keldi';
      if(p<1)requestAnimationFrame(f);else res()})(t0)});
    eta.classList.add('done');busy=false;btn.disabled=false;btn.textContent='Qayta ko\'rish';
  }
  btn.addEventListener('click',run);

  // chart + counters when visible
  var ch=document.getElementById('chart'),vals=[42,50,46,60,55,68,62,74,70,82,78,90];
  vals.forEach(function(){ch.insertBefore(document.createElement('i'),ch.firstChild)});
  var bars=ch.querySelectorAll('i');
  function fmt(v,f){return f=='s'?Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' '):f=='m'?v.toFixed(1)+' daq':Math.round(v)+'%'}
  var nums=document.querySelectorAll('[data-n]');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.disconnect();
    bars.forEach(function(b,i){setTimeout(function(){b.style.height=vals[i]+'%'},i*70)});
    var t0=performance.now();(function f(n){var p=Math.min(1,(n-t0)/1600),e=1-Math.pow(1-p,3);
      nums.forEach(function(x){x.textContent=fmt(+x.dataset.n*e,x.dataset.f)});if(p<1)requestAnimationFrame(f)})(t0);
  })},{threshold:.35});
  io.observe(document.getElementById('dash'));
})();

// scroll reveal
(function(){
  var els=document.querySelectorAll('.band,.marq,.feats .feat,.st,.dash,.faq details,.final .wrap > *,section h2');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  els.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=(i%4)*90+'ms';io.observe(e)});
})();
