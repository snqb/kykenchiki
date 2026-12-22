// Additional Kykenchiki vector layers. Coordinates follow the same head and wrist anchors as parts.js.
(() => {
  const commonJS=typeof module!=='undefined' && module.exports;
  const P=commonJS?require('./parts.js'):window.KiyizParts;
  const black='#19191c',white='#fffdf7',gold='#ffb931',red='#ee5136',teal='#108674',blue='#2b59c3';
  const cloth='@cloth',fold='@fold';
  const p=(d,c=black,w=0,stroke=black)=>`<path d="${d}" fill="${c}"${w?` stroke="${stroke}" stroke-width="${w}"`:''}/>`;
  const l=(d,w=2,c=black)=>p(d,'none',w,c);
  const dot=(x,y,r,c=black,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${w?` stroke="${black}" stroke-width="${w}"`:''}/>`;
  const at=(x,y,s,r=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const bloom=(petals,center)=>repeat(6,i=>at(0,0,p('M0 0C-9 -7 -1 -15 2 -9Q5 -6 0 0',petals),i*60))+dot(0,0,3,center);
  const leaf=p('M0 0C-16 -2 -14 -14 -16 -18Q1 -15 0 0M4 0Q3 -11 18 -16Q16 -6 4 0',teal);
  const diamond=(a,b)=>p('M0 -10L9 0L0 10L-9 0Z',a)+p('M0 -5L4 0L0 5L-4 0Z',b);
  const scroll=p('M-1 15C7 0 -16 1 -10 -10C-5 -19 5 -10 0 -6Q-7 -11 -7 -6C-6 -1 3 -1 3 6Q4 1 10 -1C16 -4 9 -12 8 -5Q4 -9 8 -13C17 -17 21 -1 11 3Q4 7 4 15Z',gold);
  const stitches=(x,y,n,spacing,angle,motif,scale)=>repeat(n,i=>at(x+i*spacing,y,motif,angle,scale));
  // Embroidered caps: floral, Chust-style pepper motifs, four panels, geometric bands and velvet.
  const crown=p('M3 42L6 9Q43 -5 85 8L91 37Q46 32 3 42Z','@hat',3.7)+p('M7 11L27 5L21 38L5 40Z','@trim');
  const rim=p('M3 35Q50 26 92 32L93 42Q50 38 3 48Z','@trim',2.8)+l('M7 41Q42 34 88 37',1.8,white);
  const pepper=p('M-6 10C-9 -2 -1 -12 7 -10Q0 -5 6 1C9 10 -2 13 -3 6C-4 3 1 3 2 6Q2 1 -2 1Q-6 2 -6 10Z',white);
  const curve=p('M1 40C2 14 10 0 44 -1Q86 -2 91 36Z','@hat',3.8)+l('M8 29Q34 20 87 24',2.5,'@trim');
  P.caps=[
    {color:'#912d55',shade:'#572338',top:-6,svg:crown+at(24,23,bloom(gold,red),-7,.91)+at(49,18,bloom(white,gold),0,1.12)+at(76,20,bloom(red,white),0,.9)+rim},
    {color:'#232531',shade:'#111219',top:-10,svg:p('M3 38L5 10L24 -2L80 3L89 10L92 37Z','@hat',3.9)+l('M6 11L28 8L86 11M28 9L27 37',1.6,white)+at(16,22,pepper,-6,.89)+at(43,20,pepper,10,.94)+at(73,21,pepper,14,.86)+rim},
    {color:'#126450',shade:'#234539',top:-10,svg:crown+at(22,23,diamond(gold,red),-10,.96)+at(46,18,bloom(red,gold))+at(70,19,diamond(white,red))+rim+stitches(13,41,6,14,-5,diamond(gold,black),.28)},
    {color:'#b93738',shade:'#71242f',top:-7,svg:crown+l('M9 13L45 7L84 11M7 32L45 27L87 29',1.9,white)+at(11,24,stitches(0,0,5,17,0,diamond(gold,teal),.84),-4)+rim},
    {color:'#166f60',shade:'#155449',top:-9,svg:curve+at(47,18,scroll,0,.83)+at(20,21,scroll,-20,.55)+at(72,20,scroll,15,.55)+rim},
    // Layered elechek with a woven band, and a velvet tebetey with a fur brim.
    {color:'#fff9ec',shade:'#ddc69d',top:-54,svg:
      p('M-10 60Q-30 47 -19 16Q-27 3 -21 -11L-22 -31C-17 -54 88 -58 101 -35L102 -16Q108 -4 102 9Q109 24 97 40L89 51Q75 29 31 45L18 64L7 86L-9 91Z','@hat',3.6)+
      p('M-19 -19Q22 -36 102 -26L104 -10Q52 -20 -19 -3Z','#963138',2.6)+
      at(-10,-12,stitches(0,0,7,17,0,diamond(gold,black),.57),-4)+
      l('M-10 -33Q34 -47 76 -40M-18 5Q53 -7 101 0M-18 16Q33 31 101 9M-12 34Q25 28 48 23M17 44Q65 19 94 31',2.3)+
      p('M-18 21Q17 30 34 27Q3 38 -11 65ZM-14 -26Q22 -37 54 -33Q30 -32 -14 -21M47 20Q86 8 99 9L90 14Z','@trim')+
      at(1,-9,diamond(white,red),0,1.17)+l('M-2 1L-7 44M4 1L0 37',2)+repeat(4,i=>dot(-3-i,8+10*i,3.2,gold,1.6))+dot(-7,49,5,red,2)},
    {color:'#ba383a',shade:'#732839',top:-33,svg:
      p('M3 28Q5 1 15 -7L45 -27Q75 -24 89 16L90 42Z','@hat',3.7)+
      p('M42 -23Q19 -6 25 16L4 20Q7 -9 42 -23','@trim')+l('M49 -22Q60 -8 61 10',2.5,gold)+
      p('M-5 20Q-2 9 11 11Q18 1 34 6Q48 -1 62 5Q84 -2 93 9Q107 20 95 42Q72 36 49 43Q15 42 0 56Q-11 50 -7 35Q-13 29 -5 20Z','#32282a',4)+
      l('M-2 28Q-1 20 8 20M17 17Q21 12 32 14M66 12Q81 9 87 16M37 38L45 34',2.4,'#715046')}
  ];
  P.faces.push(
    l('M35 54Q45 46 54 52M70 50Q79 46 84 52',2.5)+p('M37 60Q47 67 54 58Q50 70 42 67L37 63L42 64ZM70 59Q77 64 84 58L80 67Q72 68 70 59')+l('M42 65L38 64M79 65L83 63M62 63Q72 72 63 74L59 73M52 84Q60 93 71 83',2.9),
    l('M37 52Q44 48 53 51M69 51Q76 46 83 52M40 64Q48 57 54 65M69 62L80 61L85 57M62 65Q71 71 65 74L61 74',2.6)+dot(48,64,3)+dot(76,64,3)+p('M49 83Q65 87 76 81Q72 100 54 91Z')+p('M53 85Q65 88 72 84Q65 90 55 88Z',white),
    p('M37 53Q45 45 57 51L54 55Q43 52 37 55M70 49Q82 46 85 53L71 54Z')+dot(49,64,3.2)+dot(76,63,3.1)+l('M62 62Q64 67 69 71Q68 76 60 74M50 84Q59 93 74 83M48 86L51 82',2.7),
    l('M37 53Q45 47 55 51M70 51Q79 45 84 52M36 60Q40 64 44 62Q51 59 56 64M70 62Q77 59 82 61L85 58M62 63Q70 71 64 74L60 73M50 82Q62 94 73 82',2.6)+dot(49,64,2.9)+dot(77,63,2.7),
    p('M36 56Q42 47 57 51L59 55Q48 52 36 56M70 51Q81 45 85 54L70 55Z')+l('M40 64Q48 59 55 63M71 62Q78 59 83 62M62 63L68 71Q67 75 60 74M53 85Q61 87 72 82M75 82L72 80',2.6)+dot(51,64,3.1)+dot(79,63,2.8),
    l('M36 54Q43 47 54 50M70 50Q79 45 84 51M40 64Q47 55 55 63M71 62Q77 55 83 62M62 63Q73 73 61 73',3)+p('M47 80Q60 85 76 79Q73 95 62 94Q52 93 47 80Z')+p('M52 84Q63 86 72 83Q65 91 52 84',white),
    p('M36 51Q43 47 55 51L57 54Q47 51 37 54M69 53Q78 45 84 51L83 53Q79 50 69 54')+l('M40 62Q46 59 54 63M71 63Q76 60 83 60M61 62Q70 72 64 73L60 73M53 84Q64 89 72 84',2.7)+dot(45,63,3.1)+dot(74,63,2.9)
  );
  const neck=p('M29 79Q35 101 14 108Q31 136 60 134L82 109L65 100L64 85Z','@skin',3.4)+p('M29 90Q56 106 68 97L64 107Q39 107 29 90','@shadow');
  const shoulders=[
    'M-54 232Q-65 225 -60 197C-57 155 -51 132 -19 121Q6 110 27 104L73 103Q108 110 132 133Q150 155 154 215Q157 236 139 238C97 245 -33 245 -54 232Z',
    'M-64 222C-60 173 -60 134 -19 122L16 107L75 102C113 116 145 121 151 153Q163 208 155 230Q149 242 79 241C41 243 -11 243 -45 237Q-65 235 -64 222Z',
    'M-48 235C-66 232 -58 214 -60 195Q-67 180 -56 164Q-55 139 -36 128Q-7 114 24 105L73 101Q121 114 135 136Q149 144 147 165Q166 179 155 205Q165 231 144 236Q50 248 -48 235Z'
  ];
  const body=shape=>p(shoulders[shape],cloth,4)+p('M-29 172Q-12 189 -19 219L-7 237L-28 236Q-19 220 -29 172M118 155Q109 190 117 237L138 235Q120 226 122 208L130 212Q117 186 118 155',fold)+l('M-18 239Q-13 219 -19 180M115 239Q115 205 120 170',3)+p('M-50 184L-41 167L-44 178L-32 174ZM143 167Q142 187 130 197Q147 187 143 167M-42 226Q-41 213 -47 208Q-38 211 -34 231');
  const crew=neck+p('M8 110L19 102Q49 137 76 105L85 111C77 149 23 142 8 110Z',fold,3);
  const tee=p('M1 110Q51 94 95 111L76 240H17Z',white,2.8)+neck;
  const openShirt=tee+p('M-9 116L15 100L48 137L59 241L19 240L11 166L-3 152L9 140ZM108 117L81 99L55 136L60 241L86 240L92 168L116 149L102 140Z',cloth,3.1)+l('M17 107L42 144L52 239M82 105L62 147L65 238',2.1,fold);
  const buttons=repeat(4,i=>dot(55,158+i*22,2.7,white,1.5));
  const pocket=p('M75 162H108L106 193L89 201L74 191Z',fold,2.6)+l('M77 168L105 168',2,white)+dot(91,174,2.2,gold);
  // Preserve light silhouettes against the inked fabric, including handheld objects.
  const paper=new Set([white,gold,'#f5dfbe','#fff9ec','#ae4433','#e57f36','#de9650','#77a842','#b32534','#639a94','#ee5b48']);
  function ink(s, dark=false) {
    const mono=s.replace(/@(skin|shadow)/g,'#fff').replace(/@(cloth|fold)/g,dark?'#000':'#fff');
    return mono.replace(/#[0-9a-f]{6}/gi,c=>paper.has(c)?'#fff':'#000');
  }
  function add(color,shade,base,over='',mirror=false,pose='') {
    // Reverse light ornament and lettering on dark fabric in the ink edition.
    const dark=[12,15,18,20,24,26,29,30,35,38,39].includes(P.outfits.length);
    P.outfits.push({color,shade,base,over,mirror,pose,inkbase:ink(base,dark),inkover:ink(over)});
  }
  const relaxed=P.outfits[3].over;
  const hold=p('M112 223C106 214 104 202 97 197Q79 193 76 186Q75 181 82 182L89 183L75 174Q70 168 76 166L95 174L83 162Q80 157 85 155Q99 161 107 172L107 155Q111 148 115 155Q122 165 121 182L137 211Z','@skin',3.2)+l('M89 183L98 187M95 174L102 180M108 172L111 177',1.9)+p('M94 212L124 191Q151 206 149 222Q147 237 107 239Z',cloth,3.5)+l('M98 218L127 197',2.7,fold);
  // 12. Atlas tunic with staggered edges and a narrow placket.
  const ikat=p('M0 -23L3 -11L7 -14L8 -5L12 -7L12 7L9 5L6 16L4 12L0 24L-3 11L-7 15L-8 6L-12 9L-11 -7L-7 -4L-5 -16L-2 -11Z',gold)+at(0,0,diamond(white,teal),0,.96);
  add('#ba3659','#81213f',body(2)+repeat(7,i=>repeat(2,j=>at(-40+i*29,161+((i%2)*10)+j*43,ikat,0,.96)))+crew+p('M42 136L59 134L65 189L55 204L46 193Z',teal,2.5)+l('M50 138L55 191',3,gold)+dot(53,157,4,white,1.6),'',true);
  // 13. Striped robe over an open white collar.
  add('#305891','#1c3658',body(1)+repeat(11,i=>l(`M${i*18-43} ${i===0||i===10?150:134}L${i*18-47} 232`,2.8,i%2?gold:teal))+tee+p('M6 106Q8 137 46 170L53 240H66L72 168Q95 130 89 105L79 103Q80 124 58 151Q26 132 19 102Z',black,3)+l('M13 110Q17 142 52 163L60 237M85 108Q84 133 63 161',2.8,gold),relaxed);
  // 14. Denim jacket, striped knit and a mustard-yellow satchel.
  add('#417fa3','#22556d',body(0)+tee+repeat(6,i=>l(`M19 ${144+i*16}h59`,5,blue))+p('M3 108L25 133L21 241L-19 237L-15 147ZM97 109L80 131L73 241L114 239L118 155Z',cloth,2.9)+p('M-3 115L16 101L30 128L13 156L8 137ZM109 116L82 102L73 128L88 153L96 135Z',cloth,2.9)+pocket,
    l('M-21 126Q41 200 121 235',16)+l('M-21 126Q41 200 121 235',10,gold)+p('M65 241Q63 215 86 196L143 212Q158 221 146 236Z',gold,3.3)+l('M84 205L137 219',2.4)+dot(107,223,5,white,2.3),true,'translate(-4 2) rotate(-3)');
  // 15. Checked overshirt, notebook tucked under one arm.
  const plaid=repeat(6,i=>l(`M${i*31-29} 136l-3 88`,6,fold))+repeat(4,i=>l(`M-49 ${155+i*21}q95 12 191 -2`,1.9,white));
  const notebook=(c,pattern)=>at(71,179,p('M-30 -41H25Q33 -41 33 -33V47Q32 53 24 53H-31Z',c,3.2)+p('M-31 -35H29V-40H-31Z',white,1.8)+l('M-23 -32V50',2.4)+pattern,12);
  add('#287565','#144939',body(1)+plaid+openShirt,notebook('#ae4433',at(2,-11,diamond(gold,white)))+hold,true);
  // 16. High collar, knotted fastenings and an embroidered flowering branch.
  const branch=l('M65 230Q83 226 88 185Q88 175 106 167M81 212L70 194M90 194L111 189',2.6,black)+at(85,207,leaf,-12,.63)+at(106,165,bloom(white,red),0,1.05)+at(70,193,bloom(gold,red),0,.86)+at(106,190,bloom(white,red),0,.65);
  add('#e05e65','#a83450',body(0)+neck+p('M8 112L17 92Q52 119 83 95L91 113L70 127Q88 131 116 155L108 162L51 128Z',teal,3.1)+l('M16 112Q49 133 79 110M58 126Q99 145 110 159',1.9,gold)+repeat(3,i=>at(53+i*20,126+i*9,l('M0 0C-15 -9 -12 6 0 0C13 -7 12 8 0 0',2.8)+dot(0,0,3,gold,1.5),-56))+branch+p('M-50 180L-22 190L-23 202L-55 194ZM127 186L147 171L150 181L126 198Z',teal,2.3));
  // 17. Woven waistcoat with diamond edging.
  add('#b76029','#863826',body(1).replaceAll(cloth,white).replaceAll(fold,'#f5dfbe')+neck+p('M-29 124L14 101Q29 135 51 157L84 104L123 122Q106 176 116 237Q58 244 -18 239Q-8 181 -29 124Z',cloth,3.4)+l('M5 108Q20 148 44 165V237M93 109L61 160L62 237',5,fold)+repeat(4,i=>at(31,166+19*i,diamond(gold,red),0,.78)+at(77,166+19*i,diamond(white,teal),0,.76))+buttons,relaxed,true);
  // 18. Velvet waistcoat with curved embroidery and a silver fastening.
  const clasp=at(52,168,diamond(white,teal),0,1.5)+l('M44 181V194M52 185V200M60 181V194',2.3)+[44,52,60].map(x=>dot(x,x===52?201:195,3.6,white,1.6)).join('');
  add('#3c4586','#212960',body(2).replaceAll(cloth,white).replaceAll(fold,'#f5dfbe')+neck+p('M-23 120L8 104Q21 143 52 156Q83 135 87 102L119 118Q99 178 116 238Q52 245 -19 238Q-5 166 -23 120Z',cloth,3.6)+l('M4 110Q13 141 45 159L48 240M93 109Q84 143 61 159L57 240',2.9,gold)+repeat(3,i=>at(19,159+i*30,scroll,0,.97)+at(84,159+i*30,scroll,172,.97))+clasp,'',true);
  // 19. An everyday coat, wool scarf and turned-back lapels.
  const scarf=p('M-3 110Q11 82 26 92Q49 113 79 103Q103 95 112 119L85 135L98 219L69 222L61 142Q24 141 -3 110Z',red,3.4)+l('M4 101Q53 152 105 109M68 144L85 217',3,gold)+l('M14 99Q49 128 88 108M71 222L73 230M80 222L81 230M87 222L89 229M95 220L98 228',2.2);
  add('#36515e','#22323e',body(1)+openShirt+buttons+scarf,'',true);
  // 20. Lilac pullover, sketchbook and pencils.
  const pencil=p('M-4 0V-44L0 -57L4 -44V0Z',gold,2.4)+p('M-2 -50L0 -57L3 -50Z')+l('M-3 -44H3',1.9);
  add('#aa8acd','#725799',body(2)+crew+l('M-50 172Q39 209 143 165M-52 183Q39 220 146 175',4.1,white),at(77,166,pencil,18)+at(84,168,pencil,28)+notebook('#e57f36',at(3,-6,bloom(white,gold)))+hold,false,'translate(2 -1) rotate(3)');
  // 21. Tea glass and saucer resting on a palm.
  const glass=p('M38 132Q49 159 38 171Q32 185 42 189H75Q86 180 76 167Q67 152 79 132Z',white,3.1)+p('M44 144H72Q66 159 75 172Q80 185 68 185H46Q36 184 45 167Q50 153 44 144Z','#a53623')+l('M42 136H75M49 178L61 179',2.3,gold)+p('M14 186Q55 194 103 186L86 199H27Z',white,3.2)+l('M26 192Q53 198 93 192',2,blue);
  const palm=p('M-6 212L13 190Q14 181 22 179Q30 180 26 187L24 193Q60 201 83 196Q95 196 90 202Q80 212 61 216L24 223Z','@skin',3.4)+l('M61 206Q76 207 85 202M15 199L30 208',2.1)+p('M-57 201Q-32 198 -4 190L24 224Q-5 243 -41 237Q-67 233 -57 201Z',cloth,3.7)+l('M-14 193L11 229',3,fold);
  add('#58806b','#264d44',body(1)+openShirt+pocket,glass+palm);
  // 22. Cross-stitch panels, gathered sleeves and coral beads.
  const stitch=at(0,0,diamond(red,white),0,.95)+l('M-8 -9L-5 -6M8 -9L5 -6M-8 9L-5 6M8 9L5 6',1.9);
  add(white,'#e7dfcf',body(2)+neck+[-38,36,65,136].map(x=>repeat(5,i=>at(x,145+i*19,stitch,0,.94))).join('')+l('M22 144V238M80 144V238M-22 141V229M119 146V229',2.6,red)+repeat(2,row=>repeat(17,i=>dot(7+5*i,109+(row*13+27)*Math.sin(Math.PI*i/16),3.5,red,1.1))),'',true);
  // 23. Photographer in a colour-blocked windbreaker.
  const camera=at(52,194,p('M-44 -19Q-44 -26 -38 -26H-23L-16 -36H11L17 -26H39Q45 -26 45 -20V21Q45 27 39 27H-38Q-44 27 -44 21Z','#42434b',3.8)+p('M-42 -12H44V19H-42Z')+dot(0,0,23,white,3)+dot(0,0,18,'#394154',3)+dot(0,0,12,black)+dot(-4,-5,4,white)+dot(29,-18,3,red)+l('M-34 -19H-24M-7 -31H6',3,white),-5);
  add('#f28d36','#c8442e',body(1)+crew+p('M-51 150Q-15 166 51 167Q113 168 146 142L151 164Q81 204 -57 172Z',white,2.8)+l('M21 110L35 239M83 110L77 240',3,fold)+l('M-2 121L18 192M109 120L88 188',9)+l('M-2 121L18 192M109 120L88 188',2,white),camera,true);

  // 24. Issyk-Kul at sunset, printed on a raglan sweatshirt.
  const peaks=p('M-49 13L-24 -12L-16 -7L-3 -23L13 -7L23 -13L49 13Z',white,2.4)+
    p('M-40 11L-23 -5L-24 1L-13 -3L-4 -16L-6 -3L2 -7L8 3L22 -5L20 1L31 1L43 12Z','#2b599a');
  const lake=dot(66,171,21,gold)+at(51,181,peaks)+
    l('M1 197H103M17 206L44 206M53 206H88M30 214H67',3,white)+
    l('M10 160Q15 159 19 164Q22 158 27 157M20 151L26 154L31 149',2.1,white);
  add('#168285','#13545e',body(0)+crew+l('M7 111Q-6 148 -44 159M85 110Q95 134 140 150',4,white)+lake,'',true);
  // 25. Karakol ski jacket and goggles resting on the padded collar.
  const goggles=at(53,145,p('M-58 -13Q-13 -26 53 -15Q64 -15 61 -1L54 17Q50 23 25 22L8 11Q2 6 -6 12L-20 22Q-50 24 -53 14Z',black,3)+
    p('M-50 -9Q0 -19 54 -10L48 13Q45 17 28 16L10 5Q3 1 -4 4L-22 16L-44 14Z','#5faec7',2.4,white)+
    p('M-38 -10L-23 -12L-38 13H-44ZM-16 -12L-11 -12L-25 12L-31 14ZM29 -11H39L25 9L19 5Z',white),-6);
  add('#f0682c','#b43422',body(1)+neck+p('M-53 158Q54 225 147 151L155 194Q60 242 -60 194Z','#283b59',3.2)+
    p('M-20 134Q-28 113 12 96Q62 132 86 99Q116 103 125 125L104 148L-6 156Z',fold,3.2)+
    l('M50 149L56 239',7)+l('M50 149L56 239',2,white)+l('M75 181L94 173M-11 174L13 183',3.4,white)+goggles);
  // 26. Embroidered outer coat, a triangular tumar and its hanging silver discs.
  const horn=p('M1 16Q-1 4 -12 3C-28 2 -25 -19 -12 -15Q-3 -12 -10 -6Q-14 -4 -15 -9Q-23 -4 -10 -2Q-2 -1 1 4Q4 -3 13 -3C24 -5 17 -13 16 -8C15 -1 4 -8 10 -14C19 -23 34 -4 18 3Q7 4 5 16Z',gold);
  const tumar=p('M49 137L68 160L32 160Z',white,2.8)+p('M49 146L56 156H43Z',red)+
    repeat(5,i=>l(`M${36+i*7} 161v${i%2?13:8}`,1.9)+dot(36+i*7,i%2?177:172,3.3,white,1.6));
  const borders=repeat(4,i=>at(6,142+26*i,horn,-10,.64)+at(96,142+26*i,horn,12,.64));
  add('#942341','#621b37',body(2)+neck+p('M16 105Q38 138 79 105L66 241H36Z','#28324b',2.9)+
    l('M12 108L30 238M84 108L72 238M19 105L49 139L79 104',3,gold)+borders+tumar);
  // 27. A circular tunduk print, with two intersecting sets of roof poles.
  const tunduk=dot(0,0,28,red)+dot(0,0,21,gold)+dot(0,0,18,red)+
    repeat(3,i=>l(`M${-16+i*5} ${-9-i*4}Q-3 3 ${10+i*4} ${16-5*i}M${6+5*i} ${-17+i*4}Q3 3 ${-18+i*4} ${6+i*5}`,2,gold))+
    repeat(40,i=>at(0,0,p('M-1.65 -26L0 -36L1.65 -26Z',red),i*9));
  add(white,'#e6dfcd',body(1)+crew+at(49,186,tunduk,0,1.12)+l('M-42 142L-11 124M106 125L136 144',4.6,red)+
    l('M-47 150L-10 129M105 130L142 153',2.1,red),'',false,'translate(-3 3) rotate(-3)');
  // 28. Rolled shyrdak: contrasting ram's horns and a felt spiral at the cut edge.
  const felt=at(75,173,p('M-29 -45H32V56Q31 66 -29 57Z',teal,3.2)+
    p('M-20 -44H23V56H-20Z','#aa2844',2.3)+l('M-25 -40V50M27 -39V50',2.4,white)+
    at(0,-10,horn,0,.86)+at(3,14,horn,180,.86)+at(0,38,horn,0,.82)+
    p('M-29 -45C-31 -63 33 -61 32 -45C32 -30 -27 -29 -29 -45Z',white,3.2)+
    l('M-27 -44C-14 -53 30 -51 20 -44C13 -39 -14 -39 -12 -44Q-10 -47 7 -45',2.4),14);
  add('#8163a0','#54387a',body(0)+crew+l('M-1 121Q45 183 90 123',3.8,gold)+
    at(6,147,bloom(white,red))+at(23,158,bloom(gold,red),0,.75),felt+hold,true);
  // 29. Kok boru jersey, number seven, with a small embroidered crest.
  const jersey=p('M-52 146L13 111L50 135L85 110L144 146L151 169L95 146L53 169L6 144L-57 168Z','#d9362b',2.7)+
    l('M-55 167L6 143L53 168L95 145L148 166',4,gold)+
    p('M23 171H80V183Q54 209 56 232H35Q38 205 58 186H23Z',white,2.5)+
    at(96,172,horn,0,.44)+l('M-54 182L-26 170M130 176L151 186',4,white);
  add('#263d76','#162343',body(1)+jersey+crew);
  // 30. Green velvet, pale sleeves and two strands of coral.
  const coral=repeat(2,j=>repeat(15,i=>dot(13+i*5.6,125+(31+j*12)*Math.sin(Math.PI*i/14),4,'#ee5b48',1.4)));
  const ivoryBody=shape=>body(shape).replaceAll(cloth,white).replaceAll(fold,'#f5dfbe');
  add('#116c5d','#194545',ivoryBody(2)+neck+p('M-31 124L11 105L53 145L87 103L131 130Q100 182 122 238L-19 239Q-8 180 -31 124Z',cloth,3.1)+
    l('M-20 123Q-1 168 -10 235M121 126Q102 177 111 235M50 148V240M57 148V240',2.6,gold)+
    repeat(2,i=>at(20,186+32*i,horn,-8,.9)+at(84,186+32*i,horn,8,.9))+coral,'',true);
  // 31. A fisherman's catch, striped knit and a yellow raincoat.
  const fish=at(54,181,p('M-57 0C-43 -20 -10 -28 35 -8L62 -25Q55 -5 66 11L34 5C4 21 -34 27 -57 0Z','#639a94',3.2)+
    p('M-49 2Q-20 8 36 -4Q-13 31 -49 2Z',white)+p('M-15 -18L9 -30L18 -13ZM-16 -1L3 -4L-4 9Z','#d76032',2.3)+
    dot(-40,-4,4.6,white,1.7)+dot(-41,-4,2.4)+l('M-28 -13Q-20 -2 -27 13M-53 2L-43 3M10 -10Q16 -5 10 0M20 -9Q26 -5 20 -1',2.1),-4);
  add('#eaae32','#c86521',body(1)+tee+repeat(7,i=>l(`M16 ${136+i*16}h62`,5,blue))+
    p('M-11 119L15 100L39 241H-12L-16 159L-5 149L-16 138L0 133ZM107 115L82 100L64 241H112L117 159L102 146L116 134L102 128Z',cloth,3.1)+
    l('M-12 134L8 174M118 135L96 179',3.8,white),fish+palm,true);
  // 32. Laptop with mountain and tulip stickers, tucked under one arm.
  const laptop=at(70,184,p('M-51 -38Q-52 -46 -42 -46H49Q56 -46 56 -36V42Q56 48 47 48H-43Q-51 48 -51 40Z','#f5dfbe',3.6)+
    l('M-46 42H50',2.2)+dot(-25,-21,15,blue,2.1)+at(-25,-20,peaks,0,.29)+
    at(-2,7,bloom(red,gold),-14,.8)+at(-24,21,diamond(teal,white),11,.83),-9);
  add('#d08745','#975338',body(0)+openShirt+buttons+at(-12,158,diamond(white,blue),13,.97),laptop+hold);
  // 33. Forestry uniform and binoculars with reflected highlights.
  const tree=p('M0 -14L-8 -2H-4L-12 9H-2V14H2V9H12L4 -2H8Z',white);
  const barrel=p('M-11 -22H11L15 3L19 16V23H-19V13L-13 0Z','#394445',3)+
    p('M-11 -29H11V-20H-11Z',black,2)+dot(0,19,18,black,2.1)+dot(0,19,13,'#456580',2,white)+l('M-8 18Q-6 10 2 11',2.8,white);
  const binoculars=l('M11 111L43 183H76L91 113',7)+l('M13 113L44 181H75L91 116',1.6,white)+
    p('M32 178H88V201H32Z',black,2.4)+at(35,189,barrel,10)+at(81,189,barrel,-7)+dot(59,190,5,white,2.4);
  add('#7d8a4a','#4d5938',body(1)+neck+p('M-3 114L18 99L53 135L84 97L106 118L78 154L56 136L25 152Z',fold,3)+
    pocket+at(-34,161,dot(0,0,15,teal,2.4)+at(0,0,tree,0,.75),18)+binoculars);
  // 34. Spring tulips in a paper wrap.
  const tulip=c=>p('M0 0Q-15 0 -15 -24L-6 -17L-1 -29L5 -17L15 -25Q16 -2 0 0Z',c,2.4)+l('M-6 -17Q4 -9 0 -1M6 -17L1 -11',1.9);
  const flowers=l('M79 214L39 143M79 209L102 130M79 209L68 124',4.2,teal)+
    at(58,175,leaf,-10,1.6)+at(94,165,leaf,36,1.4)+
    at(42,145,tulip(red),-33)+at(71,135,tulip(gold),-6)+at(101,139,tulip('#c73254'),20)+
    p('M27 158L80 173L117 148L89 236L69 238Z','#f5dfbe',2.9)+l('M31 159L77 202L111 157M64 218L91 211',2.6,red);
  add('#c34d3f','#902b35',body(2)+crew+at(-2,145,horn,43,.85)+at(24,159,horn,24,.72),flowers+hold,true);
  // 35. Komuz player in a dark chapan with double gold edging.
  add('#453254','#291f43',body(1)+tee+p('M-17 122L12 101Q46 167 85 102L118 124L91 240H-1Z',cloth,3.5)+
    l('M3 104L51 167L93 109M-2 109L46 170L39 239M98 113L57 171L50 239',3,gold)+
    at(15,182,horn,11,.94)+at(12,217,horn,10,.94),P.outfits[11].over);
  // 36. Clinic coat, scrubs and a looped stethoscope.
  const scope=l('M17 104C-7 111 -17 167 9 181Q31 186 37 152C39 133 30 108 18 105M8 181C2 222 86 230 89 185L93 117Q91 105 78 100',5.1)+
    l('M4 121Q-4 140 0 149M32 128L34 146M91 151L88 185',2.1,'#5e9eaa')+
    dot(88,184,11,white,3.1)+dot(88,184,6,teal);
  const badge=p('M100 199H131V221H100Z',white,2.2)+p('M110 195H120V202H110Z')+
    dot(107,211,4,teal)+l('M115 209H126M115 214H123',1.5);
  add('#178a87','#17625e',ivoryBody(0)+neck+p('M17 106L53 133L84 103L67 241H34Z',cloth,2.8)+
    p('M3 115L20 100L39 231L5 152L16 143ZM99 118L81 100L63 231L103 148L88 139Z',white,2.8)+scope+badge,'',true);
  // 37. Coffee to go, a checked overshirt and a knit tee.
  const cup=at(63,158,p('M-23 -23H23L18 32H-18Z',white,3.2)+
    p('M-21 -10H21L19 16H-19Z','#9d3938',1.7)+at(0,3,horn,0,.48)+
    p('M-26 -22V-28L-21 -29L-20 -35H20L22 -28L26 -27V-22Z','#303039',2.6)+l('M-18 -28H17',2.2,white));
  add('#7466a6','#483e77',body(1)+plaid+openShirt+buttons,cup+palm,false,'translate(2 -2) rotate(2)');
  // 38. Orchard apron and a bowl of apples.
  const apple=c=>p('M-1 -16C-27 -26 -23 16 -6 17H7C22 14 29 -26 -1 -16Z',c,2.7)+
    l('M0 -12Q-1 -22 4 -25',2.5)+p('M-1 -17Q-14 -16 -14 -27Q-4 -29 -1 -17Z',teal,1.6)+l('M-13 -6Q-13 -11 -10 -11',2.4,white);
  const fruit=at(36,162,apple('#b32534'),-4,.96)+at(73,162,apple('#77a842'),12,.9)+
    at(15,179,apple(red),-15)+at(54,181,apple(gold),10)+at(92,176,apple('#c22b32'),15)+
    p('M-9 178Q51 188 114 178Q104 216 87 218H20Q1 213 -9 178Z',white,3.7)+
    l('M-2 188Q51 195 108 188M15 210Q44 214 92 210',3.4,blue)+
    stitches(18,200,5,18,0,diamond(blue,white),.65);
  add('#3561a4','#233f70',ivoryBody(2)+neck+p('M-8 117L6 110L20 145H84L94 111L110 116L105 239H-8Z',cloth,3)+
    l('M4 122L13 145M99 122L94 145',2,gold),fruit+at(0,21,palm.replaceAll(cloth,white),0,.91));
  // 39. Shearling coat and a carved walking stick.
  const crook=p('M116 234L111 101C112 73 143 70 147 94Q147 107 137 107Q130 105 134 96Q127 84 123 101L128 234Z','#ab6735',3.2)+
    l('M115 108L124 113M115 116L124 121M117 132L125 137M118 139L125 144',2.5,gold);
  const grip=p('M100 198Q105 184 100 170Q93 159 100 151L115 142Q122 142 119 151L114 155L130 150Q140 150 135 159Q142 160 137 168Q143 174 136 179Q139 188 126 194L124 207Z','@skin',3.3)+
    l('M135 159L119 163M137 168L120 173M136 179L123 183M114 155L108 160',2.2)+
    p('M80 237L94 184Q125 190 145 208Q156 248 80 237Z',cloth,3.2)+p('M87 200L91 181Q121 181 146 204L142 221Q122 203 87 200Z',white,2.8);
  add('#925135','#612f23',body(1)+neck+p('M-18 116Q-9 90 19 94Q37 137 55 152Q75 133 78 100Q98 95 119 123Q97 152 71 179L56 240H34L45 177Z',white,3.3)+
    l('M10 117L50 167L92 117M2 133L17 153M82 152L96 133',3.3,'#ac6d3e')+buttons,crook+grip,true);
  if(commonJS) module.exports=P;
})();
