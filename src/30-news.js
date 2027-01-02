// One sheet for a dozen illustrated magazines and the newsagent's
// postcards. Print the same cards on the stand by the window.
function newsIllustrations(){
  const titles=['Perigee','Gardens','TRANSIT','Signal','The Match','ELECTRON','Wings','KITCHEN','Deep Sky','Stereo','Climb','SCIENCE'];
  const captions=['Clarke Station','Under glass','Mare Express','Solar radio','Lunar cricket','Build a receiver',
    'Delta designs','Citrus harvest','The outer planets','Hi-fi on tape','South Ridge','The fusion ring'];
  const dark='#172743',cream='#fff0c8',orange='#f6632d',mint='#99e7ca',lemon='#ffd452';
  const swatches=[dark,'#146959','#ae3927','#792443','#186b81','#292048','#274a77','#db5c21','#2a1c35','#07695e','#42598a','#af2533'];
  const height=1536,faces=printedFaces(height);
  const art=sheet(1024,height,c=>{
    function disc(x,y,r,col){
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    }
    function line(x,y,X,Y,col,w){
      c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
    }
    function pictureOf(i){
      c.fillStyle=swatches[i];c.fillRect(0,0,256,320);
      c.save();c.translate(128,166);
      switch(i){
        case 0:
          c.rotate(-.43);
          disc(0,0,90,cream);disc(0,0,73,dark);
          for(let j=0;j<4;j++){c.rotate(PI/2);line(0,0,0,83,mint,8)}
          disc(0,0,28,orange);
          for(let j=0;j<12;j++){c.rotate(PI/6);disc(0,81,5,orange)}
          break;
        case 8:
          c.rotate(-.43);
          disc(0,0,76,orange);disc(-19,-11,66,swatches[i]);
          for(const k of [1,2,3]){
            c.strokeStyle=k===1?cream:lemon;c.lineWidth=5;
            c.beginPath();c.ellipse(0,0,102+6*k,24+4*k,0,0,PI);c.stroke();
          }
          disc(-97,-22,13,cream);break;
        case 1:case 7:
          for(let j=0;j<9;j++){
            c.rotate(TAU/9);c.fillStyle=j%2?mint:'#73b76a';
            c.beginPath();c.ellipse(0,62,18,47,.37,0,TAU);c.fill();
          }
          if(i===1)for(let j=0;j<8;j++){c.rotate(PI/4);disc(36,0,24,cream)}
          disc(0,0,i===1?25:63,lemon);
          if(i===7)for(let j=0;j<8;j++){c.rotate(PI/4);line(0,0,55,0,cream,6)}
          break;
        case 2:
          disc(48,-23,76,lemon);
          for(let j=-1;j<2;j++)line(4,11+j*20,176,-65+j*7,cream,13);
          disc(-38,22,55,cream);disc(-38,22,43,dark);
          line(-72,32,-4,32,orange,12);disc(-55,47,5,lemon);disc(-21,47,5,lemon);break;
        case 3:
          line(0,-14,0,95,cream,11);line(-58,95,0,-12,cream,8);line(56,95,0,-12,cream,8);
          disc(0,-14,17,lemon);
          for(const s of [-1,1])for(let j=0;j<4;j++){
            c.strokeStyle=j%2?mint:cream;c.lineWidth=7;
            c.beginPath();c.arc(0,-14,35+j*22,s*PI/2+.64,s*PI/2+PI-.64);c.stroke();
          }
          break;
        case 11:
          c.rotate(.65);c.scale(1,.79);
          for(let j=0;j<10;j++){
            c.strokeStyle=j%2?lemon:orange;c.lineWidth=5;
            c.beginPath();c.arc(0,0,21+9*j,0,TAU);c.stroke();
          }
          line(-130,0,130,0,swatches[i],27);line(-130,0,130,0,cream,5);break;
        case 4:
          for(const x of [0,25,50])line(x,-77,x,100,lemon,11);
          line(-9,-87,27,-92,cream,7);line(42,-97,75,-82,cream,7);
          disc(-28,19,64,'#ac2726');c.rotate(-.64);
          for(const x of [-39,-30])line(x,-30,x,95,cream,4);break;
        case 5:
          for(let j=0;j<16;j++){
            c.rotate(PI/8);
            line(0,0,0,86+j%3*13,mint,5);disc(0,86+j%3*13,8,lemon);
          }
          disc(0,0,48,orange);disc(0,0,32,dark);break;
        case 6:
          disc(-18,-6,81,orange);
          for(const x of [-82,-64,-46])line(x-58,114,x,42,lemon,8);
          c.fillStyle=cream;c.fill(new Path2D('M105 -97 L25 82 L-24 34 L-44 51 L-63 25 L-48 12 L-107 -43 Z'));break;
        case 9:
          for(const x of [-49,49]){
            disc(x,-3,58,cream);disc(x,-3,44,dark);disc(x,-3,23,orange);
            for(let j=0;j<3;j++)disc(x+Math.sin(j*TAU/3)*28,-3+Math.cos(j*TAU/3)*28,11,cream);
          }
          line(-60,51,60,51,cream,7);break;
        case 10:
          disc(-43,-19,69,lemon);
          for(const [x,y,col] of [[-60,-23,mint],[36,-68,cream],[98,21,orange]]){
            c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+98,114);c.lineTo(x-137,114);c.fill();
          }
      }
      c.restore();
    }
    for(let i=0;i<12;i++){
      const x=i%4*256,y=Math.floor(i/4)*320;
      c.save();c.translate(x,y);
      c.beginPath();c.rect(0,0,256,320);c.clip();pictureOf(i);
      c.fillStyle=cream;c.font=(i%2?'italic bold 60px serif':'900 64px sans-serif');
      c.fillText(titles[i],10,57,235);
      c.fillRect(0,267,256,53);c.fillStyle=dark;c.font='bold 25px sans-serif';c.fillText(captions[i],10,295,234);
      c.restore();
      c.save();c.translate(x,960+Math.floor(i/4)*192);
      c.beginPath();c.rect(0,0,256,192);c.clip();
      c.save();c.translate(44,-19);c.scale(.7,.57);pictureOf(i);c.restore();
      c.fillStyle=swatches[i];c.fillRect(0,0,44,192);c.fillRect(222,0,34,192);
      c.fillStyle=cream;c.font='italic 900 29px sans-serif';c.textAlign='center';c.fillText('Vaporum',128,149);c.restore();
    }
  });
  return {
    postcard(i,x,y,z,w){
      const u=i%4/4;
      faces.label(x,y,z,w,w*.64,960+Math.floor(i/4)*192,192,0,u,u+.25);
    },
    magazine(i,x,y,z){
      const u=i%4/4;
      faces.label(x,y,z,.342,.427,Math.floor(i/4)*320,320,0,u,u+.25);
    },
    mount(){faces.finish('News covers',art)}
  };
}

// A domestic news service on a big colour tube. Keep all pages on
// one texture, changing the crop at the same instant for everyone.
let postPreview=null;
function newsTube(){
  const pages=[
    ['GARDEN','First marmalade on sale',['The garden has sent its first','oranges to the station kitchen.','Try a jar at the coffee counter.']],
    ['SPORT','Tycho win by two runs',['A six into the gallery almost','saved the day for Vaporum.','The return match is on Sunday.']],
    ['TRANSPORT','Extra stop for gardeners',['The first South Ridge local','will call at the new nursery','each morning from Monday.']],
    ['MARE CENTRAL','Late turn at the library',['The library will stay open','until midnight at the request','of the East Works late shift.']],
    ['EAST WORKS','“We only planted one”',['Mint from a single cutting','has taken over a second bed','in the fitters’ winter garden.']]
  ];
  const map=sheet(768,432*pages.length,c=>{
    for(const [i,[section,headline,lines]] of pages.entries()){
      c.save();c.translate(0,i*432);
      c.fillStyle='#102239';c.fillRect(0,0,768,432);
      c.fillStyle='#baf5e3';c.font='italic bold 53px serif';c.fillText('The Vaporum Post',25,66);
      c.fillStyle='#ed7541';c.fillRect(25,87,715,6);
      c.fillStyle='#fec856';c.font='bold 27px monospace';c.fillText('P 10'+(i+1),646,60);
      c.fillText(section,28,139);
      c.font='bold 45px sans-serif';c.fillText(headline,25,199,715);
      c.fillStyle='#f5ecd0';c.font='31px monospace';
      lines.forEach((s,j)=>c.fillText(s,26,252+j*42,716));
      c.fillStyle='#1a6262';c.fillRect(0,368,768,64);
      c.fillStyle='#f9ecc4';c.font='bold 25px monospace';c.fillText('M A R E   V A P O R U M     •     LOCAL EDITION',26,409,710);
      c.fillStyle='#100c291f';for(let j=0;j<432;j+=4)c.fillRect(0,j,768,2);
      c.restore();
    }
  });
  map.repeat.y=1/pages.length;
  const show=i=>{map.offset.y=(pages.length-1-i)/pages.length};
  show(0);
  // In the solo review the reader can linger on an individual page.
  animated.push(t=>show(postPreview??(REDUCED?0:Math.floor((TEST?t:Date.now()/1000)/24)%pages.length)));
  return map;
}

function newsagent(editions){
  kiosk(0xc73725,0x752939);
  shopSign('News','#a22826',c=>{
    c.fillStyle='#ffd453';c.fillRect(17,58,163,131);
    c.fillStyle='#fff0ca';c.fillRect(43,27,178,142);
    c.fillStyle='#972222';c.fillRect(57,42,150,19);c.fillRect(57,73,70,78);
    for(let j=0;j<5;j++)c.fillRect(138,74+j*17,70,8);
  });
  for(const s of [-1,1])box(ivory,0,.46+.096*s,-.033,3.73,.038,.03);
  card(sign('Electronic newspapers','LOCAL    /    EARTH    /    ORBIT','#702032','#ffe2a2',false),0,.46,-.01,2.54,.48);
  // Porcelain case, a dial, illuminated preset keys and a cartridge slot.
  local(-.913,.978,-.454,0,()=>{
    panel(ivory,0,.691,-.247,1.709,1.387,.63,.107);
    panel(0x83533a,0,.836,.079,1.628,1.024,.055,.09);
    panel(ink,0,.836,.11,1.574,.98,.061,.092);
    card(newsTube(),0,.836,.145,1.48,.834).name='Vaporum Post';
    panel(navy,0,.195,.093,1.547,.236,.071,.032);
    for(const x of [-.657,.657]){
      drum(alloy,x,.193,.139,.093,.042,.093,1,PI/2,0,12);
      drum(ink,x,.193,.173,.076,.044,.076,0,PI/2,0,12);
      box(ivory,x,.225,.198,.012,.052,.008,0,0,0,.34);
    }
    for(let i=0;i<6;i++)box([red,gold,teal,bone,ivory,ivory][i],-.491+.095*i,.197,.153,.083,.086,.073,i===1?2:0);
    box(rubber,.322,.205,.135,.426,.081,.02);
    box(red,.322,.202,.191,.344,.05,.16);
    box(ivory,.322,.206,.273,.247,.028,.007);
  });
  // Each printed copy leans against its own rail.
  for(let j=0;j<3;j++){
    const y=1.002+j*.47,z=-.215-j*.153;
    box(sand,.905,y,z-.147,1.711,.044,.412);
    for(let i=0;i<4;i++)local(.296+.406*i,y+.242,z,0,()=>{
      box(bone,0,0,-.045,.35,.438,.087);
      editions.magazine((2-j)*4+i,0,0,.002);
    },-.2);
    box(0xb76736,.905,y+.022,z+.071,1.717,.033,.028);
    box(gold,.905,y+.037,z+.089,1.701,.012,.009);
  }
  for(const s of [-1,1])box(0x90412b,.905+.853*s,1.685,-.497,.038,1.42,.746);
  editions.mount();
}
