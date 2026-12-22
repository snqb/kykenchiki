(() => {
  'use strict';
  const commonJS=typeof module!=='undefined' && module.exports;
  const K=commonJS?require('./portrait.js'):window.Kiyiz;

  // Each portrait gets its own random stream. Never replace the host's Math.random.
  function seededRandom(seed) {
    if(typeof seed!=='string' && !Number.isFinite(seed)) throw new TypeError('seed must be a string or finite number');
    const text=String(seed).trim().normalize('NFC');
    if(!text) throw new RangeError('seed cannot be blank');
    let state=2166136261;
    for(let i=0;i<text.length;i++) state=Math.imul(state^text.charCodeAt(i),16777619);
    // Mulberry32. The sequence and the order of draws are part of the seed format.
    return () => {
      state=(state+0x6d2b79f5)|0;
      let n=Math.imul(state^(state>>>15),state|1);
      n^=n+Math.imul(n^(n>>>7),n|61);
      return ((n^(n>>>14))>>>0)/4294967296;
    };
  }

  function fromSeed(seed,gender) {
    const random=seed===undefined?Math.random:seededRandom(seed);
    // Consume the same first draw even when the caller supplies the profile.
    const profile=random()<.5?'female':'male';
    if(gender===undefined) gender=profile;
    if(gender!=='female' && gender!=='male') throw new TypeError('gender must be female or male');
    const base=K.presets[K.profiles[gender].outfit[0]];
    return K.shuffle(base,new Set(),random);
  }

  function randomSeed() {
    const first=['ak','ala','altyn','kok','zhasyl','kyzyl','sary','kara','kumush','zhany','tunuk','zharyk'];
    const last=['alma','bulut','darya','jailoo','kol','komuz','kun','suu','too','tulpar','zhaz','zhyldyz'];
    const pick=words=>words[Math.floor(Math.random()*words.length)];
    return `${pick(first)}-${pick(last)}-${Math.floor(Math.random()*9000)+1000}`;
  }

  function generate(input={}) {
    if(typeof input==='string' || typeof input==='number') input={seed:input};
    if(!input || typeof input!=='object' || Array.isArray(input)) throw new TypeError('Expected a seed or options');
    const {seed,gender,size=512,background=K.backgrounds[0],ink=false}=input;
    if(!Number.isInteger(size) || size<1 || size>8192) throw new RangeError('size must be an integer from 1 to 8192');
    if(typeof ink!=='boolean') throw new TypeError('ink must be a boolean');
    if(typeof background!=='string' || !/^(?:transparent|#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)$/.test(background))
      throw new TypeError('background must be transparent, #RGB or #RRGGBB');
    const state=fromSeed(seed,gender);
    state.ink=ink;
    return K.artwork(state,'canvas',{size,background:background==='transparent'?null:background});
  }

  function dataUri(input) {
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(generate(input));
  }

  if(commonJS) {
    exports.generate=generate;
    exports.dataUri=dataUri;
    exports.randomSeed=randomSeed;
  } else {
    K.fromSeed=fromSeed;
    window.Kykenchiki={generate,dataUri,randomSeed};
  }
})();
