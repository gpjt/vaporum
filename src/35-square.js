// Only make the interior (in particular the large tile painting) when
// somebody first visits. The same geometry serves Places and the survey.
let ridgeShell, squareRoom;
function ensureSquare(){
  if(squareRoom)return;
  squareRoom=new THREE.Group();
  squareRoom.name='Station Square';
  squareRoom.visible=false;
  const first=scene.children.length;
  const previous=interior, batch=data;
  data=batchData();
  interior=true;
  stationSquare(railClockFace);
  interior=previous;
  data=batch;
  squareRoom.add(...scene.children.slice(first));
  scene.add(squareRoom);
}
function squareView(){
  const inside=camera.position.z>300;
  if(inside)ensureSquare();
  if(!squareRoom || squareRoom.visible===inside)return;
  ridgeShell.visible=!inside;
  squareRoom.visible=inside;
  // Mare Central's towers are 630 m away, the far side nearly 900 m.
  camera.far=inside?950:craterRange;
  printMaterial.uniforms.clip.value.y=camera.far;
  camera.updateProjectionMatrix();
}

// South Ridge. The visitor is in the actual station footprint, on the deck
// six metres above the plain. Drawing and collision coordinates below are
// relative to the centre of that deck, with north at the top of the plan.
function stationSquare(face){
  const cx=-25,cz=342,y=14.5,oldSeed=seed;
  const brass=0xd89037,ochre=0xe6a348,cream=0xffe6bc,wall=0xf5c990,
        spruce=0x106169,wine=0x872d28,orange=0xfa6621,lit=0xfff3bd;
  seed=739;
  function circle(x,z,r){roundSolid(cx+x,cz+z,r,y+3,y)}
  function stop(x,z,w,d){barrier(cx+x,cz+z,w,d,y)}
  function fence(x,z,width,a,r){
    const n=Math.ceil(width/.36);
    for(let i=0;i<=n;i++){
      const u=(i/n-.5)*width;
      circle(x+Math.cos(a)*u,z-Math.sin(a)*u,r);
    }
  }
  function ring(c,h,r,t,f=0){hoop(c,0,h,0,r,t,PI/2,0,f,72)}
  // The roof is seen from below. Each pair is a radius and height.
  function lining(c,points,f=0){
    const geo=new THREE.LatheGeometry(points.map(([r,h])=>new THREE.Vector2(r,h)),48);
    stamp(geo,c,new THREE.Matrix4(),f);
  }
  function paving(){
    floors.push({x0:cx-23.7,x1:cx+23.7,z0:cz-23.7,z1:cz+23.7,y,
      in:(x,z)=>(x-cx)**2+(z-cz)**2<=23.7**2});
    const tiles=sheet(2048,2048,c=>{
      c.translate(1024,1024);c.scale(42,42);
      c.fillStyle='#c39870';c.fillRect(-25,-25,50,50);
      for(let i=-25;i<25;i++)for(let j=-25;j<25;j++){
        c.fillStyle=['#eecfa5','#f6d8af','#efd2a8','#f4d5a5'][Math.floor(rand()*4)];
        c.fillRect(i,j,.98,.98);
      }
      function band(col,r,w){
        c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle=col;c.lineWidth=w;c.stroke();
      }
      band('#b5754b',22.6,2.4);band('#ffbd56',21.48,.24);band('#ad4830',21.13,.14);
      band('#d19663',10,.17);band('#fff1bd',9.76,.17);
      c.fillStyle='#ffde99';c.fillRect(-24,-2.4,48,4.8);
      for(const s of [-1,1]){
        c.fillStyle='#c84822';c.fillRect(-24,s*2-.09,48,.18);
        c.fillStyle='#ff9f21';c.fillRect(-24,s*2.24-.08,48,.16);
      }
      c.translate(0,-6.5);
      band('#166674',1.66,3.32);band('#73b9b1',2.93,.36);band('#ffd894',3.24,.08);
      for(let i=0;i<60;i++){
        c.rotate(TAU/60);
        c.fillStyle=i%5?'#5ea4a3':'#f6c478';
        c.fillRect(-.042,2.22,.084,i%5?.21:.44);
      }
      band('#559f98',1.92,.06);band('#529492',1.83,.04);
      c.translate(0,6.5);
      const shade=c.createRadialGradient(0,0,12,0,0,23.5);
      shade.addColorStop(0,'#723b2a00');shade.addColorStop(.9,'#52223124');shade.addColorStop(1,'#441d3199');
      c.fillStyle=shade;c.fillRect(-25,-25,50,50);
      // Pools of light from the high windows, broken by the mullions.
      c.transform(1,-.38,.21,1,1,3);
      for(let i=-3;i<=3;i++){
        const g=c.createLinearGradient(-18,0,13,0);
        g.addColorStop(0,'#fff5b900');g.addColorStop(.45,'#fffad246');g.addColorStop(.96,'#fffac426');g.addColorStop(1,'#fff5c200');
        c.fillStyle=g;c.fillRect(-18,i*4,31,3.75);
      }
    });
    const deck=new THREE.Shape();
    deck.absarc(0,0,23.8,0,TAU,false);
    const opening=new THREE.Path();
    opening.moveTo(4.5,5.44);opening.lineTo(4.5,12.7);opening.lineTo(9.5,12.7);opening.lineTo(9.5,5.44);
    deck.holes.push(opening);
    const geo=new THREE.ShapeGeometry(deck,48);
    const uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)*42/2048,.5+uv.getY(i)*42/2048);
    const floor=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tiles}));
    floor.applyMatrix4(frameMatrix.clone().multiply(pose(0,0,0,-PI/2,0,0)));
    scene.add(floor);
  }
  function hull(){
    // Flat bays around a 24-sided hull. Local +Z points into the square.
    for(let i=0;i<24;i++){
      const a=i*PI/12,street=i===6||i===18,window=i%12===0;
      const x=-23.3*Math.sin(a),z=-23.3*Math.cos(a);
      fence(x,z,6.2,a,.36);
      local(x,0,z,a,()=>{
        box(wall,0,6.3,0,6.26,3.6,.41);
        box(sand,0,7.86,.12,6.23,.25,.5);
        box(red,0,5.53,.22,6.2,.65,.25);
        box(orange,0,5.04,.22,6.2,.22,.25);
        box(gold,0,4.84,.22,6.2,.1,.25);
        if(street)streetEnd(i===6);
        else if(window){
          box(wall,0,.39,0,6.25,.78,.4);
          box(sand,0,.78,.18,6.22,.11,.5,1);
          frameOpening(0,2.64,.11,6.15,3.92,.24,.68,.44,ivory);
          frameOpening(0,2.64,.13,5.78,3.55,.09,.49,.28,brass,1);
          card(sheen,0,2.64,.08,5.7,3.48,0,0,true);
        }else{
          box(cream,0,2.22,0,6.22,4.66,.4);
          box(sand,0,.23,.21,6.24,.44,.17);
          box(spruce,0,.52,.21,6.23,.13,.14);
          panel(ivory,0,2.56,.225,5.46,3.4,.1,.55);
          panel(wall,0,2.56,.28,5.22,3.16,.06,.47);
          if(i%3===0 && i!==15)wallPrint(i);
          else{
            for(let k=-1;k<=1;k++){
              panel(cream,k*1.52,2.54,.32,1.42,2.83,.08,.28);
              panel(sand,k*1.52,1.27,.37,.84,.055,.04,.027);
            }
          }
        }
        // Rib over the clerestory, curving in to the glazed lantern.
        local(3.045,0,.04,-PI/24,()=>{
          box(ivory,0,6,.12,.43,12.3,.81);
          box(sand,0,2.14,.55,.24,4.26,.12,1);
          box(lit,0,3.47,.62,.14,1.94,.04,2);
          rod(ivory,[0,11.86,0],[0,15.5,7.9],.31,0,.22);
          rod(ivory,[0,15.5,7.9],[0,17.4,16.9],.22,0,.18);
          rod(sand,[0,17.4,16.9],[0,17.7,23.5],.1);
        });
        box(spruce,0,8.29,0,6.22,.25,.61);
        box(lit,0,8.25,.32,6.18,.082,.08,2);
        box(sand,0,11.86,0,6.24,.42,.75);
        card(sheen,0,10,0,6.13,3.7,0,0,true);
      });
    }
    lining(ivory,[[6.5,17.57],[15.85,15.69],[24.4,11.9]]);
    ring(brass,15.41,15.85,.19,1);ring(lit,15.24,15.85,.07,2);
    ring(teal,17.3,6.65,.32);ring(lit,17.03,6.65,.11,2);
    drum(0xffedb5,0,17.9,0,6.75,.22,6.75,2,0,0,48);
    for(let i=0;i<12;i++)local(0,0,0,i*PI/6,()=>{
      rod(brass,[0,17.2,0],[0,14.7,7.5],.075,1);
      drum(teal,0,14.55,7.5,.57,.45,.22);
      drum(lit,0,14.29,7.5,.52,.1,.52,2);
    });
  }
  function wallPrint(i){
    const poster=sheet(768,384,c=>{
      c.fillStyle='#147276';c.fillRect(0,0,768,384);
      c.fillStyle='#f9b72a';c.beginPath();c.arc(554,144,106,0,TAU);c.fill();
      for(let j=0;j<3;j++){
        c.fillStyle=['#96cbb1','#378d86','#203c4a'][j];
        c.beginPath();c.moveTo(0,370);
        for(let x=0;x<=768;x+=6)c.lineTo(x,205+j*52+39*Math.cos(x/110+j*2)+15*Math.sin(x/47+j));
        c.lineTo(768,384);c.lineTo(0,384);c.fill();
      }
      railBadge(c,localServices[1],94,90,120);
      c.fillStyle='#fff4bf';c.font='bold 59px sans-serif';c.fillText('South Ridge',175,108,390);
      c.font='bold 25px monospace';c.fillText(i<12?'WEST COURTS':'EAST COURTS',179,149);
    });
    card(poster,0,2.57,.32,4.98,2.49);
  }
  function streetEnd(west){
    const band=west?spruce:red;
    // The closed glass doors look along the first few bays.
    box(cream,0,-.08,-2.86,6.12,.16,6);
    box(wall,0,4.4,-2.86,6.12,.31,6);
    for(const s of [-1,1])box(ivory,s*2.97,2,-2.86,.16,5,6);
    for(let i=0;i<3;i++){
      frameOpening(0,2.18,-i*1.94,6.24,4.73,.34,.85,.39,i?ivory:band);
      box(lit,0,4.09,-i*1.94-.7,3.4,.12,.38,2);
      for(const s of [-1,1]){
        box(band,s*2.86,1,-i*1.94-.9,.2,.3,1.96);
        box(band,s*1.7,.015,-i*1.94-.96,.11,.02,1.96);
      }
    }
    box(spruce,0,2,-5.24,6,5,.3);
    legend(west?'Courts 1 – 4':'Courts 5 – 8','GARDEN LEVEL',0,2.44,-5.01,0,3.8);
    legend(west?'West courts':'East courts',west?'01 – 04    •    SCHOOL':'05 – 08    •    NURSERY',0,4.18,.46,0,4.96,west?'#00676c':'#af341d');
    for(const s of [-1,1]){
      frameOpening(1.37*s,1.79,.16,2.74,3.57,.11,.27,.15,sand,1);
      card(sheen,1.37*s,1.8,.15,2.55,3.35,0,0,true);
      box(band,1.37*s,1.08,.24,2.67,.17,.08);
      panel(brass,s*.18,1.19,.33,.13,.62,.09,.065,1);
    }
    if(west)milkTrolley();
  }
  function milkTrolley(){
    local(-1.85,0,-1.23,.25,()=>{
      for(const s of [-1,1]){
        for(const z of [-.26,.26])drum(rubber,s*.53,.115,z,.115,.07,.115,0,0,PI/2);
        box(teal,0,.4,.32*s,1.26,.31,.06);
        rod(chrome,[.61,.22,.29*s],[.77,.91,.29*s],.03,1);
      }
      rod(red,[.77,.91,-.31],[.77,.91,.31],.041);
      box(sand,0,.215,0,1.28,.11,.73);
      for(let i=0;i<5;i++)for(const s of [-1,1]){
        const x=i*.225-.46;
        drum(0xc2ded2,x,.46,.14*s,.102,.41,.095,1);
        drum(chrome,x,.72,.14*s,.096,.128,.052,1);
        drum(0xb9dada,x,.82,.14*s,.053,.092,.053,1);
        drum(navy,x,.87,.14*s,.042,.008);
      }
    });
  }
  function timepiece(){
    local(0,5.75,-6.5,0,()=>{
      drum(brass,0,6.42,0,.118,9.42,.118,1);
      drum(spruce,0,1.88,0,1.64,.72,.28,0,0,0,32);
      box(spruce,0,0,0,3.18,3.21,3.18);
      for(const s of [-1,1]){
        box(brass,0,s*1.6,0,3.36,.16,3.36,1);
        drum(brass,0,s*1.73,0,1.12,.19,1.12,1);
      }
      drum(lit,0,-1.85,0,.96,.08,.96,2);
      for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
        drum(navy,0,0,1.63,1.56,.19,1.56,0,PI/2,0,48);
        hoop(brass,0,0,1.74,1.45,.095,0,0,1,56);
        rod(brass,[1.56,-1.58,1.56],[1.56,1.58,1.56],.089,1);
        card(face,0,0,1.734,2.77,2.77,0,0,true);
      });
    });
    shadow(0,-6.5,7,6.5);
  }
  function railwayEntrance(){
    // Reserve the well down to the half landing. Close it at deck level.
    stop(7,-9.05,5.21,7.53);
    stop(12.15,-7.55,3.2,3.65);
    box(wall,7,-2.53,-9.1,5.4,.24,7.61);
    for(const x of [4.42,9.58])box(cream,x,-1.23,-9.05,.26,2.5,7.66);
    for(const z of [-12.78,-5.33])box(cream,7,-1.27,z,5.24,2.5,.23);
    for(let i=0;i<16;i++){
      box(cream,8.2,-.26-i*.15,-5.56-i*.3,2.46,.22,.31);
      box(sand,8.2,-.15-i*.15,-5.44-i*.3,2.46,.02,.046);
    }
    box(teal,6.98,-1.16,-7.93,.13,2.27,5);
    box(cream,5.69,-1.25,-5.56,2.42,2.44,.32);
    for(const x of [4.42,9.58]){
      box(ivory,x,.44,-9.05,.26,.88,7.66);
      box(sand,x,.92,-9.05,.29,.095,7.71,1);
      box(teal,x,1.02,-5.39,.24,2.12,.25);
    }
    box(ivory,7,.45,-12.78,5.24,.9,.29);
    box(sand,7,.92,-12.78,5.3,.09,.32,1);
    for(const x of [4.44,9.56])box(navy,x,1.7,-5.35,.2,3.4,.22);
    box(red,7,.87,-5.33,5.11,.16,.24);
    box(spruce,7,.29,-5.33,5.11,.14,.19);
    for(let i=-5;i<=5;i++)box(sand,7+i*.44,.56,-5.33,.047,.53,.055,1);
    for(const x of [7,9.34])rod(brass,[x,.73,-5.68],[x,-1.65,-10.34],.048,1);
    for(const s of [-1,1]){
      legend('Trains','02    •    VAPORUM BASE',7,3.13,-5.35+s*.09,s>0?0:PI,5.2);
    }
    legend('No entry','PLATFORM CLOSED',7,.91,-5.14,0,1.68,'#b33c20');
    local(12.15,0,-7.55,0,()=>{
      panel(teal,0,1.78,0,3.26,3.65,3.57,.41);
      frameOpening(0,1.4,1.8,2.52,2.87,.15,.25,.13,sand,1);
      for(const s of [-1,1])box(alloy,s*.563,1.34,1.81,1.112,2.65,.045,1);
      legend('Lift','PLATFORM  •  02',0,3.16,1.84,0,2.36);
      box(ink,1.42,1.13,1.8,.22,.36,.09);
      drum(gold,1.42,1.13,1.86,.066,.047,.066,2,PI/2);
    });
  }
  function settee(x,z,a,c){
    fence(x,z,3.12,a,.48);
    local(x,0,z,a,()=>{
      shadow(0,0,5.4,2.13);
      for(const s of [-1,1]){
        box(navy,s*1.29,.21,0,.15,.41,.62);
        box(sand,s*1.29,.07,0,.26,.14,.82,1);
      }
      panel(ivory,0,.412,0,3.61,.26,.94,.13);
      panel(ivory,0,.897,-.414,3.64,.87,.22,.31);
      for(let j=-1;j<=1;j++){
        panel(c,1.164*j,.94,-.264,1.127,.68,.19,.16);
        panel(c,1.164*j,.56,.11,1.127,.212,.816,.104);
      }
      for(const s of [-1,1])panel(ivory,s*1.793,.688,0,.117,.59,.9,.05);
    });
  }
  function lemonTree(x,z){
    circle(x,z,1.3);
    local(x,0,z,0,()=>{
      shadow(0,0,6,6);
      drum(spruce,0,.14,0,1.1,.28);
      drum(ivory,0,.55,0,1.14,.76,1.32);
      drum(orange,0,.76,0,1.29,.12,1.32);
      drum(0x573d28,0,.932,0,1.23,.024);
      hoop(sand,0,.94,0,1.287,.05,PI/2,0,1);
      rod(0x774832,[0,.9,0],[.12,2.45,.02],.177,0,.104);
      for(let i=0;i<13;i++)local(0,0,0,i*2.4,()=>{
        const h=2.03+i*.183,reach=1.1+rand()*.45-i*.047;
        rod(0x794729,[.06,1.27+i*.09,0],[0,h,reach],.077,0,.032,7);
        for(let j=0;j<5;j++){
          const a=(j-2)*.45;
          const tx=.77*Math.sin(a),ty=h+.15+rand()*.62,tz=reach+.46*Math.cos(a);
          rod(0x655037,[0,h,reach],[tx,ty,tz],.034,0,.009,5);
          for(let k=0;k<15;k++){
            const l=k*2.4,dx=Math.sin(l)*.46,dy=rand()*.74-.32,dz=Math.cos(l)*.44;
            const tone=[0x23543c,0x366534,0x819636,0x3c7635,0x92a937][k%5];
            const m=pose(tx+dx*.74,ty+dy,tz+dz*.74,.28+rand()*.78,l,.4*Math.sin(k));
            const offset=data.finish.length;
            stamp(leaf,tone,m);
            if(movingLeaves)(data.blades??=[]).push({start:offset,count:9,
              reach:.018,air:x+tz,angle:l,rate:2.1});
          }
          if(rand()<.59){
            const fy=ty-.41;
            rod(0x4d5426,[tx,ty,tz],[tx,fy,tz+.19],.012,0,.009,4);
            stamp(detailGlobe,0xffcf18,pose(tx,fy,tz+.19,.28,a,.12).scale(V(.112,.151,.117)));
          }
        }
      });
    });
  }
  // Three rows, doubled for the two faces, like the leaves in plant().
  const leaf=new THREE.BufferGeometry();
  const blade=[-.01,0,-.3,0,.01,-.3,.01,0,-.3,-.153,0,0,0,.074,0,.153,0,0,-.008,0,.32,0,.006,.32,.008,0,.32];
  leaf.setAttribute('position',new THREE.Float32BufferAttribute([...blade,...blade],3));
  const indices=[0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8];
  leaf.setIndex([...indices,...indices.reverse().map(i=>i+9)]);
  leaf.computeVertexNormals();
  function grove(){
    for(const s of [-1,1]){
      settee(2.7*s,11.3,-s*.45,orange);settee(2.7*s,15.7,PI+s*.45,teal);
      circle(2.7*s,13.5,.65);
      local(2.7*s,0,13.5,0,()=>{
        shadow(0,0,2.6,2.6);pedestal(.66,.38);
        drum(sand,0,.66,0,.62,.082,.62,1);drum(ivory,0,.71,0,.615,.03);
      });
      settee(3.4*s,-17.94,0,teal);
    }
    for(const [x,z] of [[0,-18.2],[-15.7,8.9],[-14.3,10.4],[-12.9,11.9]]){
      plant(x,z,0,1.65);circle(x,z,.58);shadow(x,z,2.9,2.9);
    }
    flush(false);
    for(const [x,z] of [[6.4,13.9],[-6.4,13.9],[0,19.35]])lemonTree(x,z);
    flush(false);
  }
  function lettingCard(j){
    const listings=[
      ['LINDEN • 08','Studio','Built-in desk','Mornings in the sun','195'],
      ['CEDAR • 31','Three bedrooms','Shared winter garden','School on this level','410'],
      ['ACACIA • 12','One bedroom','Separate kitchen','Room for a piano','265'],
      ['MIMOSA • 24','Two bedrooms','Earth-facing windows','Station 5 min on foot','325'],
      ['JACARANDA • 06','Maisonette','Two double bedrooms','Freshly decorated','390'],
      ['ORANGE • 17','One bedroom','Roof terrace access','Available in March','280'],
      ['FIG • 03','Ground floor','Step-free access','Pram store','295']
    ];
    const [name,size,feature,detail,rent]=listings[j];
    return sheet(448,584,c=>{
      const colour=['#b34724','#007778','#34374b'][j%3];
      c.fillStyle='#fff4d2';c.fillRect(0,0,448,584);
      c.fillStyle=colour;c.fillRect(0,0,448,66);
      c.fillStyle='#fff4cd';c.font='bold 34px sans-serif';c.fillText(name,20,45,406);
      // A tiny estate agent's elevation, in the ink of the heading.
      c.save();c.translate(224,238);
      c.strokeStyle=colour;c.lineWidth=4;c.fillStyle=colour;
      c.beginPath();c.moveTo(-92,-105);c.quadraticCurveTo(0,-195,92,-105);c.fill();
      c.fillRect(-191,-108,382,7);
      const n=3+j%3;
      for(let i=0;i<n;i++){
        c.strokeRect(-190,-98+i*111/n,380,111/n);
        for(let x=-184;x<178;x+=32)c.fillRect(x,-91+i*111/n,25,111/n-14);
      }
      c.restore();
      c.fillStyle='#223648';c.font='bold 36px sans-serif';c.fillText(size,19,310);
      c.font='30px sans-serif';c.fillText(feature,19,353,406);c.fillText(detail,19,390,406);
      c.font='bold 35px monospace';c.fillText(rent+' Cr / month',19,456);
      if(j===3){
        c.strokeStyle='#c13b1f';c.lineWidth=5;c.beginPath();c.moveTo(15,460);c.lineTo(91,429);c.stroke();
        c.save();c.translate(48,432);c.rotate(-.16);c.fillStyle='#ab281a';c.font='italic bold 31px serif';c.fillText('340',0,0);c.restore();
        c.fillStyle='#c9431d';c.fillRect(0,491,448,93);c.fillStyle='#fff6d8';
        c.font='bold 41px sans-serif';c.fillText('OPEN HOUSE',24,535);
        c.font='bold 24px sans-serif';c.fillText('West courts   •   second left',24,567);
      }else{
        emblem(c,48,530,24);c.fillStyle=colour;c.font='bold 23px sans-serif';c.fillText('SOUTH RIDGE LETTINGS',88,540);
      }
    });
  }
  function flats(){
    const a=PI/4;
    local(-12.8,0,-11.3,a,()=>{
      panel(teal,0,1.94,-.86,10.48,3.98,1.3,.59);
      panel(spruce,0,2.01,-1.47,9.95,3.22,.13,.43);
      panel(brass,0,.49,.077,10.3,.14,.66,.065,1);
      panel(ivory,0,3.28,.19,10.4,1.35,.49,.28);
      legend('Flats to let','SOUTH RIDGE   •   LETTINGS',0,3.27,.46,0,4.76,'#006369');
      for(let j=0;j<7;j++){
        const x=(j-3)*1.34,d=.28-.019*x*x;
        local(x,0,d,.046*x,()=>{
          box(0x243b46,0,1.54,0,1.37,2,.14);
          box(brass,0,.61,.08,1.35,.14,.08,1);
          panel(sand,0,1.56,.092,1.13,1.44,.069,.055,1);
          card(lettingCard(j),0,1.56,.132,1.03,1.343);
          card(sheen,0,1.56,.19,1.33,1.8,0,0,true);
          box(lit,0,2.486,.16,1.3,.08,.14,2);
        });
      }
      shadow(0,0,14,3);
    });
    for(const d of [-1.25,-.53,.1])fence(-12.8+Math.sin(a)*d,-11.3+Math.cos(a)*d,9.86,a,.36);
  }
  function schoolPicture(i){
    return sheet(320,400,c=>{
      c.fillStyle=['#fff5cd','#ffdbb0','#f9f4dc','#faec9a'][i%4];c.fillRect(0,0,320,400);
      function stroke(col,points,w=5){
        c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;
        c.beginPath();
        for(const [x,y] of points)c.lineTo(x+rand()*5,y+rand()*5);
        c.stroke();
      }
      const crayon=['#cc3426','#284d93','#277661','#cf5121'][i%4];
      for(let j=0;j<16;j++)stroke('#89748566',[[5,320+j*2],[68,304+j*2],[129,313+j*2],[223,291+j*2],[311,314+j*2]],3);
      for(let j=0;j<18;j++)stroke('#5093b0',[ [31,83-j*2],[47,73-j*2],[82,81-j*2]],4);
      stroke('#348056',[[38,55],[64,57],[49,62],[68,68],[80,61]],6);
      c.save();c.translate(145,182);c.rotate(i===3?-.08:(i%3-1)*.24);
      if(i===2)c.scale(1.38,.83);
      if(i===6)c.scale(.77,1.08);
      if(i===3){
        // A jump jet needs legs to jump with.
        stroke('#273e80',[[-119,14],[-125,-61],[-88,-47],[-58,-11],[-48,-31],[34,-48],[133,15],[68,33],[-119,21]]);
        stroke('#bf3324',[[-121,6],[59,15],[115,12]],8);
        for(const x of [-77,-31,17,57]){
          const knee=x*1.63;
          stroke('#373544',[[x,23],[knee,55],[knee-12,112],[knee+11,115]],7);
        }
        stroke('#b96113',[[-125,1],[-142,11],[-132,-10],[-147,-7]]);
        c.translate(18,-7);c.scale(.7,.68);
      }else if(i===5){
        for(let j=0;j<3;j++){
          c.save();c.translate((j-1)*90,j===1?52:24);c.scale(j===1?.7:1,j===1?.56:1);
          stroke('#322e36',[[-19,88],[0,38],[16,88]],6);
          stroke(j===1?'#bd3223':'#326e70',[[-47,15],[0,-3],[44,12]],7);
          stroke(j===1?'#bd3223':'#326e70',[[0,-5],[0,56]],15);
          stroke('#573739',Array.from({length:18},(_,k)=>[25*Math.sin(k*.37),-30+26*Math.cos(k*.37)]));
          stroke('#65322b',[[-12,-24],[0,-18],[9,-26]],4);
          for(const dx of [-10,10])stroke('#273e80',[[dx,-38],[dx,-35]]);
          c.restore();
        }
      }else if(i%2===0){
        if(i===2 || i===4)for(let k=-2;k<=2;k++)
          stroke(i===2?'#fbbb38':'#9bc7ce',[[k*11,-54],[k*13,55]],14);
        if(i===6)stroke('#cc6220',[[-70,84],[33,13],[89,60],[-57,35],[-70,84]]);
        stroke(crayon,[[-40,65],[-29,-62],[4,-130],[34,-55],[39,65],[-40,65],[-73,88],[-37,0]]);
        stroke('#ce4821',[[36,-2],[67,91],[39,67]]);
        for(let j=-1;j<2;j++)stroke('#e97518',[[j*23,69],[j*18,106+rand()*25],[j*20+9,82]]);
      }else{
        stroke(crayon,[[-114,-46],[122,-48],[133,51],[-112,58],[-114,-46]]);
        for(const x of [-77,-31,45,88])stroke('#4b3746',[[x,53],[x-8,76],[x+17,74],[x+13,57],[x,52]]);
        stroke('#de5122',[[-108,28],[129,25]],9);
      }
      for(const x of i===5?[]:i===1?[0,-72,74]:[0]){
        stroke('#315985',Array.from({length:19},(_,j)=>[x+25*Math.sin(j*.35),-13+26*Math.cos(j*.35)]),4);
        for(const k of [-1,1])stroke('#482b34',[[x+k*9,-19],[x+k*9,-17]],3);
        stroke('#b5311a',[[x-9,-6],[x,-1],[x+8,-7]],3);
      }
      c.restore();
      c.font='italic bold 24px cursive';c.fillStyle=crayon;
      c.fillText(['Mina  6','João  5','Elsie  7','Arun  6','Kofi  7','Ana  5','Sam  6'][i],185,379);
    });
  }
  function exhibition(){
    const a=-125*PI/180;
    fence(15.5,11.3,10.1,a,.27);
    local(15.5,0,11.3,a,()=>{
      panel(spruce,0,1.34,0,10.47,2.42,.4,.36);
      for(const s of [-1,1])box(sand,s*4.68,.22,0,.43,.44,.72,1);
      for(let j=0;j<7;j++){
        const x=(j-3)*1.41;
        panel(ochre,x,1.25,.25,1.33,1.63,.092,.057);
        card(schoolPicture(j),x,1.25,.301,1.18,1.48);
        drum(red,x,1.94,.322,.032,.024,.032,0,PI/2);
      }
      legend('My journey to school','SOUTH RIDGE PRIMARY    •    CLASS 2',0,2.52,.23,0,4.68,'#b33e1d');
      shadow(0,0,13,2);
    });
    const chalk=sheet(300,1000,c=>{
      let n=1;
      for(let i=0;i<7;i++)for(let j=0;j<=i%2;j++){
        const x=150+(j-i%2*.5)*139,z=922-i*139;
        c.fillStyle=['#cb4422','#fca42d','#247477'][i%3];
        c.fillRect(x-66,z-66,132,132);
        c.fillStyle='#fff8ce';c.font='bold 85px sans-serif';c.textAlign='center';c.fillText(n++,x,z+31);
      }
    });
    card(chalk,10.28,.014,11.47,1.51,5.04,-.26,-PI/2,true);
  }
  local(cx,y,cz,0,()=>{
    paving();hull();timepiece();railwayEntrance();flats();exhibition();grove();
  });
  seed=oldSeed;
}
