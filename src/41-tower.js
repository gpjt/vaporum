// The eight webs pick up the underside of the lounge above the
// promenade roof. Keep the centre hollow all the way up the stair.
function towerStructure(cx,cz){
  const marine=0x165866, orange=0xf88025, radius=4.62;
  const ring=(c,section,f=0)=>profile(c,section.map(([r,y])=>[y,r,r]),f,96);
  const bay=(angle,fn)=>local(0,0,0,angle,fn);
  local(cx,0,cz,0,()=>{
    // At ground level the anchor ring is wider than everything above it.
    shadow(0,0,12.4,12.4);
    drum(navy,0,.115,0,radius,.26,radius,0,0,0,96);
    drum(alloy,0,.286,0,radius,.131,4.54,1,0,0,96);
    drum(marine,0,.405,0,4.19,.139,4.07,0,0,0,96);
    drum(ivory,0,.674,0,4.06,.422,3.665,0,0,0,96);
    drum(teal,0,.915,0,3.71,.123,3.71,0,0,0,96);
    drum(ivory,0,2.035,0,3.604,2.164,3.604,0,0,0,96);
    drum(marine,0,3.142,0,3.655,.203,3.655,0,0,0,96);
    for(let i=0;i<24;i++)bay(i*TAU/24,()=>{
      drum(navy,0,.38,4.335,.174,.059,.174,0,0,0,12);
      drum(chrome,0,.466,4.335,.131,.137,.131,1,0,0,6);
      drum(rubber,0,.552,4.335,.071,.055,.071,0,0,0,10);
    });

    // The enamel crescent is the same one over the bar, rolled round
    // the shaft to face someone coming along the service road.
    const facing=PI/2+PI/16;
    bay(facing,()=>{
      const arc=new THREE.CylinderGeometry(3.715,3.715,1.05,28,1,true,-.82,1.64);
      const name=new THREE.Mesh(arc,new THREE.MeshBasicMaterial({map:artemisLettering}));
      name.applyMatrix4(frameMatrix.clone().multiply(pose(0,5.67,0,0,0,0)));
      scene.add(name);
      for(const y of [5.1,6.24]){
        const trim=new THREE.TorusGeometry(3.693,.057,6,32,1.68);
        stamp(trim,sand,pose(0,y,0,PI/2,0,PI/2-.84),1);
      }
      for(const a of [-.831,.831])bay(a,()=>box(sand,0,5.67,3.664,.102,1.18,.167,1));
      towerHatch();
    });
    // Paired insulated lines from the below-deck supply. Bends at
    // the bottom disappear under the flared skirt.
    for(const angle of [PI*.235,PI*.89])bay(angle,()=>{
      for(const s of [-1,1]){
        const x=s*.175,c=s===1?orange:teal;
        drum(c,x,4.79,3.814,.129,8.52,.129,0,0,0,14);
        for(const y of [1.035,3.824,7.89]){
          drum(alloy,x,y,3.814,.168,.192,.168,1,0,0,14);
          drum(navy,x,y+.107,3.814,.157,.052,.157,0,0,0,14);
        }
      }
      for(const y of [1.79,3.29,5.63,7.48]){
        box(marine,0,y,3.697,.78,.12,.245);
        box(sand,0,y,3.947,.782,.102,.056,1);
        for(const s of [-1,1])box(alloy,s*.367,y,3.846,.044,.117,.201,1);
      }
    });

    ring(marine,[[3.59,8.49],[3.86,8.51],[4.02,8.7],[4.02,9.23],[3.64,9.55]]);
    ring(alloy,[[3.91,8.54],[4.075,8.68],[4.075,8.82],[4,8.85]],1);
    ring(orange,[[4.04,8.86],[4.04,8.98]]);
    ring(teal,[[3.58,12.01],[4.03,12.04],[4.32,12.26],[4.32,12.57]]);
    underArtemis(ring);
  });
  flush();
  roundSolid(cx,cz,radius,1);
}

function underArtemis(ring){
  // Same conical section as shell() in 43-artemis. The ribs have a
  // broad shoe on each edge and two rounded triangular lightening holes.
  const skin=r=>12.39+(r-3.58)*1.58/10.22;
  const web=new THREE.Shape();
  web.moveTo(3.76,8.86);
  web.bezierCurveTo(6.1,9.24,5.5,12.1,13.55,13.66);
  web.lineTo(13.55,skin(13.55)+.025);
  web.lineTo(3.76,skin(3.76)+.025);
  web.closePath();
  const inner=new THREE.Path();
  inner.moveTo(4.44,10.03);
  inner.quadraticCurveTo(4.44,9.43,4.98,9.99);
  inner.lineTo(6.54,11.67);
  inner.quadraticCurveTo(7.16,12.39,6.42,12.26);
  inner.lineTo(4.9,12.02);
  inner.quadraticCurveTo(4.44,11.95,4.44,11.52);
  inner.closePath();
  const outer=new THREE.Path();
  outer.moveTo(6.65,11.45);
  outer.quadraticCurveTo(6.49,11.16,6.92,11.44);
  outer.bezierCurveTo(7.86,12.1,8.48,12.4,9.52,12.76);
  outer.quadraticCurveTo(9.97,12.94,9.48,12.9);
  outer.lineTo(7.97,12.65);
  outer.quadraticCurveTo(7.68,12.6,7.4,12.26);
  outer.closePath();
  web.holes.push(inner,outer);
  const sole=new THREE.Shape();
  sole.moveTo(3.76,8.84);
  sole.bezierCurveTo(6.1,9.22,5.5,12.08,13.55,13.64);
  sole.lineTo(13.55,13.78);
  sole.bezierCurveTo(5.5,12.22,6.1,9.42,3.76,9.04);
  sole.closePath();
  function plate(shape,depth){
    const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:8});
    g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
    return g.translate(0,0,-depth/2);
  }
  const rib=plate(web,.34),flange=plate(sole,.63);
  const slope=Math.atan(1.58/10.22);
  for(const r of [6.04,9.92,13.55]){
    const h=skin(r);
    ring(sand,[[r-.075,h-.04],[r+.076,h-.016]]);
  }
  ring(teal,[[13.44,13.84],[13.62,13.853],[13.75,13.99]]);
  for(let i=0;i<8;i++){
    const angle=i*TAU/8;
    local(0,0,0,angle+PI/8,()=>{
      stamp(rib,bone,new THREE.Matrix4());
      stamp(flange,ivory,new THREE.Matrix4());
      box(alloy,3.8,10.68,0,.4,3.48,.68,1);
      box(ivory,8.73,skin(8.73)-.05,0,9.62,.159,.64,0,0,0,slope);
      for(const side of [-1,1])for(const y of [9.47,11.75])
        drum(navy,4.019,y,side*.26,.063,.078,.063,1,0,PI/2,6);
    });
    // Radial joints between the curved panels, a recessed service
    // cover and a work light. In this frame +x is out along the rib.
    local(0,0,0,angle,()=>{
      box(sand,8.88,skin(8.88)-.014,0,9.42,.027,.039,0,0,0,slope);
      local(11.57,skin(11.57)-.051,0,0,()=>local(0,0,0,0,()=>{
        panel(navy,0,0,0,1.16,1.89,.12,.17);
        panel(ivory,0,0,.055,1.064,1.791,.051,.14);
        for(const s of [-1,1])box(alloy,0,.709*s,.091,.254,.067,.037,1);
        panel(teal,0,0,.088,.37,1.05,.05,.106);
        panel(0xffe6a0,0,0,.123,.234,.91,.038,.086,2);
      },PI/2),0,slope);
    });
  }
}

// A small, dogged service panel in the base, below the pressure vessel.
function towerHatch(){
  const blue=0x165866;
  panel(blue,0,1.98,3.535,1.88,1.78,.317,.32);
  panel(sand,0,1.98,3.709,1.76,1.667,.066,.274,1);
  panel(rubber,0,1.98,3.755,1.62,1.522,.074,.245);
  panel(ivory,0,1.98,3.809,1.51,1.412,.092,.203);
  for(const x of [-.77,.77])for(const y of [1.58,2.38]){
    box(blue,x,y,3.84,.22,.123,.114);
    drum(alloy,x,y,3.899,.05,.054,.05,1,PI/2,0,6);
  }
  for(const y of [1.476,2.484])for(const x of [-.465,.465])
    drum(alloy,x,y,3.857,.03,.044,.03,1,PI/2,0,6);
  const plate=sheet(640,244,(c,w,h)=>{
    c.fillStyle='#15394b';c.fillRect(0,0,w,h);
    c.fillStyle='#ffedcd';c.font='bold 72px sans-serif';
    c.fillText('ARTEMIS   /   01',31,86,578);
    c.font='bold 42px monospace';c.fillText('DECK SERVICES',34,143);
    c.fillStyle='#ffb332';c.fillRect(0,167,w,77);
    c.fillStyle='#3d2733';c.font='bold 37px monospace';
    c.fillText('ISOLATE BEFORE OPENING',34,218,575);
  });
  card(plate,0,2.201,3.861,1.035,.395);
  for(const x of [-.29,.29])rod(navy,[x,1.71,3.846],[x,1.71,3.986],.043);
  rod(red,[-.339,1.71,3.986],[.339,1.71,3.986],.043);
  panel(navy,0,2.942,3.67,1.128,.162,.254,.05);
  box(0xffdf8f,0,2.91,3.802,.922,.062,.025,2);
}
