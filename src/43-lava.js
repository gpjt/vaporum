// Sara's lamp at the pit end of the bar. The spun aluminium parts
// share the bar's paint. The glass and the light on the carpet draw separately.
function artemisLavaLamp(){
  const spun=(colour,...rings)=>profile(colour,rings.map(([y,r])=>[y,r,r]),1,36);
  const spill=sheet(128,128,c=>{
    const glow=c.createRadialGradient(64,64,0,64,64,64);
    glow.addColorStop(0,'#742412');
    glow.addColorStop(.38,'#a13e17c0');
    glow.addColorStop(.52,'#ff912a88');
    glow.addColorStop(1,'#ffb03c00');
    c.fillStyle=glow;c.fillRect(0,0,128,128);
  });
  card(spill,0,.003,0,.66,.66,0,-PI/2,true);
  drum(rubber,0,.009,0,.119,.018,.124);
  spun(chrome,[.014,.125],[.023,.127],[.097,.079],[.103,.078],[.203,.134]);
  spun(ink,[.096,.080],[.104,.080]);
  spun(alloy,[.2,.134],[.215,.137],[.22,.13]);
  for(let i=0;i<24;i++)local(0,0,0,i*TAU/24,()=>{
    drum(ink,0,.171,.116,.006,.003,.006,0,PI/2,0,8);
    drum(0xffae35,0,.171,.118,.004,.002,.004,2,PI/2,0,8);
  });
  spun(ink,[.691,.073],[.702,.076]);
  spun(chrome,[.697,.078],[.76,.066],[.764,.062],[.764,0]);

  // One unit is the height of the bottle. Drops travel on different
  // convection paths, stretching on the way up and rounding at the ends.
  const drops=Array.from({length:5},()=>new THREE.Vector4());
  function circulate(t){
    function drop(i,period,phase,r,bearing){
      const a=TAU*(t/period+phase),h=.5-.5*Math.cos(a);
      const u=bearing+.65*Math.sin(a)+.38*Math.sin(t*.21+i);
      const d=(.272-.125*h-r)*(.7+.24*Math.sin(a+i));
      drops[i].set(d*Math.cos(u),.015+.975*h,d*Math.sin(u),r);
    }
    // Stagger the three largest drops so they can't all sit at the
    // ends together. Let the smaller bubbles overtake them.
    drop(0,32,.24,.113,0);
    drop(1,32,.43+.036*Math.sin(t*.13),.089,2.7);
    drop(2,32,.885+.042*Math.sin(t*.17),.078,3.8);
    drop(3,23,.68,.046,1);
    drop(4,29,.17,.039,2);
  }
  circulate(0);
  if(!REDUCED)animated.push(t=>circulate(TEST?t:Date.now()/1000));

  const glass=new THREE.LatheGeometry([
    [.267,0],[.293,.062],[.294,.084],[.15,1]
  ].map(p=>new THREE.Vector2(...p)),48);
  const bottle=new THREE.Mesh(glass,new THREE.ShaderMaterial({
    uniforms:{drops:{value:drops}},transparent:true,
    vertexShader:`
      varying vec3 shell,eye,outward;
      void main(){
        shell=position;
        eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        outward=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 shell,eye,outward;
      uniform vec4 drops[5];

      // Round off the join wherever wax touches wax, including the
      // pools at the heater and under the cap.
      float joinWax(float a,float b){
        float h=max(.085-abs(a-b),0.);
        return min(a,b)-h*h/.34;
      }
      float wax(vec3 p){
        float f=min(length(vec3(p.x,1.8*(p.y+.088),p.z))-.27,
                    length(vec3(p.x,1.7*(p.y-1.05),p.z))-.156);
        for(int i=0;i<5;i++){
          vec3 q=p-drops[i].xyz;
          float h=drops[i].y;
          float stretch=i<3?h*(1.-h):0.;
          q.y*=1.-1.16*stretch;
          q.xz*=1.+.5*stretch;
          f=joinWax(f,length(q)-drops[i].w);
        }
        return f;
      }
      void main(){
        vec3 view=normalize(eye-shell);
        vec3 ray=refract(-view,normalize(outward),.83);
        float edge=1.-max(0.,dot(view,normalize(outward)));
        float side=dot(normalize(shell.xz),normalize(vec2(view.z,-view.x)));
        vec3 colour=mix(vec3(1.,.79,.18),vec3(.94,.32,.035),shell.y);
        colour*=1.-edge*.45;
        float alpha=.78+.19*edge;
        // Trace only inside the small projected outline of the bottle.
        vec3 p=shell;
        for(int i=0;i<26;i++){
          float d=wax(p);
          if(d<.001){
            vec2 e=vec2(.002,0.);
            vec3 n=normalize(vec3(wax(p+e.xyy),wax(p+e.yxy),wax(p+e.yyx))-d);
            float light=clamp(.42-.54*n.y-.2*n.x,0.,1.);
            colour=mix(vec3(.52,.012,.004),vec3(1.,.19,.006),light);
            colour+=vec3(.34,.18,.01)*pow(1.-abs(dot(n,view)),3.);
            alpha=1.;
            break;
          }
          p+=.88*d*ray;
          if(p.y<0. || p.y>1. || length(p.xz)>.308-.157*p.y)break;
        }
        float shine=1.-smoothstep(.012,.065,abs(side+.64));
        shine*=smoothstep(.07,.22,shell.y)*(1.-smoothstep(.79,.98,shell.y));
        shine+=.56*(1.-smoothstep(.006,.027,abs(side-.81)));
        colour=mix(colour,vec3(1.,.96,.79),shine*.77+.40*edge*edge);
        gl_FragColor=vec4(colour,alpha);
        #include <colorspace_fragment>
      }`
  }));
  bottle.name='Artemis lava lamp';
  bottle.scale.setScalar(.48);
  bottle.position.y=.216;
  bottle.applyMatrix4(frameMatrix);
  scene.add(bottle);
}
