// The concourse window. Coordinates are in metres, measured from the
// glass, with positive x to the right as seen from the hall.
function kitPrints(){
  // Keep the whole display in one draw. Each face picks out a piece of
  // the same printed sheet, even the two halves of the instructions.
  const positions=[],indices=[],uv=[];
  const height=2064;
  function label(x,y,z,w,h,top,rows,rx=0,left=0,right=1){
    const m=frameMatrix.clone().multiply(pose(x,y,z,rx,0,0));
    const i=positions.length/3;
    for(const dy of [-1,1])for(const dx of [-1,1]){
      const p=V(dx*w/2,dy*h/2,0).applyMatrix4(m);
      positions.push(p.x,p.y,p.z);
      uv.push(dx<0?left+.003:right-.003,1-(top+(dy<0?rows-2:2))/height);
    }
    indices.push(i,i+1,i+2,i+1,i+3,i+2);
  }
  function finish(){
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    const stock=sheet(384,height/2,c=>{
      c.fillStyle='#ffedcc';c.fillRect(0,0,384,height/2);
      ['Lunar Ferry','Helium-3 Harvester','Gas Tanker'].forEach((name,i)=>{
        c.fillStyle=['#a63929','#d28a22','#175962'][i];c.fillRect(0,216*i,384,216);
        c.fillStyle='#ffedcc';c.font='bold italic 33px sans-serif';c.fillText(name,15,216*i+106,350);
        c.fillStyle='#212238';c.fillText(name,15,686+56*i,350);
      });
    });
    const m=new THREE.MeshBasicMaterial({map:stock});
    const print=new THREE.Mesh(geo,m);
    print.name='Apogee kits';scene.add(print);
    picture('kits.webp').then(map=>{
      map.anisotropy=4;m.map=map;stock.dispose();
    },()=>{});
  }
  return {label,finish};
}

function shopSign(){
  // A jet climbing out of three coloured trails. Carry the mark around
  // the corner on a small projecting sign visible from the portal.
  function jet(c){
    const colours=['#ee4725','#f99328','#ffd457'];
    for(let i=0;i<3;i++){
      c.strokeStyle=colours[i];c.lineWidth=24;c.beginPath();
      c.moveTo(-2,122+27*i);c.lineTo(59,122+27*i);
      c.quadraticCurveTo(84+11*i,122+27*i,101+20*i,102+20*i);
      c.lineTo(158+20*i,45+20*i);c.stroke();
    }
    c.fillStyle='#fff3c9';
    c.fill(new Path2D('M238 10 L209 69 L227 143 L213 156 L178 98 L137 128 L117 148 L96 148 L106 120 L75 126 L80 109 L112 96 L151 68 L84 37 L103 24 L180 46 Z'));
  }
  const header=sheet(1280,236,c=>{
    c.fillStyle='#143e49';c.fillRect(0,0,1280,236);
    c.save();c.translate(0,20);jet(c);c.restore();
    c.font='italic 900 184px sans-serif';c.fillStyle='#fff3c9';
    c.fillText('Model shop',274,170,978);
  });
  panel(ink,0,2.955,-.03,3.99,.84,.22,.11);
  panel(sand,0,2.955,.084,3.94,.79,.05,.083,1);
  card(header,0,2.955,.115,3.83,.705);
  const blade=sheet(256,224,c=>{
    c.fillStyle='#163a45';c.fillRect(0,0,256,224);c.translate(0,15);jet(c);
  });
  local(-1.85,2.955,.53,PI/2,()=>{
    panel(ink,0,0,0,.883,.78,.128,.09);
    panel(gold,0,0,0,.853,.74,.145,.081);
    for(const s of [-1,1])card(blade,0,0,s*.076,.79,.69,s>0?0:PI);
  });
}

function modelShop(){
  const walnut=0x8c4b2e,oak=0xcf8952;
  const print=kitPrints();
  // Recessed cabinet. The same 4 m frontage and walking boundary as
  // the other shops leave just over two metres for the display.
  box(ivory,0,1.58,-1.96,3.99,3.16,1.34);
  box(ink,0,1.59,-1.26,3.87,2.96,.14);
  for(const s of [-1,1]){
    box(ivory,s*1.93,1.6,-.71,.14,3.2,1.38);
    box(walnut,s*1.84,1.6,-.61,.045,2.36,1.17);
    box(oak,s*.771,1.62,-.651,.055,1.83,1.11);
  }
  box(teal,0,.44,-.63,3.79,.766,1.19);
  box(navy,0,.09,-.65,3.89,.18,1.13);
  for(const [y,col] of [[.28,gold],[.217,red]])box(col,0,y,-.021,3.79,.052,.04);
  box(oak,0,.834,-.61,3.73,.076,1.18);
  box(ivory,0,2.823,-.69,3.86,.79,1.28);
  frameOpening(0,1.657,-.047,3.91,1.844,.093,.198,.115,teal);
  frameOpening(0,1.657,-.041,3.76,1.695,.022,.13,.115,sand,1);
  box(0xffedb5,0,2.411,-.65,3.61,.033,.78,2);
  card(sheen,0,1.655,-.033,3.565,1.55,0,0,true);
  shopSign();

  // Box lids face out on the middle shelf. On the levels above and
  // below, show the printed ends of the stacked kits.
  function kit(i,x,y,z,w,upright){
    const h=w*(upright?.5625:.146),d=w*(upright?.146:.5625);
    box(ivory,x,y+h/2,z-d/2,w,h,d);
    box([red,gold,teal][i],x,y+h/2,z-.027,w+.003,h+.002,.058);
    print.label(x,y+h/2,z+.004,w-.01,h-.007,upright?432*i:1296+112*i,upright?432:112);
    return h;
  }
  const bottom=.872;
  for(const s of [-1,1]){
    const x=1.302*s,i=s<0?1:2;
    for(const [level,n] of [[bottom,2],[2.12,2]]){
      let y=level;
      for(let j=0;j<n;j++)
        y+=kit((i+j+(level>2?1:0))%3,x+.017*j,y,-.22-j*.021,.903,false)+.004;
    }
    for(const y of [1.166,1.556,2.098]){
      const front=y===1.556?-.58:-.169;
      box(walnut,x,y,(front-1.14)/2,1.02,.04,1.14+front);
      box(oak,x,y,front,1.025,.045,.02);
    }
    kit(i,x,1.577,-.65,.879,true);
    const scale=i===1?1/48:1/24;
    const vehicle=scene.getObjectByName(i===1?'Harvester 1':'Gas tanker');
    const m=pose(x,1.187,-.498,0,s*1.13,0).scale(V(scale,scale,scale));
    stamp(vehicle.geometry,ivory,m.clone());
    const wheels=vehicle.children.find(o=>o.isInstancedMesh);
    const wheel=new THREE.Matrix4();
    for(let j=0;j<wheels.count;j++){
      wheels.getMatrixAt(j,wheel);
      stamp(wheels.geometry,ink,m.clone().multiply(wheel));
    }
    shadow(x,-.498,i===1?1.01:.74,.38,1.188);
  }
  // The centre panel is a blow-up of the box lid above the bench.
  box(walnut,0,1.959,-1.098,1.467,.841,.14);
  print.label(0,1.959,-1.02,1.414,.795,0,432);
  for(let i=0;i<2;i++)kit(0,-.309,1.091+i*.091,-.905,.60,false);
  box(walnut,0,.961,-.601,1.506,.178,1.155);
  box(oak,0,1.069,-.601,1.516,.038,1.166);
  modelBench(print);
  print.finish();
}

function modelBench(print){
  const grid=sheet(768,512,(c,w,h)=>{
    c.fillStyle='#245557';c.fillRect(0,0,w,h);
    for(let i=0;i<32;i++){
      c.fillStyle=i%4?'#93cdc370':'#c3efcaa5';
      c.fillRect(i*24,0,1,h);c.fillRect(0,i*24,w,1);
    }
  });
  card(grid,-.09,1.091,-.501,1.1,.736,0,-PI/2);
  // Build the actual ferry to 1:24, leaving the flight deck exposed.
  shadow(-.091,-.51,.886,.69,1.093);
  local(-.09,1.095,-.51,.31,()=>{
    frameMatrix.scale(V(1/24,1/24,1/24));
    ferry(true);
    drum(navy,0,12.23,0,3.36,.1);
    // Door and inspection ports around the cabin. The roof and
    // window section have yet to be glued on.
    for(let i=0;i<12;i++)local(0,0,0,i*PI/6,()=>{
      if(i===11){
        box(alloy,0,10.8,3.48,1.28,2.23,.1);
        box(bone,0,10.8,3.55,1.1,2.06,.08);
        box(rubber,0,10.9,3.61,.62,.18,.07);
      }else{
        box(navy,0,11.23,3.43,.93,.58,.1);
        box(teal,0,11.28,3.5,.75,.32,.06);
      }
    });
    for(const s of [-1,1]){
      box(0xeb642a,s*1.18,12.57,0,1.15,.62,1.31);
      box(red,s*1.18,13.19,-.56,1.17,1.45,.38);
    }
    box(ink,0,12.65,1.42,3.62,.76,.62);
    for(let j=0;j<7;j++)box(j%3?teal:gold,j*.47-1.4,13.05,1.42,.34,.06,.36);
  });
  // Unpainted roof, moulding runners and a pair of aerials.
  const grey=0xbeb9ad;
  local(-.522,1.098,-.642,-.31,()=>{
    drum(grey,0,.024,0,.135,.044,.081,0,0,0,16);
    drum(grey,0,.057,0,.055,.025);
  });
  local(-.503,1.1,-.299,-.12,()=>{
    box(ink,0,0,0,.337,.019,.064);
    for(const x of [-.149,.149])box(gold,x,.013,0,.025,.02,.033);
  });
  local(-.503,1.284,-.357,-.12,()=>{
    for(const s of [-1,1]){
      box(grey,s*.16,0,0,.01,.367,.008);
      box(grey,0,s*.18,0,.33,.01,.008);
    }
    box(grey,0,0,0,.009,.35,.009);
    for(const s of [-1,1])for(const v of [-1,1]){
      const x=s*.08,y=v*.084;
      box(grey,x,y,0,.155,.006,.007);
      if(v===1){
        drum(grey,x,y,0,.019,.138,.006,0,0,0,7);
        box(grey,x,y-.048,0,.092,.012,.013);
      }else{
        drum(grey,x,y,0,.051,.035,.038,0,PI/2,0,10);
        drum(ink,x,y,.019,.017,.007,.017,0,PI/2,0,10);
      }
    }
  },-.32);
  // Open instruction sheet with a raised centre fold.
  local(.505,1.107,-.283,-.18,()=>{
    for(const s of [-1,1])local(.104*s,0,0,0,()=>{
      print.label(0,0,0,.211,.238,1632,432,-PI/2,s<0?0:.5,s<0?.5:1);
    },0,-s*.152);
  });
  for(const [i,col] of [teal,gold,red,navy,ivory].entries()){
    local(i<2?-.679:-.52+(i-2)*.103,1.093,i<2?-.557-(i*.125):-.106,0,()=>{
      drum(alloy,0,.043,0,.041,.086,.041,1,0,0,12);
      drum(bone,0,.044,0,.042,.058,.042,0,0,0,12);
      drum(col,0,.048,0,.043,.023,.043,0,0,0,12);
      drum(chrome,0,.089,0,.044,.009,.044,1,0,0,12);
      drum(col,0,.095,0,.037,.005,.037,0,0,0,12);
    });
  }
  // A brush laid down with a little of the tank stripe still on it.
  local(.019,1.102,-.112,.1,()=>{
    rod(gold,[-.175,0,0],[.067,0,0],.006,0,.011,7);
    rod(alloy,[.067,0,0],[.123,0,0],.012,1,.009,7);
    rod(red,[.123,0,0],[.176,0,0],.01,0,.001,7);
  });
  local(.546,1.09,-.74,0,()=>{
    drum(0xe4c390,0,.094,0,.076,.188,.089,0,0,0,14);
    drum(ink,0,.19,0,.081,.006);
    for(let i=-1;i<3;i++){
      local(0,.178,0,0,()=>{
        rod(i%2?red:teal,[0,0,0],[0,.262,0],.011,0,.007,7);
        drum(alloy,0,.285,0,.009,.05,.01,1,0,0,7);
        drum(ink,0,.339,0,.011,.06,.001,0,0,0,7);
      },i*.09,i*.215-.14);
    }
  });
}
