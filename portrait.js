(() => {
  const commonJS=typeof module!=='undefined' && module.exports;
  const K=commonJS?require('./model.js'):window.Kiyiz, P=K.parts;
  const ink='#19191c';
  const path=(d,fill=ink,w=0,stroke=ink)=>`<path d="${d}" fill="${fill}"${w?` stroke="${stroke}" stroke-width="${w}"`:''}/>`;
  const line=(d,w=2,c=ink)=>path(d,'none',w,c);
  const lock=d=>path(d,'@hair',2.8);
  const glint=d=>path(d,'@glint');
  function tint(hex,by) {
    return '#'+hex.slice(1).match(/../g).map(x=>{
      const n=parseInt(x,16);
      return Math.round(n+by*(by>0?255-n:n)).toString(16).padStart(2,'0');
    }).join('');
  }
  const parted=lock('M11 60C-3 36 5 2 40 3Q58 0 63 8C79 7 89 25 86 44Q71 41 61 24Q57 42 22 55L24 61Q18 57 11 60Z')+
    glint('M12 37Q20 14 44 15Q27 16 12 37M22 34Q36 20 48 19Q30 21 22 34M63 10Q81 16 82 31Q76 15 63 10');
  const pixie=lock('M12 61Q-1 42 14 23Q6 20 14 17L32 14L29 8Q53 11 58 7Q67 4 73 10Q95 8 91 24Q96 34 83 38L63 29L67 39Q53 38 48 31L43 40L39 36L23 55L24 62Z');
  const braidBack=lock('M5 39Q2 89 -1 96L16 99L35 71L85 96L100 99L87 34Z');
  const curls=lock('M10 62Q-2 62 1 50Q-11 47 -5 35Q-16 23 -2 14Q-5 1 9 2Q15 -12 28 -7Q39 -19 50 -9Q63 -17 72 -5Q88 -8 88 5Q105 9 98 23Q109 37 88 45Q78 50 73 37Q66 43 56 36Q41 45 38 35Q29 47 25 43L24 61Q18 57 10 62Z');
  // Each haircut has a rear silhouette, a hairline and an optional crown. Hats
  // cover the crown, never the braids, and hands always sit in front of them.
  const hairstyles=[
    [P.plaits,parted], [braidBack+P.braids,parted], ['',P.short], ['',pixie+P.fringe],
    [lock('M-4 92Q-6 42 5 28Q15 14 49 14Q77 7 94 34L105 92L73 93L66 77L25 75L28 95Z'),lock('M-3 64C-1 -14 87 -8 95 44L92 48L60 48L55 39L53 49L33 49L24 62Q15 56 8 65L5 89Z')],
    [lock('M9 25Q-7 26 -5 67Q-34 104 -9 125Q-8 153 28 148Q47 141 23 94L60 72Q81 98 82 137Q116 148 108 113Q127 88 101 64Q97 12 62 8Z'),parted],
    ['',lock('M12 60Q-3 37 16 16C34 -7 80 3 85 34L65 30L52 40L44 32L29 46L24 61Z')+P.tie,
      lock('M15 33C-21 49 -31 4 -14 -2Q-15 -22 6 -23C21 -40 49 -13 36 13Z')],
    ['',curls+glint('M4 23Q4 11 15 12Q10 13 4 23M20 6Q26 -3 34 0Q26 1 20 6M73 8Q88 5 88 19Q85 10 73 8Z')],
    ['',lock('M13 60C-4 35 14 5 34 13C55 20 80 0 91 22Q98 34 87 41L80 33Q71 27 56 35Q34 42 30 34L24 61Q20 58 13 60Z')+glint('M20 30Q23 19 39 24Q25 24 20 30M57 24Q70 14 81 21Q77 18 57 24Z')],
    [lock('M10 30Q-6 18 -17 52Q-50 70 -35 123Q-22 145 -2 135Q-17 120 -8 99Q13 90 19 59Z'),parted],
    ['',pixie],['',''],
    [lock('M9 23Q20 5 52 5Q94 6 96 50L108 153Q90 160 70 157L66 85L28 83L24 160Q0 162 -17 151L-4 48Q-3 32 9 23Z')+
      glint('M3 61L-6 135Q-8 139 -7 115ZM92 82L98 141L96 144Z'),
      lock('M8 63C-4 12 25 -6 59 5Q94 5 92 50Q76 43 63 25Q55 48 26 53L23 62Z')+
      glint('M12 40Q20 13 47 15Q26 21 12 40M68 14Q83 18 85 35Q76 18 68 14')],
    ['',lock('M9 61L5 37Q1 20 19 14C37 -3 66 -3 79 10Q94 15 93 33L89 43Q79 35 76 26Q63 47 32 45L24 61Z')+
      glint('M18 24Q32 10 53 12Q32 15 18 24M39 35Q58 27 66 15Q65 28 39 35Z')]
  ];
  const beanie=path('M0 42Q-2 11 20 -1Q53 -17 82 7L93 36Z','@hat',3.7)+line('M12 33Q14 9 33 1M32 29Q33 10 44 0M52 25L53 1M72 25L65 3',2,'@trim')+
    path('M-2 34Q42 17 92 23L96 43Q49 37 3 57Z','@hat',3.6)+line('M7 40L80 32',2,'@trim')+path('M54 27L74 26L75 40L55 41Z','#fff9ec',2)+path('M57 37L63 30L66 33L69 30L72 36Z');
  const bucket=path('M4 33L13 1Q46 -11 80 5L89 34Z','@hat',4)+line('M35 3L28 30M65 4L70 30',2,'@trim')+
    path('M4 27Q55 14 90 27L111 48C80 41 13 47 -13 61Z','@hat',3.7)+line('M-4 53Q46 33 101 43M1 44Q38 29 98 37',1.8,'@trim');
  const headgear=[...P.hats.slice(0,7),beanie,bucket,...P.caps.map(c=>c.svg)];
  const earring={...P.extras,ear:P.ear};
  const hatShades=[ink,ink,'#b42d40','#1c3892','#cd903f','#5b3930','#ddc69d','#8d3526','#195850',...P.caps.map(c=>c.shade)];
  const top=[-8,-58,-68,-10,-10,-41,-17,-11,-10,...P.caps.map(c=>c.top)];
  const hairTop=[0,0,6,-4,0,0,-33,-18,6,0,3,14,0,-4];
  const tuck=lock('M9 32L85 31L84 42L65 36Q45 49 24 53L24 61L12 59Z');
  const fitted=[
    tuck,tuck,
    lock('M10 34H49L33 42L26 60L11 59Z'),
    lock('M8 34L87 26L86 41L77 39L67 45L50 41L39 48L34 44L23 60L10 58Z'),
    lock('M5 27L91 35L92 47H59L55 41L53 48H32L23 62L7 61Z'),
    tuck,tuck,
    lock('M1 35L88 28Q100 45 85 48Q78 44 76 41Q69 49 60 42Q52 52 45 46Q41 54 32 50Q28 62 12 59Q-5 62 1 35Z'),
    lock('M10 32L86 25Q70 46 40 43L29 48L23 60H11Z'),tuck,
    lock('M9 31H88L71 42L67 38L47 46L42 41L25 60L12 58Z'),'',tuck,tuck
  ];
  const lowBun=lock('M12 43C-8 32 -31 53 -21 74Q-26 91 -7 94Q7 100 18 73Z');
  // Shorten flowing plaits below the ears for tilted or enlarged heads.
  const braidFit=[.93,.88,.93,.93,.85,.96,.8,.87,.78,.83,.71,.76];
  const pale=['#fffdf7','#fff9ec','#f7e9cc','#ffb931','#efb445','#b2dcee','#e9dfc8','#ddc69d','#e7dfcf'];
  const palette=a=>{
    let cloth=K.dyes[a.dye]||P.outfits[a.outfit].color;
    if([1,22,27].includes(a.outfit) && a.dye) cloth=tint(cloth,.68);
    if([5,12,18,26,29,30,35].includes(a.outfit) && a.dye===3) cloth=tint(cloth,-.31);
    const hair=K.hairColors[a.hairColor],skin=K.skins[a.skin];
    const hat=K.dyes[a.hatColor]||K.hats[a.hat]||ink;
    const trim=a.hatColor?(a.hat===1||a.hat===5?hat:tint(hat,-.27)):hatShades[a.hat];
    return {skin,shadow:tint(skin,-.14),blush:skin.slice(0,3)+tint(skin,-.23).slice(3),
      hair,glint:tint(hair,.19),cloth,fold:a.dye?tint(cloth,-.25):P.outfits[a.outfit].shade,hat,trim};
  };
  function layers(a, closeup) {
    const b=P.outfits[a.outfit], colors=palette(a);
    const [back,hair,crown='']=hairstyles[a.hair];
    const detail=k=>earring[a[k]]||'';
    const covered=a.hat!==0;
    let rear=back;
    const wrapped=a.hat===6 || a.hat===14;
    if (wrapped) rear=P.scarfBack;
    else if (covered && a.hair===6) rear=lowBun;
    else if (!closeup && a.hair<2) {
      rear=`<g transform="translate(0 74) scale(1 ${braidFit[a.outfit]??.89}) translate(0 -74)">${back}</g>`;
    }
    const front=wrapped?tuck:covered?fitted[a.hair]:hair;
    const cap=a.hat===3 && !closeup && b.mirror?P.reverseCap:headgear[a.hat];
    const hat=cap+(wrapped?P.scarfFront:'');
    let head=rear+(!covered?crown:'')+P.head+front+P.faces[a.face]+detail('cheeks')+detail('beard')+hat+detail('eyes')+detail('ears');
    if(a.ink) {
      Object.assign(colors,{skin:'#fff',shadow:'#fff',hair:'#000',glint:'#fff',blush:'#fff',hat:[1,5,6,14].includes(a.hat)?'#fff':'#000',trim:wrapped?'#fff':'#000'});
      head=head.replace(/#[\da-f]{6}/gi,c=>pale.includes(c)?'#fff':'#000');
    }
    const body=a.ink?b.inkbase:b.base, hands=a.ink?b.inkover:b.over;
    const assembled=closeup?head:`<g${b.mirror?' transform="translate(96 0) scale(-1 1)"':''}>${body}<g transform="${b.pose||'translate(0 0)'}">${head}</g>${hands}</g>`;
    return assembled.replace(/@(\w+)/g,(_,key)=>colors[key]);
  }
  const svg=(box,content,size=512)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${box}" stroke-linejoin="round" stroke-linecap="round">${content}</svg>`;
  function artwork(a,mode='canvas',{size=512,background=K.backgrounds[a.bg]}={}) {
    const zoom=mode==='head';
    let y=a.hat?top[a.hat]:hairTop[a.hair];
    if(!zoom && [4,10].includes(a.outfit)) y-=8;
    const body=layers(a,zoom);
    if (zoom) {
      const side= Math.max(135,125-y);
      return svg(`${48-side/2} ${y-7} ${side} ${side}`,body);
    }
    if(mode==='tile') {
      const side= Math.max(282,260-y);
      return svg(`${48-side/2} ${249-side} ${side} ${side}`,body);
    }
    const scale=Math.min(1.39,398/(245-y));
    const transform=`translate(256 ${435-scale*245}) scale(${scale}) translate(-48 0)`;
    const backdrop=background?`<rect width="512" height="512" fill="${background}"/>`:'';
    const credit='<title>Kykenchiki</title><desc>Characters of Kyrgyzstan with CC0 Open Peeps elements by Pablo Stanley.</desc>';
    return svg('0 0 512 512',credit+backdrop+`<g transform="${transform}">${body}</g>`,size);
  }
  Object.assign(K,{artwork,palette});
  if(commonJS) module.exports=K;
})();
