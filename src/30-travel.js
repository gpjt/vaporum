// Public videophone. A moulded shell with a hood over the tube, the
// handset on its hook and a sloping push-button dial. Scenery only.
const relayRadius=98,relayPixel=.00128;
function relayScreen(){
  return sheet(576,400,(c,w,h)=>{
    const g=c.createRadialGradient(276,175,15,288,200,344);
    g.addColorStop(0,'#12626c');g.addColorStop(1,'#0c223d');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle='#92f3dd';c.lineWidth=4;
    for(const a of [1,.67,.29]){
      c.beginPath();c.ellipse(281,133,relayRadius*a,relayRadius,0,0,TAU);c.stroke();
    }
    for(const y of [-70,-38,0,38,70]){
      const r=Math.sqrt(relayRadius**2-y*y);c.beginPath();c.moveTo(281-r,133+y);c.lineTo(281+r,133+y);c.stroke();
    }
    c.strokeStyle='#ffe582';c.lineWidth=6;
    // The grid describes a solid globe. Only the near arc crosses it.
    c.save();
    c.beginPath();c.rect(0,0,w,h);c.arc(281,133,relayRadius,0,TAU);c.clip('evenodd');
    c.beginPath();c.ellipse(281,133,201,34,-.42,PI,TAU);c.stroke();
    c.restore();
    c.beginPath();c.ellipse(281,133,201,34,-.42,0,PI);c.stroke();
    c.fillStyle=c.shadowColor='#adffea';c.shadowBlur=6;c.textAlign='center';
    c.font='bold 54px monospace';c.fillText('EARTH RELAY',288,309);
    c.font='bold 36px monospace';c.fillText('via Clarke Station',288,365);
    c.fillStyle='#15182d44';c.shadowBlur=0;for(let i=0;i<h;i+=4)c.fillRect(0,i,w,1);
  });
}
function videophone(){
  const x=5.96,z=26.12,orange=0xe65716;
  barrier(x,z,1.52,1.16,4,6.42);
  local(x,4,z,PI,()=>{
    shadow(0,0,2.1,1.95,.015);
    pedestal(.89,.571);
    drum(orange,0,.787,0,.142,.094,.167);
    panel(orange,0,1.571,-.287,1.5,1.49,.545,.268);
    // Hood and inner lining. The lip carries the same two bands as the floor.
    frameOpening(0,1.571,.222,1.5,1.49,.093,.268,.503,orange);
    frameOpening(0,1.571,.475,1.485,1.475,.077,.263,.018,gold);
    frameOpening(0,1.571,.481,1.365,1.355,.036,.204,.022,ivory);
    panel(0x63282a,0,1.572,-.012,1.335,1.326,.054,.187);
    panel(ivory,.113,1.635,.049,.935,.957,.127,.148);
    // Camera, speaker and folded tube surround.
    drum(chrome,.113,2.028,.116,.063,.029,.063,1,PI/2);
    drum(ink,.113,2.028,.139,.048,.023,.048,0,PI/2);
    drum(0x4c8db0,.113,2.028,.152,.025,.006,.025,1,PI/2);
    for(const s of [-1,1])for(let i=0;i<8;i++)
      box(navy,.113+s*(.164+i*.026),2.029,.114,.011,.073,.01);
    panel(navy,.113,1.625,.133,.845,.659,.099,.098);
    panel(ink,.113,1.625,.181,.801,.603,.042,.083);
    const tube=card(relayScreen(),.113,1.625,.205,.737,.512);
    tube.name='Earth relay';
    // Move one small phosphor spot on the printed ellipse. No redrawing
    // or uploading a texture every frame. The face is 576 by 400.
    // Clip even a partially hidden spot at the limb. Work in tube-local
    // metres so the mask stays round when viewed from the side.
    const centre=new THREE.Vector2(-7,67).multiplyScalar(relayPixel);
    const limb=relayRadius*relayPixel,spotRadius=.019;
    const mask={value:0},offset=new THREE.Vector2();
    const spot=new THREE.Mesh(new THREE.CircleGeometry(spotRadius,12),new THREE.ShaderMaterial({
      uniforms:{mask,offset:{value:offset},tint:{value:new THREE.Color(0xffe786)}},
      vertexShader:`
        uniform vec2 offset;
        varying vec2 p;
        void main(){
          p=offset+position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        uniform float mask;
        uniform vec3 tint;
        varying vec2 p;
        void main(){
          if(length(p)<mask) discard;
          gl_FragColor=vec4(tint,1.);
          #include <colorspace_fragment>
        }`
    }));
    tube.add(spot);
    function orbit(t){
      const angle=TAU*(t%12)/12;
      const x=201*Math.cos(angle),y=34*Math.sin(angle);
      offset.set(x*Math.cos(.42)+y*Math.sin(.42),x*Math.sin(.42)-y*Math.cos(.42)).multiplyScalar(relayPixel);
      spot.position.set(centre.x+offset.x,centre.y+offset.y,.003);
      mask.value=angle>PI?limb:0;
      spot.visible=offset.length()+spotRadius>mask.value;
    }
    orbit(0);
    if(!REDUCED)animated.push(t=>orbit(TEST?t:Date.now()/1000));
    for(const a of [-.204,-.112,.338,.43])
      drum(ink,a,1.235,.129,.033,.058,.033,0,PI/2,0,12);
    box(gold,.113,1.235,.118,.137,.029,.016,2);
    // Hook and receiver, complete with the curl in the cord.
    panel(ink,-.475,1.655,.076,.252,.876,.16,.097);
    for(const s of [-1,1]){
      const y=1.655+s*.302;
      box(sand,-.475,y-.08,.21,.198,.04,.192,1);
      drum(navy,-.475,y,.246,.115,.174,.098,0,PI/2,0,16);
      drum(gold,-.475,y,.179,.119,.022,.119,0,PI/2,0,16);
    }
    const handle=new THREE.CatmullRomCurve3([V(-.475,1.337,.279),V(-.475,1.449,.358),V(-.475,1.84,.358),V(-.475,1.969,.275)]);
    stamp(new THREE.TubeGeometry(handle,14,.061,10),navy,new THREE.Matrix4());
    const coil=[];
    for(let i=0;i<=120;i++){
      const t=i/120,a=t*TAU*20;
      coil.push(V(-.475+.208*t+.021*Math.cos(a),1.275-.137*t-.217*Math.sin(PI*t),.275+.07*t+.021*Math.sin(a)));
    }
    stamp(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil),120,.009,5),rubber,new THREE.Matrix4());
    local(.113,1.076,.276,0,()=>{
      panel(sand,0,0,0,.801,.255,.176,.045);
      panel(navy,0,0,.095,.747,.222,.036,.023);
      const keys=sheet(768,280,c=>{
        c.font='bold 44px sans-serif';c.textAlign='center';
        for(let i=0;i<16;i++){
          const row=Math.floor(i/4),col=i%4;
          const colour=col===3?[gold,teal,teal,red][row]:bone;
          box(colour,(col-1.5)*.167,(1.5-row)*.052,.132,.153,.044,.048);
          c.fillStyle=colour===bone || colour===gold?'#22263b':'#fff4cd';
          c.fillText(['1','2','3','LINE','4','5','6','VIDEO','7','8','9','HOLD','*','0','#','END'][i],96+col*192,51+row*70,138);
        }
      });
      card(keys,0,0,.16,.668,.207,0,0,true);
    },-.65);
  });
  legend('Videophone','EARTH   /   LUNAR   /   ORBIT',x,6.705,z,PI,2.09,'#aa371e');
}

function travelCase(w,h,d,colour,strap){
  const half=w/2;
  panel(colour,0,h/2,0,w,h,d,.06);
  panel(0x75442e,0,h/2,0,w+.009,h+.009,.019,.062);
  for(const s of [-1,1]){
    const x=s*half*.67;
    for(const side of [-1,1])box(strap,x,h/2,side*d/2,.045,h,.008);
    box(strap,x,h+.004,0,.045,.009,d);
    box(sand,x,h*.67,d/2+.006,.065,.044,.014,1);
    box(chrome,s*half*.42,h+.01,0,.057,.024,.044,1);
    rod(ink,[s*.095,h,0],[s*.095,h+.055,0],.014);
  }
  rod(ink,[-.103,h+.055,0],[.103,h+.055,0],.018);
}

// The two loaded carts face different ways. Empty carts park in pairs
// under the right end of the departures indicator.
function baggage(){
  const badges=printedFaces(320);
  const print=sheet(640,320,c=>{
    c.fillStyle='#116767';c.fillRect(0,0,640,160);
    emblem(c,82,80,62);c.fillStyle='#fff0c8';c.font='italic bold 83px sans-serif';c.fillText('Vaporum',166,112,438);
    for(let i=0;i<2;i++){
      const x=320*i;
      c.fillStyle=i?'#9c3327':'#162f56';c.fillRect(x,160,320,160);
      c.fillStyle='#ffc947';c.beginPath();c.arc(x+248,212,37,0,TAU);c.fill();
      c.fillStyle='#66b5ab';c.fill(new Path2D('M'+x+' 260l90 -85 68 55 44 -34 118 70v54h-320Z'));
      c.fillStyle='#fff3d4';c.font='italic bold 51px sans-serif';c.fillText(i?'Tycho':'Lisboa',x+23,300,270);
    }
  });
  function trolley(x,z,a,load){
    for(const t of [-.26,.24])roundSolid(x+Math.sin(a)*t,z+Math.cos(a)*t,.339,5.08,4);
    local(x,4,z,a,()=>{
      shadow(0,0,1.38,1.91,.014);
      for(const s of [-1,1]){
        const v=s*.316;
        rod(alloy,[v,.19,-.38],[v,.19,.484],.025,1);
        rod(alloy,[v,.19,-.38],[v,1.02,-.512],.026,1);
        rod(alloy,[v,.19,-.09],[v,.547,-.443],.019,1);
        for(const t of [-.324,.368]){
          box(sand,v,.146,t,.061,.084,.093,1);
          drum(rubber,v,.085,t,.081,.065,.081,0,0,PI/2,12);
          drum(alloy,v,.085,t,.045,.07,.045,1,0,PI/2,10);
        }
      }
      rod(red,[-.352,1.024,-.512],[.352,1.024,-.512],.036);
      rod(rubber,[-.355,.193,.48],[.355,.193,.48],.035);
      for(let j=0;j<7;j++)box(alloy,0,.189,j*.119-.315,.624,.038,.071,1);
      box(teal,0,.831,-.472,.627,.17,.041,0,-.15);
      badges.label(0,.831,-.447,.609,.152,0,160,-.15);
      if(!load){
        local(0,.831,-.497,PI,()=>badges.label(0,0,0,.609,.152,0,160,.15));
        return;
      }
      local(0,.216,-.165,0,()=>{
        travelCase(.597,.552,.343,load===1?0xae4525:0x186c76,0x573627);
      });
      local(-.028,.216,.188,load===1?-.06:.045,()=>{
        travelCase(.516,.388,.297,load===1?0xee9c25:0x972d32,0xd7aa65);
        local(.022,.196,.155,0,()=>{
          badges.label(0,0,0,.219,.109,160,160,0,(load-1)/2,load/2);
        },0,.128);
      });
    });
  }
  trolley(1.47,17.69,-.61,1);
  trolley(-14.53,17.26,1.08,2);
  for(const x of [-12.42,-11.54])trolley(x,14.56,PI,0);
  badges.finish('Baggage labels',print);
  for(const x of [-12.91,-11.05])box(teal,x,4.006,14.53,.042,.006,1.58);
  box(teal,-11.98,4.006,15.32,1.902,.006,.042);
  // The return bay is marked on the floor, clear of the indicator.
  card(sign('Trolleys','RETURN HERE','#126960'),-11.98,4.013,15.59,1.78,.41,0,-PI/2);
}
