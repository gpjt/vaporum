// The same departures as the concourse board, on a green phosphor tube.
function informationTerminal(){
  const screen=sheet(640,398,(c,w,h)=>{
    c.fillStyle='#153737'; c.fillRect(0,0,w,h);
    c.font='bold 27px monospace'; c.fillStyle=c.shadowColor='#adffbf';
    c.shadowBlur=5;
    const rows=['VAPORUM   /   PASSENGER ENQUIRIES',
      '----------------------------------',
      ' DEPARTURES                  14 32','',
      ' 14 36   MARE CENTRAL   02   BOARD',
      ' 14 48   SHUTTLE APRON  01',
      ' 15 12   EAST WORKS     04',
      ' 15 25   SOUTH RIDGE    03','',
      ' ROUTE > ▉'];
    rows.forEach((row,i)=>c.fillText(row,39,45+i*34));
    c.shadowBlur=0; c.fillStyle='#11373255';
    for(let i=0;i<h;i+=4)c.fillRect(0,i,w,1);
  });
  local(4.80,5.035,17.82,-1.32,()=>{
    shadow(0,0,1.06,.87,.003);
    box(rubber,0,.032,0,.40,.064,.33);
    panel(ivory,0,.283,0,.566,.47,.451,.084);
    panel(sand,0,.29,.232,.515,.402,.02,.068);
    panel(ink,0,.31,.248,.476,.32,.034,.057);
    panel(0x153737,0,.31,.268,.428,.27,.013,.042,2);
    card(screen,0,.31,.276,.40,.249);
    for(const x of [-.284,.284])for(let i=0;i<9;i++)
      box(rubber,x,.36,i*.024-.16,.003,.121,.011);
    for(const x of [-.198,-.15])drum(ink,x,.117,.252,.016,.026,.016,0,PI/2);
    box(teal,.135,.117,.245,.111,.022,.01);
    box(gold,.215,.117,.247,.023,.013,.01,2);
  });
  // A sloped keyboard with a separate number pad, deep double-colour
  // keycaps, a long space bar and a bank of amber function keys.
  local(4.32,5.035,17.88,-1.47,()=>{
    shadow(0,0,.77,.39,.002);
    box(rubber,0,.011,0,.425,.022,.16);
    box(sand,0,.018,-.044,.435,.036,.075);
    local(0,.036,0,0,()=>{
      panel(sand,0,0,0,.456,.039,.19,.014);
      box(ink,0,.021,0,.425,.009,.155);
      // Print all the legends on a single transparent sheet at key height.
      const legends=sheet(880,320,c=>{
        c.textAlign='center'; c.textBaseline='middle';
        function key(x,row,n,colour,label=''){
          const z=(row-2.5)*.024, w=n*.022-.002;
          box(0x56372b,x,.031,z,w,.012,.022);
          box(colour,x,.038,z,w-.003,.009,.018);
          c.fillStyle=colour===bone || colour===ivory || colour===gold?'#42292b':'#fff4d6';
          c.font=label.length>1?'bold 13px monospace':'bold 19px monospace';
          c.fillText(label,440+x*2000,160+z*2000,(w-.006)*2000);
        }
        const main=-.054;
        const rows=['1234567890-+=','QWERTYUIOP[]',"ASDFGHJKL;:",'ZXCVBNM,./'];
        for(const [j,row] of rows.entries()){
          const width=(15-row.length)/2, end=(row.length+width)*.011;
          for(let i=0;i<row.length;i++)key(main+(i-(row.length-1)/2)*.022,j+1,1,bone,row[i]);
          key(main-end,j+1,width,0xa4846d,['ESC','TAB','CTRL','SHIFT'][j]);
          key(main+end,j+1,width,j===2?red:0xa4846d,['←','DEL','RETURN','SHIFT'][j]);
        }
        key(main,5,8,ivory);
        for(const s of [-1,1])for(let i=0;i<2;i++)key(main+s*(.105+i*.036),5,1.5,0xa4846d);
        for(let i=0;i<12;i++)key(main+(i-5.5)*.026,0,1,i===0?red:i<5?gold:teal,i?'F'+i:'BRK');
        for(let j=1;j<=5;j++)for(let i=0;i<3;i++)
          key(.137+i*.022,j,1,j===1?gold:j===5?teal:ivory,'-+×7894561230.='[(j-1)*3+i]);
      });
      card(legends,0,.043,0,.44,.16,0,-PI/2,true);
    },.135);
  });
}
