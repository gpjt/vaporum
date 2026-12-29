// Paint the hemisphere once, offline. The page supplies the phase and the
// illuminated limb. See docs/DESIGN.md for the Natural Earth land polygons.
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';

const land=JSON.parse(readFileSync(process.argv[2],'utf8'));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
try{
  const page=await browser.newPage();
  const url=await page.evaluate(paint,land.features);
  const bytes=Buffer.from(url.split(',')[1],'base64');
  writeFileSync('static/pictures/earth.webp',bytes);
  console.log('Earth',bytes.length,'bytes');
}finally{
  await browser.close();
}

function paint(features){
  const {min,max,sin,cos,sqrt,hypot,floor,exp,PI}=Math, rad=PI/180;
  const mix=(a,b,t)=>a+(b-a)*t;
  function smooth(a,b,x){
    const t=max(0,min(1,(x-a)/(b-a)));
    return t*t*(3-2*t);
  }
  function paper(w,h){
    const el=document.createElement('canvas');
    el.width=w;el.height=h;
    return el.getContext('2d',{willReadFrequently:true});
  }
  // Rasterise the geographic polygons before projecting the globe, so
  // islands crossing the limb have the same silhouette as the mainland.
  const W=4096,H=W/2,map=paper(W,H);
  for(const {geometry:g} of features){
    for(const polygon of g.type==='Polygon'?[g.coordinates]:g.coordinates){
      map.beginPath();
      for(const ring of polygon){
        for(const [lon,lat] of ring)map.lineTo(W*(.5+lon/360),H*(.5-lat/180));
        map.closePath();
      }
      map.fill('evenodd');
    }
  }
  const coast=map.getImageData(0,0,W,H).data;
  const sea=paper(W,H);
  sea.filter='blur(12px)';sea.drawImage(map.canvas,0,0);
  const shallows=sea.getImageData(0,0,W,H).data;

  let seed=197907;
  const values=Float32Array.from({length:65536},()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296-.5;
  });
  function noise(x,y){
    const i=floor(x),j=floor(y);
    let u=x-i,v=y-j;
    u=u*u*(3-2*u);v=v*v*(3-2*v);
    const a=256*(j&255),b=256*((j+1)&255),l=i&255,r=(i+1)&255;
    return mix(mix(values[a+l],values[a+r],u),mix(values[b+l],values[b+r],u),v);
  }
  function wash(x,y){
    let n=0,w=1;
    for(let i=0;i<6;i++){
      n+=w*noise(x,y);
      const u=x*1.72+y*1.17;
      y=y*1.72-x*1.17;x=u;w*=.55;
    }
    return n;
  }
  // Pull the broken bands of high cloud around a few low pressure
  // centres. The eye of the storm stays relatively clear.
  const storms=[[-10,-37,12,1],[57,-31,9,1],[-45,42,12,-1],
                [24,-53,14,1],[-34,-19,6,1],[76,12,8,-1]];
  function weather(lon,lat){
    let x=lon,y=lat,front=0;
    for(const [u,v,r,sign] of storms){
      const k=cos(v*rad),dx=(lon-u)*k,dy=lat-v,d=hypot(dx,dy)/r;
      if(d>2.6)continue;
      const a=sign*3.5*exp(-d*d*1.25);
      x+=(dx*(cos(a)-1)-dy*sin(a))/k;
      y+=dy*(cos(a)-1)+dx*sin(a);
      front+=.32*exp(-((d-.58)**2)*4)-.34*exp(-d*d*15);
    }
    const p=x*.121,q=y*.225;
    const a=p+.7*wash(.53*p+71,.64*q), b=q+1.05*wash(p*.66,q*.81+18)+.2*sin(x*.19);
    const cloud=.82*wash(a,b)+.38*wash(a*1.9,b*4.6)+front+.29*wash(lon*1.4,lat*2.6);
    const belt=.14*cos(y*.13)+.18*smooth(30,60,Math.abs(y));
    const moisture=cloud+belt-.10;
    return .29*smooth(-.32,.42,moisture)+.71*smooth(.02,.48,moisture);
  }
  const n=1024,globe=paper(n,n),image=globe.createImageData(n,n);
  const centre=-32,tilt=12*rad,roll=13*rad;
  const ocean=[24,66,133],shelf=[62,175,186],forest=[64,108,89],
        dunes=[226,177,106],ice=[226,240,237],white=[255,251,237];
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const u=(2*i+1-n)/n,v=(n-2*j-1)/n;
    const x=u*cos(roll)-v*sin(roll), y=u*sin(roll)+v*cos(roll);
    if(x*x+y*y>1.015)continue;
    const z=sqrt(max(0,1-x*x-y*y));
    const lat=Math.asin(max(-1,min(1,y*cos(tilt)+z*sin(tilt))))/rad;
    const lon=centre+Math.atan2(x,z*cos(tilt)-y*sin(tilt))/rad;
    const idx=4*((floor(W*(.5+lon/360))&4095)+W*min(H-1,floor(H*(.5-lat/180))));
    const dry=coast[idx+3]/255,coastal=shallows[idx+3]/255;
    const terrain=wash(lon*.24,lat*.39);
    const sand=lat+5*terrain+2*sin(.16*lon);
    const desert=max(smooth(8,21,sand)*smooth(37,28,sand),.72*smooth(-10,-23,sand)*smooth(-37,-28,sand));
    const snow=smooth(62,73,Math.abs(lat)+4*terrain);
    const seaTint=.13+.33*wash(lon*.05,lat*.08)+.81*coastal;
    const cloud=weather(lon,lat);
    const pigment=5*wash(i*.082,j*.14)+7*noise(i,j);
    for(let ch=0;ch<3;ch++){
      const land=mix(forest[ch],dunes[ch],desert)+terrain*47;
      const water=mix(ocean[ch],shelf[ch],seaTint);
      const base=mix(mix(water,land,dry),ice[ch],snow);
      image.data[4*(j*n+i)+ch]=mix(base,white[ch],cloud)+pigment;
    }
    image.data[4*(j*n+i)+3]=255;
  }
  globe.putImageData(image,0,0);
  return globe.canvas.toDataURL('image/webp',.83);
}
