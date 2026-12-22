(() => {
  'use strict';
  const K=window.Kiyiz;
  const $=s=>document.querySelector(s);
  const icons={
    arrow:'M4 12h16m-6-6 6 6-6 6',
    link:'M9 15l6-6M7 12l-2 2a4 4 0 0 0 6 6l3-3M17 12l2-2a4 4 0 0 0-6-6l-3 3',
    globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
    heart:'M20.6 5.7a5.5 5.5 0 0 0-7.8 0L12 6.5l-.8-.8a5.5 5.5 0 0 0-7.8 7.8L12 22l8.6-8.5a5.5 5.5 0 0 0 0-7.8Z',
    chevron:'m6 9 6 6 6-6',download:'M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
    undo:'m9 5-6 6 6 6M3 11h11c4.5 0 7 2 7 7',redo:'m15 5 6 6-6 6m6-6H10c-4.5 0-7 2-7 7',
    expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',shuffle:'M3 6h2.5c5.5 0 7.5 12 13 12H21m-4-4 4 4-4 4M3 18h2c2.4 0 3.8-1.5 5-3.4M14 9c1-1.6 2.5-3 4.5-3H21m-4-4 4 4-4 4',
    reset:'M3 11a9 9 0 1 1 2.6 7.4M3 4v7h7',check:'m5 12 4.5 4.5L19 7',close:'M6 6l12 12M18 6 6 18',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    unlock:'<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8-1m-4 9v2"/>',
    looks:'<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
    face:'<circle cx="12" cy="12" r="9.5"/><path d="M8 14.2q4 4.5 8 0M9 9v1m6-1v1"/>',
    hair:'M5 18c-4-3-3-10 1-12 3-5 12-4 14 2 2 5 .2 9-1 10M5 17v-5c3 0 5-2 7-5 1.3 2.5 4 4 7 4v6M5 14q1.5 7 7 7t7-7',
    hat:'M1.5 15c0-1 2-2 3.5-2l1.4-6q.4-1.8 2.4-1.5L12 6l3.2-.5q2-.3 2.4 1.5l1.4 6c1.6.4 3.5 1 3.5 2 0 4.5-21 4.5-21 0ZM5 13q7 2.8 14 0M6 10q6 2.2 12 0',
    outfit:'M8.4 3.5C9 7 15 7 15.6 3.5l3.3 1.2L22 9l-3.7 2.6-1.2-1.4V21H6.9V10.2l-1.2 1.4L2 9l3.1-4.3Z',
    extras:'<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 14q2-2 4 0M2.3 13.4 5 6.5Q5.5 5 7 5m14.7 8.4L19 6.5Q18.5 5 17 5"/>',
    none:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>'
  };
  const icon=name=>`<svg viewBox="0 0 24 24" class="icon" aria-hidden="true">${icons[name].startsWith('<')?icons[name]:`<path d="${icons[name]}"/>`}</svg>`;
  const words={
    ru:{language:'Язык',favorites:'Избранное',download:'Скачать',undo:'Отменить',redo:'Повторить',expand:'На весь экран',shuffle:'Случайный образ',reset:'Сбросить',title:'Собери персонажа',tagline:'Конструктор персонажей',preview:'Твой персонаж',like:'В избранное',unlike:'Убрать из избранного',background:'Цвет фона',lock:'Не менять при перемешивании',unlock:'Разрешить перемешивание',locked:'Закреплено при перемешивании',unlocked:'Закрепление снято',close:'Закрыть',empty:'Нажми на сердечко у портрета, чтобы сохранить образ здесь.',clear:'Убрать всё',saved:'Добавлено в избранное',removed:'Убрано из избранного',failed:'Не удалось сохранить файл. Попробуй другой формат.',local:'Хранилище недоступно. Изменения сохранятся только до закрытия страницы.',transparent:'Прозрачный фон',ink:'Чёрно-белый',size:'Размер',export:'Скачать персонажа',none:'Без головного убора',original:'Исходный цвет',
      tabs:['Образы','Лицо','Волосы','Шапки','Одежда','Детали'],titles:['','Тон кожи','Цвет волос','Цвет убора','Цвет одежды','Аксессуары'],
      hairColors:['Чёрный','Тёмно-каштановый','Седой'],
      phrase:'Имя или фраза',create:'Создать',link:'Ссылка',copy:'Скопировать ссылку с фразой',copied:'Ссылка скопирована',
      outfit:['Худи с сумкой','Футболка Бишкек','Куртка и Шоро','Чапан','Жилет Ала-Арча','Чыптама','Спортивный костюм','Фартук и абрикосы','Куртка и аркан','Жилет и пиала','Свитер и ягнёнок','Жилет и комуз',
        'Платье из атласа','Полосатый чапан','Джинсовка и сумка','Рубашка и книга','Блуза с вышивкой','Узорный жилет','Бархатный камзол','Пальто и шарф','Свитшот и скетчбук','Рубашка и чай','Вышиванка','Ветровка и камера',
        'Свитшот Иссык-Куль','Лыжная куртка и маска','Чапан и тумар','Футболка с түндүком','Свитер и шырдак','Форма для көк-бөрү','Жилет и коралловые бусы','Дождевик и улов',
        'Куртка и ноутбук','Егерь с биноклем','Букет тюльпанов','Чапан и комуз','Халат и стетоскоп','Рубашка и кофе','Фартук и яблоки','Тулуп и посох'],
      reveal:'Сняли головной убор, чтобы показать причёску',
      female:'Женские',male:'Мужские',custom:'Свой образ',
      face:['Спокойствие','Улыбка','Смех','Ухмылка','Решимость','Добрая улыбка','Морщинки','Детская улыбка','Восторг','Грусть','Скепсис','Подмигивание','С закрытыми глазами','Радость','Лёгкая улыбка','Мягкая улыбка','Уверенность','Широкая улыбка','Взгляд в сторону'],
      hair:['Косы с подвесками','Две косы','Короткая стрижка','Взъерошенные','Каре','Волны','Пучок','Кудри','Набок','Хвост','Чёлка','Без волос','Длинные прямые','Боковой пробор'],
      hat:['Без убора','Ак калпак','Тебетей','Кепка 312','Косынка','Войлочный калпак','Платок','Шапка','Панама','Цветочная тюбетейка','Чустская тюбетейка','Уйгурская доппа','Таджикская тюбетейка','Татарская тюбетейка','Элечек','Меховой тебетей'],
      extras:['Круглые очки','Квадратные очки','Оправа','Тёмные очки','Кольца','Подвески','Гвоздики','Капли','Вкладыши','Наушники','Штрихи','Веснушки','Румянец','Щетина','Усы','Борода','Седая борода'],
      colors:['Жёлтый','Персиковый','Розовый','Сиреневый','Голубой','Мятный','Белый','Без фона']},
    ky:{language:'Тил',favorites:'Тандалгандар',download:'Жүктөө',undo:'Артка',redo:'Кайталоо',expand:'Толук экран',shuffle:'Кокус образ',reset:'Кайтаруу',title:'Каарманыңды түз',tagline:'Каарман түзгүч',preview:'Сенин каарманың',like:'Тандалгандарга кошуу',unlike:'Тандалгандардан алып салуу',background:'Фондун түсү',lock:'Аралаштырганда өзгөртпөө',unlock:'Аралаштырууга уруксат берүү',locked:'Аралаштырганда өзгөрбөйт',unlocked:'Бекитүү алынды',close:'Жабуу',empty:'Образды сактоо үчүн сүрөттөгү жүрөкчөнү бас.',clear:'Баарын тазалоо',saved:'Тандалгандарга кошулду',removed:'Алып салынды',failed:'Файл сакталган жок. Башка форматты танда.',local:'Өзгөрүүлөр барак жабылганга чейин гана сакталат.',transparent:'Тунук фон',ink:'Ак-кара',size:'Өлчөмү',export:'Каарманды жүктөө',none:'Баш кийимсиз',original:'Баштапкы түс',
      tabs:['Образдар','Жүз','Чач','Баш кийим','Кийим','Деталдар'],titles:['','Теринин өңү','Чачтын түсү','Баш кийимдин түсү','Кийимдин түсү','Аксессуарлар'],
      hairColors:['Кара','Кара күрөң','Ак чач'],
      phrase:'Ат же сөз айкашы',create:'Түзүү',link:'Шилтеме',copy:'Сөз айкашы бар шилтемени көчүрүү',copied:'Шилтеме көчүрүлдү',
      outfit:['Сумкалуу худи','Бишкек футболкасы','Күрмө жана Шоро','Чапан','Ала-Арча кемзели','Чыптама','Спорттук кийим','Алжапкыч жана өрүк','Күрмө жана аркан','Кемзел жана чыны','Свитер жана козу','Кемзел жана комуз',
        'Атлас көйнөк','Чаар чапан','Жынсы күрмө жана сумка','Көйнөк жана китеп','Саймалуу көйнөк','Оймолуу кемсел','Баркыт кемсел','Пальто жана моюн орогуч','Свитшот жана альбом','Көйнөк жана чай','Украин саймалуу көйнөгү','Күрмө жана камера',
        'Ысык-Көл свитшоту','Лыжа күрмөсү жана көз айнек','Чапан жана тумар','Түндүк түшүрүлгөн футболка','Свитер жана шырдак','Көк бөрү формасы','Кемсел жана шуру','Жамынгыч жана балык',
        'Күрмө жана ноутбук','Дүрбү кармаган токойчу','Жоогазын гүлдестеси','Чапан жана комуз','Халат жана стетоскоп','Көйнөк жана кофе','Алжапкыч жана алма','Тон жана таяк'],
      reveal:'Чач көрүнүшү үчүн баш кийим алынды',
      female:'Аялдар',male:'Эркектер',custom:'Өз образың',
      face:['Тынч','Жылмайган','Күлкүлүү','Жылмайыңкы','Чечкиндүү','Мээримдүү','Бырыштар','Бала күлкүсү','Кубанган','Кайгылуу','Күмөндүү','Көз кысуу','Көзүн жумган','Шайыр','Жеңил жылмаюу','Жагымдуу жылмаюу','Ишенимдүү','Жаркын күлкү','Капталга караган'],
      hair:['Чач учтук','Эки өрүм','Кыска чач','Уйпаланган','Каре','Толкундуу','Түйүлгөн','Тармал','Капталга','Куйрук','Көкүл','Чачсыз','Узун түз чач','Капталга ажыратылган чач'],
      hat:['Баш кийимсиз','Ак калпак','Тебетей','Кепка 312','Жоолук','Кийиз калпак','Ак жоолук','Топу','Панама','Гүлдүү топу','Чуст топусу','Уйгур топусу','Тажик топусу','Татар топусу','Элечек','Тери тебетей'],
      extras:['Тегерек көз айнек','Төрт бурч көз айнек','Көз айнек','Күндөн коргоочу көз айнек','Шакек сөйкө','Салпынчык','Кичине сөйкө','Сөйкө','Кулакчын','Чоң кулакчын','Сызыктар','Сепкил','Кызыл бет','Кыска сакал','Мурут','Сакал','Ак сакал'],
      colors:['Сары','Шабдалы','Кызгылт','Сирень','Көгүлтүр','Ачык жашыл','Ак','Фонсуз']}
  };
  const tabs=['looks',...Object.keys(K.groups)];
  // Keep the original storage key so returning visitors retain their portraits and language.
  const store='kiyiz:studio:1';
  const modal=$('#modal');
  const first=gender=>K.presets[K.profiles[gender].outfit[0]];
  const drafts={female:first('female'),male:first('male')};
  let lang='ru', state=drafts.female, saved=[],tab='looks', history=[],future=[];
  const locks=new Set();
  const seedInput=$('#seed');
  const validSeed=s=>typeof s==='string' && s.length<=seedInput.maxLength && !!s.trim() && !/[\r\n]/.test(s);
  const seeded=(seed,gender,bg)=>({...K.fromSeed(seed,gender),bg,seed});
  function sharedPortrait(){
    const params=new URLSearchParams(location.hash.slice(1));
    const seed=params.get('seed'),gender=params.get('gender')||undefined;
    if(!validSeed(seed) || (gender && !Object.hasOwn(K.profiles,gender)))return;
    const bg=Number(params.get('bg'));
    return seeded(seed.trim(),gender,Number.isInteger(bg) && bg>=0 && bg<K.backgrounds.length ? bg : 0);
  }
  try {
    const data=JSON.parse(localStorage.getItem(store));
    if (data?.lang==='ky') lang='ky';
    const restore=a=>{
      const restored=K.restore(a,data?.palette!==2);
      if(restored && validSeed(a.seed) && K.matches(restored,K.fromSeed(a.seed,restored.gender)))restored.seed=a.seed;
      return restored;
    };
    state=restore(data?.state) || state;
    if(Array.isArray(data?.saved)) saved=data.saved.map(restore).filter(Boolean);
  } catch { /* private windows may have no storage */ }
  state=sharedPortrait()||state;
  let t=words[lang], timer;
  function notice(text){
    const n=$('#notice'); n.textContent=text; n.classList.add('visible');
    clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('visible'),2100);
  }
  function persist(){
    try { localStorage.setItem(store,JSON.stringify({lang,state,saved,palette:2})); }
    catch {notice(t.local);}
  }
  function label(key,name,caption='',tooltip=t[key]){
    const button=$('#'+key);button.innerHTML=icon(name)+caption;
    button.setAttribute('aria-label',tooltip);button.title=tooltip;
  }
  const savedIndex=()=>saved.findIndex(a=>K.matches(state,a,[...K.keys,'bg']));
  const lockBlocked=()=>!K.canShuffle(state,locks);
  function favoriteButtons(){
    const active=savedIndex()!==-1;
    label('like','heart','',active?t.unlike:t.like);$('#like').setAttribute('aria-pressed',active);
    label('favorites','heart',`<span>${t.favorites}</span>${saved.length?`<b>${saved.length}</b>`:''}`);
  }
  function setup(){
    t=words[lang];document.documentElement.lang=lang;document.title=`Kykenchiki — ${t.tagline}`;
    label('language','globe',(lang==='ky'?'KG':'RU')+icon('chevron'));
    for(const button of document.querySelectorAll('[data-lang]')) button.setAttribute('aria-pressed',button.dataset.lang===lang);
    label('download','download',t.download);label('undo','undo');label('redo','redo');label('reset','reset',t.reset);label('shuffle','shuffle',t.shuffle);label('expand','expand');
    $('h1 span').textContent=t.title;$('#tagline').textContent=t.tagline;
    seedInput.placeholder=t.phrase;
    seedInput.setAttribute('aria-label',t.phrase);
    $('#profiles').setAttribute('aria-label',t.tabs[0]);
    for(const button of document.querySelectorAll('[data-profile]'))button.textContent=t[button.dataset.profile];
    $('#portrait').setAttribute('aria-label',t.preview);$('#backgrounds').setAttribute('aria-label',t.background);
    $('.tabs').innerHTML=tabs.map((key,i)=>`<button id="tab-${key}" role="tab" data-tab="${key}" aria-controls="panel">${icon(key)}${t.tabs[i]}</button>`).join('');
    render();
  }
  function focusId(){return document.activeElement?.id;}
  function refocus(id){if(id) document.getElementById(id)?.focus({preventScroll:true});}
  function swatches(key,colors,first){
    return colors.map((color,i)=>{
      const name=key==='bg'?t.colors[i]:key==='hairColor'?t.hairColors[i]:
        !color?t.original:`${t.titles[tabs.indexOf(tab)]} ${i+1}`;
      const resetColor=!color && first;
      return `<button class="swatch" id="${key}-${i}" data-key="${key}" data-index="${i}" style="--color:${color||first||'#fff'}" ${color||first?'':'data-clear'} aria-pressed="${state[key]===i}" title="${name}" aria-label="${name}">${resetColor?icon('reset'):''}</button>`;
    }).join('');
  }
  const extraOptions=Object.entries(K.extras).flatMap(([key,values])=>values.map(value=>[key,value]));
  function available(){
    if(tab==='extras')return extraOptions.map((_,i)=>i).filter(i=>{
      const [key,value]=extraOptions[i];
      return K.options(state,key).includes(value);
    });
    return K.options(state,tab==='looks'?'outfit':tab);
  }
  const caption=person=>`${person.name} · ${person[lang]} · ${person.city}`;
  function chosenState(i){
    if(tab==='looks') return {...K.presets[i],bg:state.bg};
    if(tab==='extras'){
      const [key,value]=extraOptions[i];return K.change(state,{[key]:state[key]===value?'':value});
    }
    const patch={[tab]:i};
    if(tab==='hair' && [6,14].includes(state.hat) && !locks.has('hat')) Object.assign(patch,{hat:0,hatColor:0});
    if(tab==='hat' && !i) patch.hatColor=0;
    return K.change(state,patch);
  }
  function choice(i){
    let a=chosenState(i),active=state[tab]===i;
    const thumbnailHair=state.gender==='female'?4:2;
    if(tab==='looks') active=K.matches(a,state);
    if(tab==='extras'){
      const [key,value]=extraOptions[i];active=state[key]===value;
      a={...a,...K.empty,hair:thumbnailHair,hat:0,[key]:value};
    }
    if(tab==='hair') a={...a,hat:0,ears:'',eyes:''};
    if(tab==='face' || tab==='hat')a={...a,...K.empty,hair:thumbnailHair,hat:tab==='face'?0:a.hat};
    const person=tab==='looks'?K.gallery[i]:null;
    const name=person?caption(person):t[tab][i];
    const image=tab==='hat'&&!i ? icon('none'):K.artwork(a,['looks','outfit'].includes(tab)?'tile':'head');
    const title=person?`<span class="person">${person.name}</span>`:'';
    return `<button id="item-${tab}-${i}" class="tile" data-choice="${i}" aria-label="${name}" title="${name}" aria-pressed="${active}">${image}${title}${active?`<span class="badge">${icon('check')}</span>`:''}</button>`;
  }
  function panel(){
    const focus=focusId(), el=$('#panel');el.dataset.tab=tab;
    el.setAttribute('aria-labelledby','tab-'+tab);
    for(const btn of document.querySelectorAll('[role=tab]')){
      const active=btn.dataset.tab===tab;btn.setAttribute('aria-selected',active);btn.tabIndex=active?0:-1;
      btn.classList.toggle('fixed',locks.has(btn.dataset.tab));
    }
    let row='';
    if(tab!=='looks'){
      const dyes=K.dyes.map((c,dye)=>dye?K.palette({...state,dye}).cloth:c);
      const palette={face:['skin',K.skins],hair:['hairColor',K.hairColors],hat:['hatColor',K.dyes,K.hats[state.hat]],outfit:['dye',dyes,K.parts.outfits[state.outfit].color]};
      const fixed=locks.has(tab), action=fixed?t.unlock:t.lock;
      const options=tab==='extras'?`<button id="clear" class="clear-extras">${t.clear}</button>`:
        (tab==='hat'&&!state.hat)?'':`<div class="palette">${swatches(...palette[tab])}</div>`;
      const title=tab==='hat'&&!state.hat?t.none:t.titles[tabs.indexOf(tab)];
      row=`<div class="row"><div class="row-title">${title}<button id="lock" class="lock" aria-pressed="${fixed}" title="${action}" aria-label="${action}">${icon(fixed?'lock':'unlock')}</button></div>${options}</div>`;
    }
    el.innerHTML=row+`<div class="tiles">${available().map(choice).join('')}</div>`;
    refocus(focus);
  }
  function render(){
    const focused=focusId();
    seedInput.value=state.seed||'';
    seedAction();
    if(location.hash && new URLSearchParams(location.hash.slice(1)).has('seed')){
      const shared=sharedPortrait();
      if(!shared || shared.seed!==state.seed || shared.gender!==state.gender || shared.bg!==state.bg)
        window.history.replaceState(null,'',location.href.split('#')[0]);
    }
    drafts[state.gender]=state;
    for(const button of document.querySelectorAll('[data-profile]'))button.setAttribute('aria-pressed',button.dataset.profile===state.gender);
    const person=K.gallery[state.outfit];
    const curated=K.matches(person.state,state);
    $('#identity').innerHTML=curated?`<b>${person.name}</b><span>${person[lang]} · ${person.city}</span>`:t.custom;
    $('#portrait').setAttribute('aria-label',curated?caption(person):t.preview);
    const portrait=$('#portrait');
    portrait.innerHTML=K.artwork(state);
    portrait.style.background=K.backgrounds[state.bg]||'';
    $('#backgrounds').innerHTML=swatches('bg',K.backgrounds);
    $('#undo').disabled=!history.length;$('#redo').disabled=!future.length;
    $('#shuffle').disabled=lockBlocked();
    favoriteButtons();panel();refocus(focused);
  }
  function commit(next){
    // A manual edit or a locked shuffle no longer represents the original phrase.
    if(next.seed && !K.matches(next,K.fromSeed(next.seed,next.gender))){
      next={...next};
      delete next.seed;
    }
    if(K.matches(state,next,[...K.keys,'bg','seed']))return;
    history.push(state);if(history.length>100)history.shift();future=[];state=next;render();persist();
  }
  function travel(from,to){if(from.length){to.push(state);state=from.pop();render();persist();}}
  function click(id,handler){$('#'+id).addEventListener('click',handler);}
  click('undo',()=>travel(history,future));click('redo',()=>travel(future,history));
  click('reset',()=>{
    locks.clear();
    const initial=first(state.gender);
    if(K.matches(state,initial,[...K.keys,'bg'])) render();
    else commit(initial);
  });
  function seedAction(){
    const text=seedInput.value.trim(), share=text && text===state.seed;
    const button=$('#seedAction');
    button.disabled=!text;
    button.innerHTML=share?icon('link')+t.link:t.create+icon('arrow');
    button.title=share?t.copy:t.create;
    button.setAttribute('aria-label',button.title);
  }
  seedInput.addEventListener('input',seedAction);
  $('#seedForm').onsubmit=async e=>{
    e.preventDefault();
    const seed=seedInput.value.trim();
    if(!validSeed(seed))return;
    if(seed!==state.seed){
      commit(seeded(seed,state.gender,state.bg));
      seedInput.blur();
      return;
    }
    const base=location.protocol==='file:'?'https://snqb.github.io/kykenchiki/':location.origin+location.pathname;
    const link=base+'#'+new URLSearchParams({seed,gender:state.gender,bg:state.bg});
    try{
      await navigator.clipboard.writeText(link);
      notice(t.copied);
    }catch{
      open('share',t.copy,'<input readonly id="shareUrl">');
      $('#shareUrl').value=link;
      $('#shareUrl').select();
    }
  };
  window.addEventListener('hashchange',()=>{
    const next=sharedPortrait();
    if(next)commit(next);
  });
  click('shuffle',()=>{
    const next=locks.size?K.shuffle(state,locks):seeded(window.Kykenchiki.randomSeed(),state.gender,state.bg);
    commit(next);
  });
  click('profiles',e=>{
    const gender=e.target.closest('[data-profile]')?.dataset.profile;
    if(gender && gender!==state.gender){
      const pending=seedInput.value;
      commit({...drafts[gender],bg:state.bg});
      // Let the same phrase be applied to another profile without overwriting its draft.
      if(pending && !state.seed){
        seedInput.value=pending;
        seedAction();
      }
    }
  });
  click('like',()=>{
    const i=savedIndex();if(i<0) saved.unshift(state);else saved.splice(i,1);
    notice(i<0?t.saved:t.removed);favoriteButtons();persist();
  });
  function setTab(key){tab=key;panel();}
  $('.tabs').onclick=e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.tab);};
  $('.tabs').onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();const i=tabs.indexOf(tab),n=tabs.length;
    setTab(tabs[{ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key]]);$('#tab-'+tab).focus();
  };
  $('main').addEventListener('click',e=>{
    const btn=e.target.closest('button');if(!btn)return;
    const {choice,key,index}=btn.dataset;
    if(choice!==undefined){
      const next=chosenState(+choice);
      if(tab==='hair' && next.hat!==state.hat)notice(t.reveal);
      commit(next);
    }
    if(key) commit(K.change(state,{[key]:+index}));
    if(btn.id==='clear')commit({...state,...K.empty});
    if(btn.id==='lock'){
      if(locks.has(tab)) locks.delete(tab);else locks.add(tab);
      notice(locks.has(tab)?t.locked:t.unlocked);$('#shuffle').disabled=lockBlocked();panel();
    }
  });
  function languages(show){$('#languages').hidden=!show;$('#language').setAttribute('aria-expanded',show);}
  click('language',()=>languages($('#languages').hidden));
  document.addEventListener('click',e=>{
    if(!e.target.closest('.language'))languages(false);
    const b=e.target.closest('[data-lang]');if(b){lang=b.dataset.lang;languages(false);setup();persist();$('#language').focus();}
  });
  document.addEventListener('keydown',e=>{
    if(modal.open || e.target===seedInput)return;
    if(e.key==='Escape')languages(false);
    if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();$(e.shiftKey?'#redo':'#undo').click();}
  });
  function open(view,title,content){
    modal.dataset.view=view;
    $('#modal-body').innerHTML=`<div class="modal-header"><h2 id="modal-title">${title}</h2><button class="close" aria-label="${t.close}">${icon('close')}</button></div>${content}`;
    if(!modal.open)modal.showModal();
  }
  function favorites(){
    open('favorites',t.favorites,saved.length?`<div class="tiles">${saved.map((a,i)=>`<div class="saved"><button class="tile" data-apply="${i}" aria-label="${t.preview} ${i+1}">${K.artwork(a)}</button><button class="remove" data-remove="${i}" aria-label="${t.unlike} ${i+1}">${icon('close')}</button></div>`).join('')}</div>`:`<div class="empty">${icon('heart')}${t.empty}</div>`);
  }
  click('favorites',favorites);
  click('expand',()=>open('expand',t.preview,`<div class="preview">${K.artwork(state)}</div>`));
  modal.addEventListener('click',e=>{
    if(e.target===modal||e.target.closest('.close')){modal.close();return;}
    const btn=e.target.closest('button');if(!btn)return;
    const {apply,remove}=btn.dataset;
    if(apply!==undefined){modal.close();commit(saved[+apply]);}
    if(remove!==undefined){saved.splice(+remove,1);persist();favoriteButtons();favorites();$('.close').focus();}
  });
  async function raster(svgFile, size) {
    const source=URL.createObjectURL(svgFile);
    try {
      const image=new Image();
      image.src=source;
      await image.decode();
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=size;
      canvas.getContext('2d').drawImage(image,0,0,size,size);
      return await new Promise((resolve,reject)=>canvas.toBlob(file=>file?resolve(file):reject(new Error('PNG')), 'image/png'));
    } finally { URL.revokeObjectURL(source); }
  }
  function download(file,name){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(file);
    a.download=name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  let format='svg', size=1024;
  click('download',()=>{
    const options={ink:false,transparent:K.backgrounds[state.bg]===null};
    const formatButton=f=>`<button class="format" data-format="${f}">${f.toUpperCase()}</button>`;
    const option=k=>`<div class="export-row">${t[k]}<button role="switch" class="switch" data-option="${k}" aria-label="${t[k]}"></button></div>`;
    open('export',t.export,`<div class="download-thumb"><div class="preview"></div></div>
      <div class="formats">${formatButton('svg')}${formatButton('png')}</div>
      <label class="export-row" id="pixels">${t.size}<select>${[512,1024,2048,4096].map(n=>`<option value="${n}" ${n===size?'selected':''}>${n} × ${n} px</option>`).join('')}</select></label>
      ${option('transparent')}${option('ink')}<div role="alert" id="error"></div>
      <button class="primary" id="save"></button>`);
    const thumb=$('.download-thumb .preview'), button=$('#save');
    const current=()=>({...state,ink:options.ink,bg:options.transparent?K.backgrounds.indexOf(null):
      K.backgrounds[state.bg]===null?K.backgrounds.indexOf('#ffffff'):state.bg});
    function update(){
      thumb.innerHTML=K.artwork(current());
      $('#pixels').hidden=format!=='png';
      modal.querySelectorAll('[data-format]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.format===format));
      modal.querySelectorAll('[data-option]').forEach(b=>b.setAttribute('aria-checked',options[b.dataset.option]));
      button.innerHTML=icon('download')+t.download+' '+format.toUpperCase();
    }
    modal.querySelectorAll('[data-format]').forEach(b=>b.onclick=()=>{format=b.dataset.format;update();});
    modal.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{const key=b.dataset.option;options[key]=!options[key];update();});
    $('#pixels select').onchange=e=>{size=Number(e.target.value);};
    button.onclick=async()=>{
      const type=format;
      const file=new Blob([K.artwork(current())],{type:'image/svg+xml;charset=utf-8'});
      button.disabled=true;
      try {
        const output=type==='png'?await raster(file,size):file;
        if(!button.isConnected || !modal.open)return;
        download(output,`kykenchiki-${state.outfit+1}.${type}`);
        modal.close();
      }catch{if(button.isConnected)$('#error').textContent=t.failed;}
      finally{button.disabled=false;}
    };
    update();
  });
  setup();
})();
