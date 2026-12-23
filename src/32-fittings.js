function pedestal(h,r){
  drum(rubber,0,.03,0,r,.06,r*.97);
  drum(bone,0,.105,0,r,.11,r*.36);
  drum(bone,0,h/2+.065,0,r*.36,h-.14,.065);
  drum(sand,0,h-.05,0,.12,.1,.19,1);
}
function seat(x,z,a,c){
  roundSolid(x,z,.49);
  local(x,0,z,a,()=>{
    shadow(0,0,1.66,1.56);
    pedestal(.36,.34);
    oval(ivory,0,.42,0,.575,.20,.51);
    oval(c,0,.53,.018,.533,.132,.49);
    // Sweep each chair back in a single skin. Narrow ribs pick up the
    // window light on the upholstered side. The outer shell is smooth.
    for(const inside of [false,true]){
      const pos=[],idx=[],segments=inside?64:24;
      for(let i=0;i<=segments;i++){
        const t=(i/segments-.5)*3.66;
        const scale=Math.min(1,Math.sqrt(Math.min(i,segments-i)/segments*12));
        const ht=.203+Math.cos(t)*.18;
        for(let j=0;j<12;j++){
          const a=j*PI/6;
          const radius=(inside?.365:.475)+Math.cos(a)*scale*(inside?.093+.009*Math.cos(i*PI/2):.102);
          pos.push(radius*Math.sin(t),.51+ht+scale*(ht+(inside?.032:.076))*Math.sin(a),-radius*Math.cos(t)*.94);
          if(i){
            const k=i*12+j, l=i*12+(j+1)%12;
            idx.push(k-12,l-12,k,k,l-12,l);
          }
        }
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      geo.setIndex(idx);geo.computeVertexNormals();
      stamp(geo,inside?c:ivory,new THREE.Matrix4());
    }
    for(const s of [-1,1]) oval(sand,s*.56,.56,-.11,.023,.072,.076,1);
  });
}
function plant(x,z,h,s){
  local(x,h,z,0,()=>{
    const r=s*.32;
    drum(sand,0,.04,0,r*.72,.08,r*.78,1);
    drum(ivory,0,s*.23,0,r*.72,s*.41,r);
    drum(teal,0,s*.4,0,r*1.025,.06*s);
    drum(0x653422,0,s*.44,0,r*.937,.02);
    for(let i=0;i<28;i++){
      const a=i*2.4, l=(.29+rand()*.63)*s;
      const e=(1.68-i*.033)*s*(.7+rand()*.42);
      const c=[0x527332,0x23604a,0x7d942e,0x97a632,0x235743][i%5];
      local(0,s*.43,0,a,()=>{
        rod(0x587325,[0,0,0],[0,e*.72,l*.51],s*.016,0,s*.009,5);
        // Long, folded blades
        const v=[],idx=[];
        for(let j=0;j<=7;j++){
          const u=j/7,y=e*(.39+u*(1.53-u)),b=s*.145*Math.sin(PI*u);
          for(const k of [-1,0,1]) v.push(b*k,y+(k===0?b*.35:0),l*(.2+u));
          if(j) for(const n of [j*3-3,j*3-2]) idx.push(n,n+3,n+1,n+1,n+3,n+4);
        }
        const leaf=new THREE.BufferGeometry();
        leaf.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
        leaf.setIndex(idx);leaf.computeVertexNormals();stamp(leaf,c,new THREE.Matrix4());
        leaf.setIndex(idx.reverse());leaf.computeVertexNormals();stamp(leaf,c,new THREE.Matrix4());
      });
    }
  });
}
function table(x,z){
  roundSolid(x,z,.53);
  local(x,0,z,0,()=>{
    shadow(0,0,1.74,1.74);
    pedestal(.735,.35);
    drum(sand,0,.737,0,.55,.047,.55,1);
    drum(bone,0,.769,0,.548,.02);
    for(const s of [-1,1]){
      const x=s*.275;
      drum(bone,x,.79,.07,.124,.025);
      drum(red,x,.866,.07,.058,.135,.078);
      hoop(bone,x+.077,.87,.07,.033,.011);
      drum(ink,x,.935,.07,.067,.006);
    }
    box(teal,.04,.79,.263,.245,.023,.185,0,0,.26);
    for(let i=0;i<4;i++) box(ivory,.05,.805,.23+i*.017,.144,.005,.009,0,0,.26);
    plant(-.05,-.2,.78,.28);
  });
}
function consoleBank(){
  const controls=sheet(1024,352,(c,w,h)=>{
    c.fillStyle='#efe4c1';c.fillRect(0,0,w,h);
    for(let i=0;i<5;i++){
      const x=8+i*204;
      c.fillStyle='#3c2c32';c.beginPath();c.roundRect(x,10,193,330,16);c.fill();
      for(let j=0;j<10;j++)for(let k=0;k<5;k++){
        c.fillStyle=['#bd392d','#ffbf44','#9bcca7','#ffffd2','#69423d'][Math.floor(rand()*5)];
        c.fillRect(x+14+k*34,34+30*j,27,19);
      }
    }
  });
  const displays=sheet(768,320,(c,w,h)=>{
    c.fillStyle='#162e36';c.fillRect(0,0,w,h);
    c.font='bold 34px monospace';c.fillStyle='#ffcb53';c.fillText('VAPORUM  /  LUNAR TRANSIT',34,48);
    c.font='30px monospace';
    ['16.05   SOUTH ARRAY       3','16.12   HELIUM WORKS      2','16.25   SPACEPORT         1','16.48   GARDEN CITY       4'].forEach((t,i)=>{
      c.fillStyle=i?'#b9ecbc':'#fff7cd';c.fillText(t,36,105+i*59);
    });
    c.fillStyle='#0002';for(let j=0;j<h;j+=4)c.fillRect(0,j,w,2);
  });
  for(const s of [-1,1]){
    solid(s*5,9.21,3.8,1.58);
    local(s*5,0,9.38,PI,()=>{
      panel(ivory,0,.56,0,3.7,1.1,1.11,.19);
      panel(sand,0,.87,.28,3.78,.28,1.14,.095,1);
      panel(navy,0,1.43,.04,3.3,1.03,.86,.12);
      panel(bone,0,1.47,.47,1.93,.96,.16,.12);
      card(displays,0,1.48,.555,1.78,.74);
      card(controls,0,1.025,.47,1.77,.6,0,-PI/2);
      for(const q of [-1,1]){
        for(let j=0;j<4;j++){
          drum(j?alloy:red,q*1.27,1.72-j*.182,.52,.064,.148,.065,1,PI/2);
          box(gold,q*1.49,1.72-j*.182,.49,.136,.045,.02,2);
        }
      }
      card(sign('LUNAR TRANSIT','VAPORUM   •   01'),0,2.77,.63,3.38,.775);
    });
  }
  local(0,0,9.98,PI,()=>{
    panel(sand,0,1.6,.12,4.52,3.2,.26,.4,1);
    panel(teal,0,1.52,.25,4.32,3.06,.08,.33);
    for(const s of [-1,1]){
      panel(ink,s*1.05,1.88,.31,1.54,1.05,.05,.22);
      panel(0x476879,s*1.05,1.88,.35,1.42,.94,.04,.185);
      box(ivory,s*.08,1.46,.285,.032,2.9,.05);
      box(gold,s*1.08,1.1,.315,2.1,.09,.03);
    }
    card(sign('VAPORUM BASE','MARE VAPORUM  /  2000'),0,3.49,.18,3,.69);
  });
  solid(0,9.86,4.5,.44);
}
function furnishings(){
  for(const s of [-1,1]){
    seat(s*4.28,1.34,-s*1.01,0xe7411c);
    if(s<0) seat(-2.87,3.65,2.68,0xfa6b1a);
    else seat(2.42,3.17,1.67,0xf75a21);
    table(s*3.54,2.46);
    flush(false);
    seat(s*7.86,5.63,-s*2.13,teal);
    seat(s*6.58,4.23,s*.28,teal);
    table(s*6.78,5.42);
    flush(false);
    for(const [x,z,r] of [[5.67,-.81,1.26],[8.95,2.77,1.48],[2.99,7.99,.99]]){
      roundSolid(x*s,z,.34*r);
      plant(s*x,z,0,r);shadow(s*x,z,1.6*r,1.6*r);
    }
    flush(false);
  }
  consoleBank();flush(false);
}
