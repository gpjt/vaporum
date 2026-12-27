// Plan coordinates are metres (x, z) with north at the top. The crater
// centre is the origin. All levels are relative to the dust, y = 0.
const $=s=>document.querySelector(s), map=$('#map');
const ink='#302c39', cream='#fff1cc', white='#fffbe6', sand='#c89258',
      red='#d74823', gold='#ffc23c', sea='#16767a', dark='#163f51';
const n=x=>+x.toFixed(2), pts=a=>a.map(([x,z])=>n(x)+','+n(z)).join(' ');
const group=(s,transform='',attr='')=>'<g transform="'+transform+'" '+attr+'>'+s+'</g>';
const at=(x,z,s,a=0)=>group(s,'translate('+x+' '+z+') rotate('+a+')');
const rect=(x,z,w,h,fill,r=0,style='')=>`<rect x="${x}" y="${z}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${style}/>`;
const dot=(x,z,r,fill,style='')=>`<circle cx="${n(x)}" cy="${n(z)}" r="${n(r)}" fill="${fill}" ${style}/>`;
const path=(d,fill='none',stroke=ink,w=.18,style='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${style}/>`;
const line=(a,c=ink,w=.18,style='')=>path('M'+pts(a),'none',c,w,style);
const poly=(a,c,stroke='none',w=.15)=>path('M'+pts(a)+'Z',c,stroke,w);
const text=(x,z,s,size=2.7,a='middle',extra='')=>`<text x="${x}" y="${z}" text-anchor="${a}" font-size="${size}" font-weight="bold" ${extra}>${s}</text>`;
const seq=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const rad=d=>d*Math.PI/180;
function polar(d,r){return [Math.cos(rad(d))*r,Math.sin(rad(d))*r];}
let seed=1979;
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
const pick=list=>list[Math.floor(rand()*list.length)];

// Broken rim. Reuse the same sectors for the lip, rock facets and contours.
function basin(){
  const m=136;
  const ring=(r,k)=>Array.from({length:m},(_,i)=>{
    const a=360*i/m;
    return polar(a,r+.88*Math.sin(rad(a*7))+.86*Math.cos(rad(a*4))+k*(rand()-.5));
  });
  const outer=ring(54,4), crest=ring(49.8,2.4), ledge=ring(46,3.8), base=ring(41.8,3);
  let s=rect(-57,-57,114,114,'#f1e4c4')+poly(outer,'#d7c4a4')+poly(crest,'#bbaa95')+poly(base,'#e1d3b8');
  function crag(a,b,x,z,r){
    const c=['#fff2cd','#e5cdaa','#c5af91','#a39688','#827982','#675f70'];
    const rank=Math.min(5,Math.max(0,Math.floor(r)));
    return poly([a,b,x],c[rank],'#6c5960',.075)+poly([x,b,z],c[Math.max(0,rank-1)],'#6c5960',.06);
  }
  for(let i=0;i<m;i++){
    const j=(i+1)%m,l=Math.cos(i*2*Math.PI/m);
    s+=crag(outer[i],outer[j],crest[i],crest[j],2.2+1.4*l+rand()*1.5);
    s+=crag(crest[i],crest[j],ledge[i],ledge[j],2.2-1.6*l+rand()*2);
    s+=crag(ledge[i],ledge[j],base[i],base[j],2.-1.4*l+rand()*2);
  }
  for(const [a,w] of [[base,.16],[crest,.35],[outer,.13]])s+=poly(a,'none','#65525a',w);
  for(let i=0;i<46;i++){
    const [x,z]=polar(rand()*360,33+rand()*20);
    const r=.34+1.48*rand();
    s+=dot(x,z,r,'#c7b498','stroke="#f6edce" stroke-width=".28"')+dot(x+.17*r,z,.67*r,'#e2d2b1','stroke="none"');
  }
  s+=group(seq(1160,()=>{
    const [x,z]=polar(rand()*360,Math.sqrt(rand())*55),r=.04+rand()**5*(x*x+z*z>1350?.52:.25);
    return dot(x,z,r,pick(['#fff9df','#8e7c70','#b59874']));
  }),'','stroke="none" opacity=".8"');
  return s;
}

// The track lies in a cutting. A train points north past the platform.
function railway(extension=0){
  const end=39+extension;
  let s=rect(-27.8,-end,5.6,end*2,'#736d72')+rect(-27,-end,4,end*2,'#ad9c84');
  s+=seq(94+Math.floor(2*extension/.82),i=>rect(-26.65,i*.82-38.2-extension,3.3,.23,'#685651',0,'stroke="none"'));
  for(const x of [-25.9,-24.1])s+=rect(x,-end,.22,end*2,white);
  for(const side of [-1,1]){
    s+=at(-25,side*(36.5+extension),rect(-3.9,-3.3,7.8,5.7,'#907966',1)+rect(-3.2,-2.5,6.4,4.7,ink,.5)
      +rect(-4,1.3,8,1,cream,.17)+rect(-4,1.54,8,.35,red),side===-1?0:180);
  }
  s+=rect(-23.3,-2,5.3,16,'url(#tube)',.8)+rect(-22.8,-1.7,.45,15.4,gold);
  s+=seq(5,i=>rect(-21.8,-1.3+i*3,3.35,2.5,'url(#glass)',.35));
  s+=rect(-25.65,-12,1.3,7,ink)+seq(2,i=>at(-25,-11.5+7*i,
    rect(-1.6,-3.4,3.2,6.8,cream,1)+rect(-1.46,-2.7,.52,5.4,red,.2)+rect(.94,-2.7,.52,5.4,red,.2)
    +rect(-.75,-1.75,1.5,3.4,'#c2af93',.25)+rect(-1,-3,2,.95,dark,.4)));
  return s;
}

function tube(x,z,length,w,angle=0){
  const half=w/2, ribs=Math.max(2,Math.round(length/2.5));
  return at(x,z,rect(-half,0,w,length,'url(#tube)',.26)+rect(-half+.5,0,w-1,length,'url(#glass)',.25)
    +rect(-half+.98,0,.4,length,'#abdacc',0,'stroke="none"')
    +seq(ribs+1,i=>rect(-half-.1,i*length/ribs-.18,w+.2,.36,(i===0||i===ribs)?red:cream,.08)),angle);
}
function tower(){
  let s=dot(0,0,7.5,'url(#roof)')+dot(0,0,7,red)+dot(0,0,6.5,cream)+dot(0,0,5.9,'url(#glass)');
  s+=seq(16,i=>at(0,0,line([[0,1.8],[0,6.5]],cream,.24),i*22.5));
  s+=dot(0,0,3.9,'url(#roof)')+dot(0,0,3.1,cream);
  s+=seq(14,i=>at(0,0,line([[0,.95],[0,2.9]],'#805249',.17),i*23));
  s+=dot(0,0,1.35,red)+dot(0,0,.83,white);
  return at(-8,-24,s);
}
function garden(){
  let s=dot(0,0,10,cream)+dot(0,0,9.5,'#54926b')+dot(0,0,7.4,'#e7d59b');
  s+=seq(7,i=>rect(-4.7+i*1.35,-4.8,1,9.6,'#286344',.4)+seq(9,j=>
    dot(-4.2+i*1.35,-4+j,.4,pick(['#aabf46','#45884a','#7f9832']),'stroke="none"')));
  s+=seq(54,i=>{
    const [x,z]=polar(i*360/54,8.25+rand()*.65);
    return dot(x,z,.49+rand()*.57,pick(['#376038','#aac154','#708b2e','#325746']))+
      dot(x-.3,z-.24,.34,'#c3d660','stroke="none"');
  });
  s+=dot(0,0,9.5,'url(#dome)')+seq(12,i=>at(0,0,line([[0,1],[0,9.6]],white,.17),i*30));
  s+=dot(0,0,1.4,cream)+dot(0,0,.87,'#b9dbe3')+rect(6,-1,.85,2.2,red,.15);
  return at(13,-10,s);
}
function water(){
  return rect(4,2,14,8,'url(#tube)',1.3)+rect(4.5,2.5,13,2.1,dark,.5)
    +seq(3,i=>dot(6.88+4.1*i,7,1.96,white)+dot(6.88+4.1*i,7,1.58,sea)+dot(6.5+4.1*i,6.68,.78,'#89c7bc'))
    +path('M6.9 6.8V3.5H15V6.8M11 3.5V6.8M13 3.5V-1','none',gold,.42);
}
function hall(){
  let s=rect(-21,13,30,14,'url(#tube)',4)+rect(-20.45,13.55,28.9,12.9,red,3.6)
    +rect(-19.96,14,27.92,12,cream,3.28)+rect(-19.1,14.7,26.2,10.6,'#e8c992',2.92)
    +rect(6.7,16,1.26,8,'url(#glass)',.6);
  s+=rect(2.4,20.5,2.1,4.5,dark,.7)+rect(3.43,21, .71,3.4,white,.25);
  s+=seq(4,i=>rect(-15+i*4.1,22.64,3.54,2.42,[sea,gold,red,dark][i],.44));
  s+=rect(-15,15.26,8,1.86,dark,.3)+seq(7,i=>rect(-14.62+i,15.6,.6,1.15,gold,.12));
  s+=path('M2 18.8Q5 16 6.2 20.9L5.35 21Q4.6 18 2.3 19.6Z',white)
    +rect(5.2,23.2,1.2,.7,red,.12);
  return s;
}
function lock(){
  return tube(-15,-12,13,4)+tube(-15,1,6,4,-90)+rect(-18,-17,6,6,'url(#tube)',1)
    +rect(-17.54,-16.55,5.08,5.08,red,.7)+rect(-16.96,-16,3.92,4,cream,.45)
    +rect(-13,-15.65,1.25,3.3,dark,.25)+seq(3,i=>rect(-16.4,-15.05+i*.88,2.2,.42,ink));
}
