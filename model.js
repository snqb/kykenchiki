(() => {
  const commonJS=typeof module!=='undefined' && module.exports;
  const parts=commonJS?require('./assets/neighbors.js'):window.KiyizParts;
  const skins = ['#fffdf7','#ffdfc2','#f9c395','#eeac74','#d98c58','#b86b42','#8a4b35','#603729'];
  const hairColors = ['#19191c','#49312a','#bcb7ad'];
  const dyes = [null, '#ee5136','#ad3654','#efa82c','#508261','#178982','#355cc1','#7963aa','#343743'];
  const backgrounds = ['#ffdf8e','#ffbda9','#efbbdb','#c6bef6','#afd9fb','#abdcc2','#ffffff',null];
  const hats = [null,'#19191c','#f34c32','#2b59c3','#efb445','#5b3930','#fff9ec','#c14d35','#247b70',...parts.caps.map(c=>c.color)];
  const groups = {
    face:['face','skin'], hair:['hair','hairColor'], hat:['hat','hatColor'],
    outfit:['outfit','dye'], extras:['eyes','ears','cheeks','beard']
  };
  const extras = {
    eyes:['round','square','frames','shades'], ears:['hoop','jewel','dot','ear','earbud','phones'],
    cheeks:['blush','freckles','warm'], beard:['stubble','mustache','beard','white']
  };
  const limits = {face:parts.faces.length,skin:skins.length,hair:14,hairColor:hairColors.length,
    hat:hats.length,hatColor:dyes.length,outfit:parts.outfits.length,dye:dyes.length,bg:backgrounds.length};
  const empty = {eyes:'',ears:'',cheeks:'',beard:''};
  // These are two curated wardrobes. Neither gender nor origin is inferred from skin colour.
  const profiles = {
    female:{hair:[0,12,1,4,5,6,9],hat:[0,2,14,4,6,9,3,7,8],face:[0,15,1,17,18,2,4,5,7,8,9,10,11,12,13],
      outfit:[5,24,7,32,12,30,4,26,16,36,11,20,34,14,28,18,1,38,9,22],ears:extras.ears,beard:[]},
    male:{hair:[2,13,3,8,10,7,11],hat:[0,1,5,15,3,7,8,10,11,12,13],face:[0,16,1,17,18,2,3,4,6,7,8,9,10,11,14],
      outfit:[0,35,25,27,13,8,29,15,2,31,37,17,10,3,6,19,33,21,39,23],ears:['earbud','phones'],cheeks:['blush','freckles'],beard:extras.beard}
  };
  // The gallery caption belongs to a specific fictional portrait, not to a generated face.
  const gallery = [];
  function character(outfit,name,city,ru,ky,face,hair,hat,skin,details={}) {
    const gender=profiles.female.outfit.includes(outfit)?'female':'male';
    gallery[outfit]={name,city,ru,ky,state:{...empty,gender,outfit,face,hair,hat,skin,
      hairColor:0,hatColor:0,dye:0,bg:0,ink:false,...details}};
  }
  function kyrgyz(outfit,name,city,...appearance) {
    const ru=profiles.female.outfit.includes(outfit)?'кыргызка':'кыргыз';
    character(outfit,name,city,ru,'кыргыз',...appearance);
    gallery[outfit].kyrgyz=true;
  }
  kyrgyz(5,'Айсулуу','Нарын',15,0,2,2,{ears:'jewel',cheeks:'blush'});
  kyrgyz(0,'Бек','Бишкек',16,2,3,2,{ears:'earbud',cheeks:'blush'});
  kyrgyz(7,'Назгүл','Баткен',1,5,4,2,{ears:'hoop',cheeks:'freckles'});
  kyrgyz(8,'Бакыт','Ат-Башы',6,2,5,4,{beard:'mustache'});
  kyrgyz(2,'Эмир','Токмок',4,3,0,3,{ears:'phones',cheeks:'blush'});
  kyrgyz(9,'Бүбү','Кочкор',5,4,6,3,{hairColor:2,ears:'dot',cheeks:'warm'});
  kyrgyz(4,'Арууке','Бишкек',2,6,0,2,{eyes:'round',ears:'dot',cheeks:'blush'});
  character(6,'Фарид','Кант','азербайджанец','азербайжан',3,2,0,4,{beard:'stubble'});
  kyrgyz(11,'Сезим','Ош',0,1,0,3,{ears:'ear',cheeks:'warm'});
  kyrgyz(3,'Токтосун','Талас',1,2,1,2,{beard:'white',eyes:'square',hairColor:2});
  kyrgyz(10,'Нурбек','Суусамыр',7,3,0,3,{cheeks:'freckles'});
  kyrgyz(1,'Асель','Бишкек',1,4,0,2,{eyes:'shades',ears:'hoop',cheeks:'blush'});
  character(12,'Малика','Ош','узбечка','өзбек',12,1,9,3,{ears:'ear',cheeks:'blush',hairColor:1});
  character(13,'Сардор','Өзгөн','узбек','өзбек',14,2,10,3,{beard:'stubble'});
  character(14,'Алёна','Каракол','русская','орус',8,5,0,1,{hairColor:1,cheeks:'freckles',ears:'dot'});
  character(15,'Дильшат','Каракол','уйгур','уйгур',1,8,11,2,{eyes:'round',hairColor:1});
  character(16,'Ясмин','Токмок','дунганка','дунган',13,9,0,2,{ears:'dot',cheeks:'warm'});
  character(17,'Фируз','Баткен','таджик','тажик',4,10,12,4,{beard:'mustache'});
  character(18,'Жанар','Талас','казашка','казак',12,5,0,2,{ears:'jewel',hairColor:1,cheeks:'warm'});
  character(19,'Тимур','Бишкек','татарин','татар',6,2,13,1,{beard:'white',hairColor:2,eyes:'round'});
  character(20,'Юна','Бишкек','кореянка','корей',1,4,0,1,{eyes:'frames',cheeks:'blush'});
  character(21,'Кемаль','Ош','турок','түрк',14,8,0,3,{hairColor:1,beard:'beard'});
  character(22,'Оксана','Беловодское','украинка','украин',13,1,0,1,{hairColor:1,cheeks:'freckles',ears:'hoop'});
  character(23,'Даниэль','Бишкек','ганец','ганалык',0,7,0,7,{ears:'earbud'});
  kyrgyz(24,'Айдана','Чолпон-Ата',17,12,0,2,{ears:'dot',cheeks:'blush'});
  kyrgyz(25,'Эрмек','Каракол',17,3,7,3,{cheeks:'blush'});
  kyrgyz(26,'Каныкей','Өзгөн',12,1,0,2,{ears:'ear',cheeks:'warm'});
  kyrgyz(27,'Адилет','Ош',16,13,0,2,{ears:'earbud'});
  kyrgyz(28,'Гүлзат','Кочкор',18,5,4,3,{ears:'hoop',hatColor:5});
  kyrgyz(29,'Кубат','Нарын',4,2,15,3,{beard:'mustache'});
  kyrgyz(30,'Зуура','Алай',5,4,14,3,{eyes:'round',hairColor:2});
  kyrgyz(31,'Темир','Балыкчы',14,8,8,4,{beard:'stubble'});
  kyrgyz(32,'Алина','Бишкек',15,9,0,2,{ears:'phones',eyes:'frames'});
  kyrgyz(33,'Самат','Кемин',18,2,0,3,{beard:'stubble'});
  kyrgyz(34,'Жылдыз','Талас',17,5,0,2,{hairColor:1,ears:'jewel',cheeks:'warm'});
  kyrgyz(35,'Мирбек','Ош',16,13,1,3);
  kyrgyz(36,'Мээрим','Кант',18,6,0,2,{ears:'dot'});
  kyrgyz(37,'Санжар','Токтогул',1,13,0,2,{eyes:'round',hairColor:1});
  kyrgyz(38,'Бермет','Арсланбап',15,4,4,3,{hatColor:1,ears:'ear',cheeks:'freckles'});
  kyrgyz(39,'Асан','Жети-Өгүз',6,2,5,3,{hairColor:2,beard:'white'});
  const presets=gallery.map(c=>c.state);
  const keys=['gender',...Object.values(groups).flat()];
  const matches=(a,b,fields=keys)=>fields.every(k=>a[k]===b[k]);
  function options(a,key) {
    const list=profiles[a.gender][key] || extras[key];
    if(key==='beard' && (a.outfit===10 || a.face===7)) return [];
    if(key==='face' && a.outfit===10) return list.filter(i=>i!==6);
    return list;
  }
  const wellFormed=a=>a && typeof a.ink==='boolean' && Object.entries(limits).every(([k,n])=>
    Number.isInteger(a[k]) && a[k]>=0 && a[k]<n) && Object.entries(extras).every(([k,list])=>
    a[k]==='' || list.includes(a[k])) && !(a.hat && a.ears==='phones');
  const valid=a=>wellFormed(a) && Object.hasOwn(profiles,a.gender) &&
    Object.keys(profiles[a.gender]).every(k=>a[k]==='' || options(a,k).includes(a[k]));
  function change(a,patch) {
    const b={...a,...patch};
    if (b.hat && b.ears==='phones') {
      if (patch.ears==='phones') { b.hat=0; b.hatColor=0; }
      else b.ears='';
    }
    if(!b.hat)b.hatColor=0;
    if(b.outfit===10 && b.face===6)b.face=7;
    if(b.outfit===10 || b.face===7)b.beard='';
    return valid(b)?b:a;
  }
  // Previously saved images had only an outfit id. Retain all compatible customizations.
  function restore(a,legacyPalette=false) {
    // Earlier saves used six swatches: black, four browns/blonds, then gray.
    if(legacyPalette && Number.isInteger(a?.hairColor))
      a={...a,hairColor:[0,1,1,1,1,2][a.hairColor]};
    if(!wellFormed(a)) return null;
    const base=presets[a.outfit];
    const b={...base};
    for(const key of [...keys,'bg']) if(key!=='gender')b[key]=a[key];
    for(const key of Object.keys(profiles[b.gender])){
      if(b[key]!=='' && !options(b,key).includes(b[key])) b[key]=key in empty?'':key==='hat'?0:base[key];
    }
    return change(base,b);
  }
  // A traditional outfit can also be worn bareheaded; don't mix unrelated regalia on shuffle.
  const pairs={
    3:[1,5,15],5:[2],7:[4],8:[1,5,15],9:[6,14],11:[2],12:[9],13:[10],15:[11],
    16:[],17:[12],18:[],19:[13],22:[4],25:[7],26:[2,14],28:[4,6],29:[15],30:[14,6],
    31:[3,8],33:[3,8],34:[4],35:[1,5,15],36:[],38:[4,6],39:[1,5,15]
  };
  const casual=[3,7,8];
  const fits=(outfit,hat)=>!hat || (pairs[outfit]||casual).includes(hat);
  function choices(a,locks) {
    const outfits=options(a,'outfit').filter(i=>(!locks.has('hat') || fits(i,a.hat)) &&
      !(i===10 && ((locks.has('extras') && a.beard) || (locks.has('face') && a.face===6))));
    const hats=options(a,'hat').filter(i=>(!locks.has('outfit') || fits(a.outfit,i)) &&
      !(i && locks.has('extras') && a.ears==='phones'));
    return {outfits,hats};
  }
  const canShuffle=(a,locks)=>['face','hair','extras','outfit'].some(k=>!locks.has(k)) ||
    (!locks.has('hat') && choices(a,locks).hats.some(i=>i!==a.hat));
  function shuffle(a,locks=new Set(),random=Math.random) {
    const pick=list=>list[Math.floor(random()*list.length)];
    const index=key=>Math.floor(random()*limits[key]);
    const b={...a};
    const pool=choices(a,locks);
    if(!locks.has('outfit')) {
      // Weight the source wardrobe, not the person's skin, hair or identity.
      const local=pool.outfits.filter(i=>gallery[i].kyrgyz);
      const others=pool.outfits.filter(i=>!gallery[i].kyrgyz);
      b.outfit=pick(!others.length || (local.length && random()<.75) ? local : others);
      b.dye=random()<.5?0:index('dye');
    }
    // The two darkest swatches remain available manually. Daniel is the single dark-skinned preset.
    const faces=options(b,'face').filter(i=>!(i===7 && locks.has('extras') && b.beard));
    if(!locks.has('face')) {b.face=pick(faces);b.skin=pick([1,1,2,2,2,2,3,3,3,4,4,5]);}
    if(!locks.has('hair')) {
      const older=b.face===5 || b.face===6;
      const styles=options(b,'hair');
      b.hair=pick(b.gender==='male' && !older && random()<.8 ? styles.filter(i=>i!==7 && i!==11) : styles);
      b.hairColor=older && random()<.7 ? 2 : random()<.8 ? 0 : 1;
    }
    if(!locks.has('hat')) {
      const available=pool.hats.filter(i=>i && fits(b.outfit,i));
      b.hat=available.length && random()<.58 ? pick(available) : 0;
      b.hatColor=b.hat && b.hat!==14 && random()<.35 ? index('hatColor') : 0;
    }
    if(!locks.has('extras')) {
      for(const [key,chance] of Object.entries({eyes:.32,ears:.46,cheeks:.58,beard:.32})) {
        let allowed=options(b,key);
        if(key==='beard' && b.face!==6)allowed=allowed.filter(v=>v!=='white');
        b[key]=allowed.length && random()<chance ? pick(allowed) : '';
      }
      if(b.hat && b.ears==='phones') b.ears='';
      if([2,7].includes(b.face)) b.beard='';
    }
    if(matches(a,b)) {
      if(!locks.has('outfit')) b.dye=(a.dye+1)%dyes.length;
      else if(!locks.has('face')) {
        b.face=pick(faces.filter(i=>i!==a.face));
        if(!locks.has('hair') && b.hairColor===2)b.hairColor=0;
        if(!locks.has('extras') && (b.face===7 || b.beard==='white'))b.beard='';
      }
      else if(!locks.has('hair')) b.hair=pick(options(a,'hair').filter(i=>i!==a.hair));
      else if(!locks.has('extras')) b.eyes=a.eyes?'':'round';
      else if(!locks.has('hat')) {b.hat=pick(pool.hats.filter(i=>i!==a.hat))??a.hat;b.hatColor=0;}
    }
    return b;
  }
  const model={parts,skins,hairColors,dyes,backgrounds,hats,groups,extras,empty,presets,gallery,profiles,options,limits,keys,matches,valid,change,restore,shuffle,canShuffle};
  if(commonJS) module.exports=model;
  else window.Kiyiz=model;
})();
