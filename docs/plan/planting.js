// North is up. Share the fig, the paths, the outline of the pool and
// the furniture with the 42 m garden in Plan C. All coordinates in metres.
const spread=2.7;
const posts=[[-14.15,3.35],[-10.35,3.35],[-14.15,6.65],[-10.35,6.65]];
const stops=[
  [160,-12.25,5,7,'White wisteria','The vine grows up and over a 3 m trellis. Walk beneath a canopy of white flowers on the way to the holly. See the view below.'],
  [182,...holly,9,'The holly','Follow the worn grass on the north side towards the glass. Curl left behind the tree, then left again past the fork into the hollow.'],
  [220,-12.15,-11.4,11,'Country garden','Follow the mown path from the holly towards the fern table. Foxgloves rise above loose drifts of poppies, oxeye daisies, buttercups and cornflowers.'],
  [247,-5.9,-15.9,7,'Cherry laurel','A single laurel nearly 6 m tall fills the clearing at the end of the mown path. Look for upright white flowers and the paler leaves at the tips.'],
  [269,-3.35,-18.3,7,'Devil’s ivy','The vines climb a coir pole by the table. Gold and green heart-shaped leaves trail down among the ferns.'],
  [295,6.1,-15.05,6.7,'Giant water lilies','Two great upturned rims on the far side of the pool. Keep the smaller flowering lilies nearby and the open water where the koi surface.'],
  [322,14.55,-12.35,11.8,'Sand and stone','Look across the koi to a raised strip of raked sand. Bamboo frames mossy rocks, two white azaleas and a dwarf maple in autumn red.'],
  [16,15.2,4.6,7.4,'Four roses','Crimson, white, pink and yellow, one bush of each. A curve of grass leads in from the path between the east bench and the orchard.'],
  [97,-2.6,15.58,10.6,'Kitchen beds','From the water pipe to the orchard, look for mint and rosemary, jalapeños and tomatoes, then raspberries and runner beans. Potatoes grow in the deeper fourth bed.'],
  [139,-8.4,7.23,7.9,'Mint and rosemary','Look for the bright green mint beside the grey-green rosemary. Step through the gap between them for a view under the fig.']
];
function hollySection(){
  let s=path('M0 10 A21 21 0 0 1 2.95 -.73 L20 -.73 V10Z','#e7e8ce','none');
  for(const r of [21,20.72])s+=path('M'+(21-r)+' 10 A'+r+' '+r+' 0 0 1 '+(21-Math.sqrt(r*r-100))+' 0','none',sea,.09);
  s+=rect(0,10,20,.36,sand)+rect(.64,9.89,19.36,.15,'#689544');
  // Section looking north. The tree axis is 4.65 m from the wall.
  s+=path('M3 9.95 Q3.86 9 3.3 7 L2.41 5.94 L3.61 6.78 L4.62 3.03 L4.21 6.98 L6.2 6.23 L5.3 7.24 L3.88 7.64 Q3.5 9.35 4.17 9.95Z','#886441',ink,.065);
  s+=path('M.85 9.9 Q.69 7.6 1.86 6.87 L3.07 3.57 L4.72 2 Q7.1 3.7 7.22 9.9 H6.07 Q6.38 6.8 4.03 7.79 Q2.51 7.54 1.89 8.07 L1.7 9.9Z','#285641','#164432',.07);
  seed=82;
  for(let i=0;i<180;i++){
    const y=2.27+rand()*5.03,b=Math.min(2.4,(y-2)*.49+.08);
    s+=disk(4.65+(2*rand()-1)*b,y,Math.min(.34,y-1.95),pick(['#326045','#527943','#608245','#244e3b']));
  }
  s+=standing(5.2,10,red);
  s+=path('M8.37 8.29 H10.94 M8.37 8.06 V8.52 M10.94 8.06 V8.52','none',ink,.064);
  s+=text(9.68,7.88,'Walk',.65)+text(9.68,9.2,'2.45 m',.66);
  s+=path('M.95 2 H2 L4.45 2 M1.02 2 V10 M.7 10 H1.52','none',ink,.051)+
    text(1.46,4.52,'8 m',.65,'start')+text(6.11,1.09,'Holly',.82)+line([[6.1,1.41],[5.41,2.81]],ink,.05);
  s+=path('M12 9.93 Q12.45 9.51 12.38 7.08 Q12.2 5.4 12.8 3.2 L13.5 2 L13.12 5.42 Q13.61 9 13.95 9.93Z','#966739',ink,.09);
  s+=path('M20 6 Q17 4 15 5 Q11 6 8.68 3.48 Q7 1.15 10 -.34 H20Z','#456d3e','none');
  for(let i=0;i<100;i++){
    const x=8.6+rand()*10.85,y=.25+rand()*(x<11?3.2:4.2);
    s+=disk(x,y,.23+rand()*.45,pick(['#305d3e','#446a43','#345d3b','#658445']));
  }
  s+=text(16,6.83,'Fig root',.77)+line([[14.7,7.11],[13.17,8.05]],ink,.057);
  return s;
}
// Perspective sketch. A visitor's eye is 1.68 m above the west walk.
function wisteriaView(){
  seed=82;
  const use=(id,x,y,k=1,a=0)=>at(n(x),n(y),scale(n(k),'<use href="#'+id+'"/>'),n(a));
  const greens=['#254d3d','#436b40','#688936','#94a83d'];
  let s='<defs>';
  for(let i=0;i<4;i++){
    s+='<g id="vine'+i+'">'+path('M0 0 Q16 -5 43 6','none','#779649',1.3);
    for(let j=0;j<9;j++){
      const x=j*4.8;
      s+=at(x,6*(x/43)**2-1.6,path('M0 0 Q3 -9 19 0 Q8 7 0 0',greens[i],'none'),(j===8?18:j%2?54:-54)+rand()*13);
    }
    s+='</g><g id="bells'+i+'">'+line([[0,0],[0,48]],'#cad6a4',1.4);
    // Alternate pea flowers down the stem, tapering to a few unopened buds.
    for(let j=15;j>=0;j--){
      const side=j%2?1:-1,k=(1.03-j*.042)*(.84+.19*rand());
      s+=at(n(side*k*4),j*3,scale(n(k),
        path('M-6 2 Q-6 -5 0 -3 Q7 -5 6 2 Q4 10 0 10 Q-5 9 -6 2','#b9becf','none')+
        path('M-6 2 Q-8 -5 0 -4 Q8 -5 6 2 Q4 6 0 3 Q-4 6 -6 2',pick(['#fffdf4','#e7e9ef','#fffce1']),'none')+
        disk(0,3,1.3,'#ecc459')),n(-side*rand()*23));
    }
    s+='</g>';
  }
  s+='</defs>'+rect(0,0,640,440,'#314450');
  s+=path('M0 190L66 159L132 181L248 163L295 192L358 170L466 191L541 162L640 189V260H0Z','#bbaea7','none');
  for(const x of [65,245,413,577])s+=line([[x,245],[x+65,0]],cream,6);
  s+=rect(0,214,640,38,cream)+rect(0,235,640,205,'#a8b954');
  s+=path('M176 440 Q203 332 335 279 Q387 256 426 249 H475 Q367 283 465 440Z','#efcf8e','#fff2c6',5);
  // Holly on the outside of the bend, a fig root to the right.
  s+=path('M0 0H212 Q255 120 225 307 Q134 251 0 334Z','#174137','none');
  for(let i=0;i<115;i++){
    const x=rand()*234,y=rand()*269;
    s+=disk(x,y,10+rand()*22,pick(greens.slice(0,3)));
  }
  s+=path('M466 0H640V345L597 341Q543 317 551 240L474 299Q531 207 496 136Z','#856247','none');
  s+=path('M529 125 Q545 249 494 278 Q549 244 547 180 L593 308 Q550 160 574 43Z','#c09a69','none');
  for(let i=0;i<160;i++){
    const x=rand()*340+174,y=rand()*32+255;
    if(x>335 && x<481)continue;
    s+=disk(x,y-8,12,pick(greens))+disk(x,y-15-rand()*12,3,pick([gold,red,white,'#c7a6df']));
  }
  for(let i=0;i<90;i++){
    const x=rand()*640,y=320+rand()*118;
    s+=at(x,y,scale(.45+rand(),path('M-19 0Q-5 -7 32 0 Q11 5 -19 0','#8c753442','none')));
  }
  s+=at(357,300,scale(39,standing(0,0,red)));
  // Short side shoots. Keep the low sprays on the lawn side of the posts.
  function shoot(y,k,side,pair){
    let twig=path('M0 0 Q11 -24 33 -18','none','#62451f',3)+
      use('vine2',7,-10,.63,-62)+use('vine1',15,-15,.69,23)+
      use('vine3',24,-19,.5,-18)+use('bells1',32,-18,.86,-4);
    if(pair)twig+=use('bells3',14,-14,.63,7);
    return at(0,y,group(twig,'scale('+side*k+' '+k+')'));
  }
  // Five crosspieces along the 3.3 m run. Draw from the far end forward.
  const height=3, drop=.5, halfSpan=(posts[1][0]-posts[0][0])/2;
  for(let i=4;i>=0;i--){
    const px=108/(1+i*.24),top=235-(height-1.68)*px;
    const left=320-halfSpan*px,right=320+halfSpan*px;
    if(i===4||i===0)for(const x of [left,right]){
      let pole=rect(-8,0,16,324,'#92613b')+rect(-6,0,7,324,'#edbd70');
      const stem='M-14 324 C35 252 -35 216 4 154 S-35 62 10 17 Q25 4 89 -4';
      pole+=path(stem,'none','#523b2e',12)+path(stem,'none','#a07d4f',6);
      for(let j=0;j<11;j++)pole+=use('vine'+pick([0,1,2]),0,8+rand()*120,.57+rand()*.36,x===left?100+rand()*50:rand()*70);
      if(i===4) pole+=shoot(x===left?167:126,.93,-1,true);
      else if(x===left) pole+=shoot(80,.87,-1,false)+shoot(139,.86,1,true)+shoot(218,.78,-1,false);
      else pole+=shoot(95,.75,1,false)+shoot(173,1,-1,true);
      s+=at(x,top,group(pole,'scale('+(x===left?1:-1)+' 1) scale('+px/108+')'));
    }
    s+=rect(left-20,top-.14*px,right-left+40,.14*px,'#78502f');
    s+=rect(left-20,top-.13*px,right-left+40,.06*px,'#f3c681');
    for(let j=0;j<88;j++){
      const x=left+rand()*(right-left);
      s+=use('vine'+pick(i?[0,1,2]:[0,1,2,3]),x,top-px*rand()*.41,px/89,rand()*360);
    }
    for(let j=0;j<18;j++){
      const x=left+(right-left)*(j+rand()*.94)/18;
      if(rand()<.15)continue;
      s+=use('bells'+pick([0,1,2,3]),x,top-rand()*.17*px,drop*px/49*(.48+rand()*.52),rand()*16-8);
    }
  }
  return s;
}

const markers=stops.map(([a,x,y],i)=>{
  const [u,v]=polar(a,23.23);
  return '<g class="pin" data-i="'+i+'">'+
    line([[x,y],[u,v]],white,.35)+line([[x,y],[u,v]],ink,.135)+dot(x,y,.235,white,'stroke="'+ink+'" stroke-width=".08"')+
    at(u,v,dot(0,0,1.56,'currentColor','stroke-width=".12" stroke="'+white+'"')+
      text(0,.61,i+1,1.88,'middle','fill="white"')+disk(0,0,2.21,'transparent'))+'</g>';
}).join('');
map.innerHTML='<g id="drawing"></g><g id="labels">'+markers+'</g>'+
  text(22,-21.5,'N',1.45)+poly([[21.4,-23.2],[22,-24.95],[22.6,-23.2]],ink)+
  text(-19.5,23.6,'5 m',1.25)+path('M-22 24 V24.5 H-17 V24','none',ink,.22);
$('#cutaway').innerHTML=hollySection();
$('#arch').innerHTML=wisteriaView();
$('#key').innerHTML=stops.map((entry,i)=>'<button><b>'+(i+1)+'</b>'+entry[4]+'</button>').join('');
const crop=$('#inset');
crop.innerHTML=gardenArt;
$('#drawing').innerHTML=gardenArt;
let selected=location.hash==='#wisteria'?0:1;
function choose(i){
  selected=i;
  const [,x,y,size,name,note]=stops[i];
  crop.setAttribute('viewBox',[x-size/2,y-size/2,size,size].join(' '));
  $('#title').textContent=name;
  $('#where').textContent='Planting '+String(i+1).padStart(2,'0')+' / 10';
  $('#note').textContent=note;
  document.querySelectorAll('.pin').forEach((pin,j)=>pin.style.color=i===j?'#bd391d':sea);
  document.querySelectorAll('#key button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
function showPlan(overview){
  $('#labels').style.display=overview?'none':'';
  $('#now').setAttribute('aria-pressed',overview);
  $('#next').setAttribute('aria-pressed',!overview);
  if(overview){
    crop.setAttribute('viewBox','2.8 -21 17 17');
    $('#where').textContent='In the glasshouse';
    $('#title').textContent='The Japanese garden';
    $('#note').textContent='Look across the koi pool at a Japanese maple in autumn colour. Follow the bamboo round to either end of the raked sand.';
    document.querySelectorAll('#key button').forEach(b=>b.setAttribute('aria-pressed',false));
  }else{
    choose(selected);
  }
}
$('#now').onclick=()=>showPlan(true);
$('#next').onclick=()=>showPlan(false);
$('#zoom').onclick=()=>{
  $('#largerTitle').textContent=$('#title').textContent;
  $('dialog p').textContent=$('#note').textContent;
  $('#enlarged').innerHTML=crop.innerHTML;
  $('#enlarged').setAttribute('viewBox',crop.getAttribute('viewBox'));
  $('dialog').showModal();
};
document.querySelectorAll('.pin').forEach((p,i)=>p.onclick=()=>choose(i));
document.querySelectorAll('#key button').forEach((b,i)=>b.onclick=()=>{
  if($('#now').getAttribute('aria-pressed')==='true')showPlan(false);
  choose(i);
});
showPlan(false);
