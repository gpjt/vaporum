// Six-wheel utility vehicle. The pressure sphere sits in a cradle above the bogies.
function rover(){
  solid(25,15.1,2.64,4.52);
  local(25,0,15.1,0,()=>{
    shadow(0,0,4.95,6.94);
    box(navy,0,.68,0,1.86,.39,3.98);
    box(gold,0,.96,0,2.21,.23,4.19);
    for(const s of [-1,1]){
      for(const z of [-1.46,0,1.46]){
        const x=s*1.058;
        shadow(x,z,1.14,1.86);
        rod(ink,[0,.77,z],[x,.5,z],.085);
        drum(rubber,x,.483,z,.46,.39,.46,0,0,PI/2);
        for(let i=0;i<20;i++){
          const a=i*PI/10;
          box(0x393039,x,.483+.459*Math.cos(a),z+.459*Math.sin(a),.413,.052,.079,0,a,.13);
        }
        for(const [c,r,d] of [[ivory,.338,.202],[alloy,.264,.216],[red,.126,.242]])
          drum(c,x+s*d,.483,z,r,.034,r,0,0,PI/2);
        for(let i=0;i<8;i++) drum(ink,x+s*.238,.483+.201*Math.cos(PI*i/4),z+.201*Math.sin(PI*i/4),.024,.03,.024,0,0,PI/2,8);
        box(ivory,x,1.039,z,.532,.078,1.22);
      }
    }
    // Concentric sections of one sphere make the hull, the wraparound
    // visor and its seals. Longitude zero is the direction of travel.
    const zCab=.79, yCab=2.08;
    function shell(colour,r,left,right,bottom,top,finish=0){
      const skin=new THREE.SphereGeometry(r,Math.max(3,Math.ceil(8*(right-left))),Math.max(2,Math.ceil(10*(top-bottom))),
        PI/2+left,right-left,PI/2-top,top-bottom);
      stamp(skin,colour,pose(0,yCab,zCab,0,0,0),finish);
    }
    shell(ivory,1.22,-PI,PI,-PI/2,PI/2);
    shell(red,1.239,-PI,PI,-.48,-.31);
    shell(ink,1.243,-1.89,1.89,-.155,.651);
    for(let i=-2;i<=2;i++){
      const a=i*.74;
      shell(0x13475c,1.256,a-.342,a+.342,-.11,.594,1);
      shell(0x619ba8,1.27,a-.332,a+.332,.515,.536);
    }
    drum(navy,0,3.239,zCab,.47,.12);
    drum(ivory,0,3.32,zCab,.45,.06,.36);
    drum(gold,0,3.41,zCab,.114,.13,.09,2);
    box(alloy,0,1.15,2.146,2.14,.152,.117,1);
    card(sign('VR • 17','SURFACE SERVICE','#292437','#ffe495',false),0,1.231,2.22,.81,.19);
    for(const s of [-1,1]){
      rod(alloy,[s*.89,1.05,1.94],[s*.89,1.4,1.94],.054);
      drum(rubber,.89*s,1.414,1.94,.18,.27,.15,0,PI/2);
      drum(bone,.89*s,1.414,2.086,.133,.029,.133,2,PI/2);
      rod(alloy,[s*1.05,1.08,-.42],[s*1.12,1.78,.42],.06);
      rod(alloy,[s*1.05,1.08,1.91],[s*1.12,1.78,1.13],.06);
      local(s*1.17,1.36,zCab,s*PI/2,()=>{
        panel(navy,0,0,0,.92,.25,.08,.048);
        card(sign('V • 17','VAPORUM BASE'),0,0,.045,.87,.2);
      });
      drum(chrome,s*.55,1.581,-1.194,.392,1.38,.392,1,PI/2);
      for(const z of [-1.79,-.56])drum(red,s*.55,1.581,z,.405,.092,.405,0,PI/2);
      drum(rubber,s*.55,1.581,-1.896,.19,.115,.188,0,PI/2);
      rod(alloy,[s*.95,1,-1.7],[s*.95,1.74,-1.7],.047);
    }
    // Radio mast and two insulated return lines from the aft tanks.
    for(const s of [-1,1]){
      rod(gold,[s*.54,1.86,-1.23],[s*.54,2.11,-1.23],.047);
      rod(gold,[s*.54,2.11,-1.23],[s*.54,2.11,-.27],.047);
    }
    drum(alloy,.87,2.75,-1.7,.023,2.37,.013,1);
    oval(gold,.87,3.96,-1.7,.052,.057,.052,2);
  });
  flush();
}
