// Pressure suits. Each part is shared by everyone outside, including
// both legs of a suit. Only the bands take an individual colour.
const visorHeight=1.608;
function pressureSuits(){
  const batches=[], colour=new THREE.Color();
  function batch(name,paired=false,trim=false){
    const source=flush(false);
    scene.remove(source);
    const mesh=new THREE.InstancedMesh(source.geometry,pigments,VISITOR_MAX*(paired?2:1));
    mesh.name='suit '+name;
    mesh.count=0;
    mesh.frustumCulled=false;
    if(trim) mesh.setColorAt(0,colour);
    batches.push(mesh);
    scene.add(mesh);
    return matrix=>{
      mesh.setMatrixAt(mesh.count,matrix);
      if(trim) mesh.setColorAt(mesh.count,colour);
      mesh.count++;
    };
  }
  function begin(){
    for(const mesh of batches)mesh.count=0;
  }
  function finish(){
    for(const mesh of batches)if(mesh.count){
      mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
    }
  }

  suitTorso();
  suitHelmet();
  const shell=batch('shell');
  drum(0xffffff,0,1.424,0,.194,.036);
  box(0xffffff,0,1.24,-.35,.38,.081,.017);
  const stripes=batch('collar and pack',false,true);

  // The pressurised sleeves hold a slight permanent bend. Swing them
  // from the shoulders, out from the pack, with the gloves ahead.
  const arms=[-1,1].map(s=>{
    rod(ivory,[s*.22,1.31,0],[s*.31,1.031,.016],.108,0,.089);
    oval(bone,s*.22,1.31,0,.105,.099,.108);
    oval(navy,s*.31,1.026,.018,.102,.100,.105);
    rod(bone,[s*.31,1.019,.018],[s*.324,.812,.143],.094,0,.074);
    oval(sand,s*.323,.771,.163,.077,.102,.084,0,-.55);
    const sleeve=batch('sleeve '+s);
    rod(0xffffff,[s*.242,1.245,.004],[s*.262,1.185,.008],.11);
    const band=batch('arm band '+s,false,true);
    const pivot=V(s*.22,1.31,0), offset=new THREE.Matrix4().makeTranslation(-pivot.x,-pivot.y,0);
    const arm=new THREE.Matrix4(), angle=new THREE.Euler();
    return (torso,walking,twist)=>{
      angle.set(s*.23*twist-.13*walking,0,s*.14*walking,'ZXY');
      arm.makeRotationFromEuler(angle).setPosition(pivot).multiply(offset).premultiply(torso);
      sleeve(arm);
      band(arm);
    };
  });

  // Overlapping round joints close the gaps as the leg folds. The
  // knee ring and coloured shin band travel with the lower leg.
  const ankleY=.155, kneeY=.477, hipY=.89;
  profile(navy,[[0,0,0],[.001,.105,.17,.052],[.066,.106,.166,.052],[.18,.096,.104]]);
  profile(bone,[[.061,.107,.166,.052],[.15,.096,.141,.029],[.195,.093,.10]]);
  oval(bone,0,ankleY,0,.095,.096,.104);
  const boot=batch('boots',true);
  profile(bone,[[ankleY,.093,.10],[.22,.093,.10],[.26,.103,.112],[.44,.102,.107],[kneeY,.093,.103]]);
  drum(alloy,0,kneeY,0,.105,.058);
  oval(bone,0,kneeY,0,.101,.103,.104);
  const shin=batch('shins',true);
  drum(0xffffff,0,.315,0,.116,.061);
  const band=batch('shin bands',true,true);
  profile(bone,[[kneeY,.093,.103],[.54,.11,.119],[.77,.122,.14],[.88,.115,.121],
    [.923,.104,.108],[.956,.076,.085],[.975,0,0]]);
  const thigh=batch('thighs',true);

  const torso=new THREE.Matrix4(), tilt=new THREE.Euler(), centre=V();
  const hip=V(), knee=V(), ankle=V(), axis=V(), bend=V(), foot=V();
  const joint=new THREE.Matrix4(), turn=new THREE.Quaternion(), scale=V();
  const lower=kneeY-ankleY, upper=hipY-kneeY;
  // Build each segment from endpoints in suit space. The bellows
  // extend a little at full reach, keeping the sole on its mark.
  const shinOffset=new THREE.Matrix4().makeTranslation(0,-ankleY,0);
  const thighOffset=new THREE.Matrix4().makeTranslation(0,-kneeY,0);
  function segment(from,to,offset,length){
    axis.subVectors(to,from);
    const ratio=axis.length()/length;
    turn.setFromUnitVectors(UP,axis.normalize());
    joint.compose(from,turn,scale.set(1,ratio,1)).multiply(offset);
  }
  function leg(side){
    const sole=new THREE.Matrix4();
    return {
      weight:0,
      place(from,to,amount,yaw,z,pitch,lift,outward=0){
        const w=this.weight;
        pitch*=.77*w;
        const pivot=pitch>0?.222:-.118;
        const stride=THREE.MathUtils.lerp(from.footZ,to.footZ,amount)-z;
        foot.set(side*(.124+outward*w),.001+lift*w+pivot*Math.sin(pitch),
          stride*w+pivot*(1-Math.cos(pitch)));
        sole.makeRotationX(pitch).setPosition(foot);
      },
      draw(base){
        ankle.set(0,ankleY,0).applyMatrix4(sole);
        hip.set(side*.124,hipY,0).applyMatrix4(torso);
        axis.subVectors(hip,ankle);
        const d=axis.length(), along=(lower*lower-upper*upper+d*d)/(2*d);
        axis.normalize();
        bend.set(side*.12,0,1);
        bend.addScaledVector(axis,-bend.dot(axis)).normalize();
        // Ease the last few degrees of extension to avoid a snap when
        // the front leg straightens just before the heel lands.
        const flex=Math.sqrt(Math.max(0,lower*lower-along*along));
        knee.copy(ankle).addScaledVector(axis,along).addScaledVector(bend,flex*strideEase(flex/.038));
        boot(sole.premultiply(base));
        segment(ankle,knee,shinOffset,lower);
        shin(joint.premultiply(base));
        band(joint);
        segment(knee,hip,thighOffset,upper);
        thigh(joint.premultiply(base));
      }
    };
  }
  const legs=[leg(-1),leg(1)];
  const offset=new THREE.Matrix4().makeTranslation(0,-hipY,0);
  function draw(base,{walking,i,u,support,twist},rgb){
    colour.set(rgb);
    // Keep the pack and helmet rigid together. Lean into the load and
    // shift a little towards the boot taking the weight on landing.
    const rise=walking*(boundingRise(u)-.018);
    centre.set(.032*support,hipY+rise,0);
    tilt.set(.105*walking-.18*rise,.055*twist,-.022*support,'YXZ');
    torso.makeRotationFromEuler(tilt).setPosition(centre).multiply(offset);
    for(const leg of legs)leg.weight=walking;
    plantBoots(legs,visitorSteps,i,u,0,(i+u-.5)*.8);
    for(const leg of legs)leg.draw(base);
    torso.premultiply(base);
    shell(torso);
    stripes(torso);
    for(const arm of arms)arm(torso,walking,twist);
  }
  return {begin,draw,finish};
}

// The glazing engineer wears the same suit, with a movable helmet.
function suitTorso(){
  profile(ivory,[[.75,0,0],[.83,.209,.162],[1.07,.20,.174],[1.23,.246,.18],
    [1.32,.259,.16],[1.41,.181,.143],[1.42,0,0]]);
  panel(sand,0,1.14,-.207,.42,.65,.215,.062);
  panel(ivory,0,1.17,-.265,.399,.567,.155,.05);
  panel(navy,0,1.205,.178,.244,.16,.073,.028);
  for(let i=-1;i<=1;i++)box(i===0?red:gold,i*.059,1.208,.219,.038,.057,.014,2);
  drum(navy,0,1.422,0,.191,.08);
}

function suitHelmet(){
  oval(bone,0,1.609,0,.222,.234,.226,1);
  oval(gold,0,visorHeight,.091,.207,.19,.174,1);
  oval(0x20395a,0,visorHeight,.11,.199,.175,.17,1);
  oval(0xb3d9dc,-.085,1.68,.243,.027,.049,.008,1,-.38,-.46,-.61);
}
