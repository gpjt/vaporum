// The study's two treatments share a scene and camera. In Original mode
// draw straight to the canvas, as in c8bf208.
const illustrate={value:true};
for (const button of [$('painted'),$('original')]) {
  button.addEventListener('keydown',e=>{ if(e.code==='Space') e.stopPropagation(); });
  button.addEventListener('click',()=>{
    illustrate.value=button.id==='painted';
    $('original').setAttribute('aria-pressed',!illustrate.value);
    $('painted').setAttribute('aria-pressed',illustrate.value);
  });
}

// A loaded brush leaves a fan of fine streaks in a broader wash. Wrap the
// marks at the edges of the tile. Use a separate seed from the model.
function brushTile(){
  let state=347;
  function roll(){ state=(Math.imul(state,1664525)+1013904223)>>>0; return state/4294967296; }
  const tile=sheet(512,512,(c,w,h)=>{
    c.fillStyle='#808080'; c.fillRect(0,0,w,h);
    for(let i=0;i<3200;i++){
      const x=w*roll(), y=h*roll(), length=9+roll()*48, width=2+roll()*11;
      const tilt=.43+.42*Math.sin(y*.025)+.66*(roll()-.5);
      const colour=roll()<.5?'white':'black';
      c.fillStyle=c.strokeStyle=colour;
      const alpha=.05+.25*roll();
      const bristles=new Path2D();
      for(let j=0;j<9;j++){
        const d=width*(roll()-.5), l=length*(.6+roll()*.6);
        bristles.moveTo(-l*.5,d);
        bristles.quadraticCurveTo(0,d*.8-2,l*.5,d*1.1);
      }
      for(const dx of [0,x<w/2?w:-w]) for(const dy of [0,y<h/2?h:-h]){
        if(Math.abs(x+dx-w/2)>w/2+40 || Math.abs(y+dy-h/2)>h/2+40) continue;
        c.save(); c.translate(x+dx,y+dy); c.rotate(tilt);
        c.globalAlpha=alpha; c.beginPath(); c.ellipse(0,0,length*.5,width*.47,0,0,TAU); c.fill();
        c.globalAlpha=alpha*.94; c.lineWidth=.72; c.stroke(bristles); c.restore();
      }
    }
  });
  tile.colorSpace=THREE.NoColorSpace;
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;
  return tile;
}

// Read colour and depth together. A line belongs mostly to the nearer
// object. The smaller changes in depth across a flat surface cancel in
// the opposite pairs used to find creases and contact shadows.
const plate=new THREE.WebGLRenderTarget(1,1,{
  colorSpace:THREE.SRGBColorSpace, depthTexture:new THREE.DepthTexture(1,1)
});
const printMaterial=new THREE.ShaderMaterial({
  uniforms:{
    image:{value:plate.texture}, depthMap:{value:plate.depthTexture},
    pixel:{value:new THREE.Vector2()}, paper:{value:null}, brush:{value:null},
    clip:{value:new THREE.Vector2(camera.near,camera.far)},
    eyePosition:{value:camera.position}, eyeMatrix:{value:camera.matrixWorld},
    unproject:{value:camera.projectionMatrixInverse}
  },
  depthTest:false,depthWrite:false,
  vertexShader:`
    varying vec2 st;
    varying vec3 ray;
    uniform mat4 eyeMatrix, unproject;
    void main(){
      st=uv;
      gl_Position=vec4(position.xy,0.,1.);
      // One unit of forward depth along this viewing direction.
      vec3 v=(unproject*gl_Position).xyz;
      ray=mat3(eyeMatrix)*(v/-v.z);
    }`,
  fragmentShader:`
    varying vec2 st;
    varying vec3 ray;
    uniform vec3 eyePosition;
    uniform sampler2D image, depthMap, paper, brush;
    uniform vec2 pixel, clip;
    float depthAt(vec2 uv){
      return clip.x/(1.-texture2D(depthMap,uv).r*(1.-clip.x/clip.y));
    }
    vec3 colourAt(vec2 uv){
      return sRGBTransferOETF(texture2D(image,uv)).rgb;
    }
    float luma(vec3 c){return dot(c,vec3(.27,.59,.14));}
    float crease(vec2 uv,vec2 offset,float z){
      vec2 d=(z-vec2(depthAt(uv+offset),depthAt(uv-offset)))/z;
      vec2 influence=1.-smoothstep(.06,.27,abs(d));
      return smoothstep(.003,.043,dot(clamp(d,-.07,.07),influence));
    }
    // Crossfade two fixed sizes of fibre as the camera approaches.
    // Scaling the coordinates continuously would slide the paper over
    // the surface. Take derivatives before choosing the texture scales.
    vec3 paperAt(vec2 pos,float footprint){
      float level=log2(1.35*footprint);
      float scale=1./(256.*exp2(floor(level)));
      vec2 dx=dFdx(pos)*scale, dy=dFdy(pos)*scale;
      vec3 fine=textureGrad(paper,pos*scale,dx,dy).rgb-.5;
      vec3 coarse=textureGrad(paper,pos*(scale*.5),dx*.5,dy*.5).rgb-.5;
      vec2 weight=vec2(1.-fract(level),fract(level));
      weight=normalize(weight);
      return fine*weight.x+coarse*weight.y;
    }
    void main(){
      float z=depthAt(st);
      // Reconstruct the visible point, including the floor and printed
      // signs. The empty sky follows direction only, even when walking.
      bool sky=z>clip.y*.99;
      vec3 p=sky ? normalize(ray)*35. : eyePosition+ray*z;
      // Radial distance keeps the fibre blend constant when turning.
      float footprint=length(dFdy(ray))*(sky ? 35. : length(ray)*z);
      vec2 fibre=p.xy+p.z*vec2(.73,-.81);
      vec3 grain=paperAt(fibre,footprint);
      float marks=texture2D(brush,(p.xz+p.y*vec2(-.83,.64))*.30).r-.5;
      float dab=texture2D(brush,(p.zy+p.x*vec2(.62,.85))*1.16).r-.5;
      vec2 uv=st+pixel*(vec2(marks,dab)*1.14+grain.xy*.25);
      vec3 col=colourAt(uv);
      vec2 x=vec2(pixel.x,0.), y=vec2(0.,pixel.y);
      vec3 a=colourAt(uv+x), b=colourAt(uv-x), c=colourAt(uv+y), d=colourAt(uv-y);
      vec3 mean=(a+b+c+d)*.25;
      float contrast=luma(col-mean);
      vec4 dz=vec4(depthAt(uv+x),depthAt(uv-x),depthAt(uv+y),depthAt(uv-y))/z-1.;
      float edge=max(max(dz.x,dz.y),max(dz.z,dz.w));
      float line=smoothstep(.018,.11,edge);
      float occlusion=crease(uv,x*5.,z)+crease(uv,y*5.,z)
                     +crease(uv,(x+y)*9.,z)+crease(uv,(x-y)*9.,z);
      col=mix(col,mean,.115);
      float pressure=clamp(.84+marks*1.5+grain.r*.55,.18,1.);
      float pen=max(.59*line,.46*smoothstep(.055,.235,contrast))*pressure;
      vec3 pencil=mix(vec3(.095,.093,.19),vec3(.29,.135,.075),smoothstep(-.13,.14,col.r-col.b));
      col*=1.-vec3(.064,.074,.050)*occlusion;
      col=mix(col,min(col,pencil),pen);
      // Warm paper, dusky printing blacks and a broken layer of pigment.
      col=vec3(.049,.04,.055)+col*vec3(.972,.953,.887);
      col+=(.068*marks+.058*dab+.096*grain.r+.022*grain.g)*(.36+.64*smoothstep(.03,.34,luma(col)));
      gl_FragColor=vec4(col,1.);
    }`
});
const printScene=new THREE.Scene();
const printCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const pageQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),printMaterial);
pageQuad.frustumCulled=false;
printScene.add(pageQuad);
renderer.info.autoReset=false;
function renderStudy(settle=false){
  if(!scopeView.hidden)return renderThroughScope(settle);
  drawStudy(settle);
}
function drawStudy(settle){
  squareView();
  projectFerry();
  updateSky(settle);
  renderer.info.reset();
  if(!illustrate.value){
    renderer.render(scene,camera);
    return;
  }
  plate.setSize(canvas.width,canvas.height);
  printMaterial.uniforms.pixel.value.set(1/canvas.width,1/canvas.height);
  renderer.setRenderTarget(plate);
  renderer.render(scene,camera);
  renderer.setRenderTarget(null);
  renderer.render(printScene,printCamera);
}
