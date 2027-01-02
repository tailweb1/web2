(() => {
  'use strict';
  const find = (q, area = document) => area.querySelector(q);
  const all = (q, area = document) => Array.from(area.querySelectorAll(q));
  const main = find('#main');
  const header = find('#header');
  const modal = find('#modal');
  const media = window.easeAuraMedia;
  const filmFor = i => media.film(models[i].slug,lang,products[i].type,
    page==='home' ? `<a class="film-link" href="${detail(i)}">${t.details}${icon('right',16)}</a>` : '');
  const models = [
    {name:'Arc Pro',slug:'arc-pro',minutes:90,wet:true,group:1,color:'#40404a'},
    {slug:'pro-7000-women',minutes:90,wet:true,group:1,color:'#edc3b4',aliases:['PRO 7000 Women','PRO Series 7000 Women','PRO 7000 5-in-1','PRO Series 7000 5-in-1','Silk S1']},
    {name:'Edge C1',slug:'edge-c1',minutes:150,wet:false,group:2,color:'#17253c'},
    {name:'AirCut H1',slug:'aircut-h1',minutes:90,wet:false,group:2,color:'#c8c0e2'},
    {name:'Bare B1',slug:'bare-b1',minutes:60,wet:true,group:3,color:'#aed9cb'},
    {name:'PRO Series 7000',slug:'pro-7000',minutes:200,group:4,aliases:['PRO Serise 7000','PRO 7000']}
  ];
  const proIndex=models.findIndex(m=>m.slug==='pro-7000');
  const order=[proIndex,...models.map((_,i)=>i).filter(i=>i!==proIndex)];
  const womenIndex=models.findIndex(m=>m.slug==='pro-7000-women');
  const isKit=i=>i===proIndex||i===womenIndex;
  // The six original campaigns have multiple photos. The new range has one
  // main image per model and is discoverable through the shelf, catalog and search.
  const previews=[
    {name:'Orbit X4',slug:'orbit-x4',group:1},
    {name:'Glide X4',slug:'glide-x4',group:1},
    {name:'Trim 546',slug:'trim-546',group:2},
    {name:'Luma 517',slug:'luma-517',group:1},
    {name:'Veil 7100',slug:'veil-7100',group:1},
    {name:'AirFold 6',slug:'airfold-6',group:5}
  ];
  const previewOrder=previews.map(m=>models.push({...m,preview:true})-1);
  const catalogOrder=[proIndex,womenIndex,...previewOrder,...order.filter(i=>!isKit(i))];
  const assetRoot=i=>'assets/'+models[i].slug+'/';
  const shapes = {
    down:'<path d="m6 9 6 6 6-6"/>',
    right:'<path d="m9 5.5 6.5 6.5L9 18.5"/>',
    left:'<path d="m15 5.5-6.5 6.5 6.5 6.5"/>',
    close:'<path d="M5 5l14 14M19 5 5 19"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    search:'<circle cx="10.7" cy="10.7" r="7.8"/><path d="m16.5 16.5 5 5"/>',
    globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    plus:'<path d="M4 12h16M12 4v16"/>',
    minus:'<path d="M4 12h16"/>',
    zoom:'<circle cx="10" cy="10" r="7.3"/><path d="m16 16 5 5M10 6.5v7M6.5 10h7"/>'
  };
  const icon = (name, size=22) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  const amazonMark = `<svg class="amazon" aria-hidden="true" viewBox="0 0 26 27" width="22" height="23"><path fill="currentColor" fill-rule="evenodd" d="M16.2 16.4c-1.8 1.7-3.3 2.2-5.7 2.2-3.2 0-5.1-2-5.1-5.2 0-5 4.6-6.2 9.8-6.5V5.6c0-1.7-.8-2.6-2.3-2.6-1.3 0-2.4.7-2.7 2.1-.1.4-.4.6-.7.6l-3.1-.4c-.4 0-.6-.3-.5-.8C6.5 1.3 9.7 0 13.3 0c2.1 0 4.2.5 5.4 1.8 1.1 1.2 1.2 2.6 1.2 4.7v5.4c0 1.6.5 2.4 1.4 3.6.2.3.2.6-.1.8l-2.5 2.1c-.3.2-.6.2-.9 0-.6-.5-1.2-1.2-1.6-2zM15.2 9.5c-2.8 0-5.2.8-5.2 3.5 0 1.5.8 2.3 2.1 2.3 2.1 0 3.1-2 3.1-4.5z"/><path fill="currentColor" d="M.6 20.5c7.1 4.5 14.5 4.5 21.7 1 .6-.4 1.2.3.6.8C17.2 27.7 6.5 27.3.2 21c-.4-.4 0-.8.4-.5zM19.7 20.2c1.7-1.4 5.3-1.2 5.8-.5.5.6-.2 4.1-1.9 5.1-.3.2-.5.1-.4-.3.2-1.1 1.1-3.3.6-3.8-.4-.5-2.8-.3-4 .0-.4.1-.5-.2-.1-.5z"/></svg>`;
  let country, lang, t, copy, products, page, selected, slide=proIndex, group=0, activePhoto=0;
  const localeCode = (language=lang, market=country) => language+'-'+market.toLowerCase();
  const url = (path='', language=lang, market=country) => `#/${localeCode(language,market)}${path?'/'+path:''}`;

  function readChoice(code) {
    // The former zh-cn storefront was the US shop with Simplified Chinese copy.
    const match=/^([a-z]{2})-([a-z]{2})$/.exec(code==='zh-cn'?'zh-us':code);
    if(!match) return;
    const language=match[1], market=match[2].toUpperCase();
    if(window.languages[language] && window.amazonCatalog[market]) return [language,market];
  }

  function countryName(market) {
    if(typeof Intl.DisplayNames==='function') return new Intl.DisplayNames([lang],{type:'region'}).of(market);
    return {US:'United States',GB:'United Kingdom',DE:'Deutschland',FR:'France',IT:'Italia',ES:'España'}[market];
  }

  const detail = i => url('products/'+models[i].slug);
  const logo = () => `<a class="logo" href="${url()}" aria-label="EaseAura · ${t.home}"><img src="assets/easeaura.svg" width="158" height="38" alt="EaseAura"></a>`;
  const flag = market => `<img class="country-flag" src="assets/flags/${market.toLowerCase()}.svg" alt="" width="23" height="16">`;
  function regionSelect(){
    const marketLabel=country==='GB'?'UK':country;
    const languageLabel=lang==='zh'?'中文':lang.toUpperCase();
    return `<div class="preferences">
      <button class="region-btn" data-open="regions" title="${t.region}" aria-label="${t.region} · ${countryName(country)}" aria-haspopup="dialog">
        ${flag(country)}<span>${marketLabel}</span>${icon('down',14)}
      </button>
      <span class="preference-line" aria-hidden="true"></span>
      <button class="region-btn" data-open="languages" title="${t.language}" aria-label="${t.language} · ${window.languages[lang]}" aria-haspopup="dialog">
        <span class="language-long">${window.languages[lang]}</span><span class="language-short">${languageLabel}</span>${icon('down',14)}
      </button>
    </div>`;
  }
  function preferenceOptions(type){
    const markets=type==='regions';
    const path=page==='home'?'':page+(selected>=0?'/'+models[selected].slug:'');
    const items=markets?Object.keys(window.amazonCatalog):Object.keys(window.languages);
    const choices=items.map(key=>{
      const current=key===(markets?country:lang);
      const href=markets?url(path,lang,key):url(path,key,country);
      const market=window.amazonCatalog[key];
      const label=markets
        ? `${flag(key)}<span>${countryName(key)}<small>${market.host.slice(4)}</small></span><span>${market.currency}</span>`
        : `<span lang="${key}">${window.languages[key]}</span><span>${key.toUpperCase()}</span>`;
      return `<a href="${href}" class="market" data-${markets?'country':'language'}="${key}" ${current?'aria-current="true"':''}>
        ${label}${current?icon('check',19):''}
      </a>`;
    });
    return `<p class="preference-hint">${markets?t.countryHint:t.languageHint}</p><div class="markets">${choices.join('')}</div>`;
  }
  const viewAll = () => `<a class="view-all" href="${url('products')}">${t.viewAll} ${icon('right',16)}</a>`;
  function previewArt(i) {
    const m=models[i];
    return `<span class="preview-art artwork-${m.slug}"><img src="assets/previews/${m.slug}.webp" alt="EaseAura ${m.name} · ${products[i].type}" decoding="async"></span>`;
  }
  const image = (i, style='') => models[i].preview ? previewArt(i) : i===proIndex
    ? `<span class="photo device-photo" role="img" aria-label="EaseAura ${models[i].name} · ${products[i].type}"></span>`
    : `<span class="photo p${i} ${style}" role="img" aria-label="EaseAura ${models[i].name} · ${products[i].type}"></span>`;
  const campaign = i => `<span role="img" aria-label="EaseAura ${models[i].name}" class="campaign c${i}"></span>`;
  function price(i) {
    const {currency,amount}=window.amazonOffer(country,models[i]);
    if(!Number.isFinite(amount)) return '';
    const formatted=new Intl.NumberFormat(lang,{style:'currency',currency,currencyDisplay:'narrowSymbol'}).format(amount);
    return `<span class="product-price" data-currency="${currency}" data-amount="${amount.toFixed(2)}">${formatted}</span>`;
  }
  function amazon(i, placement='detail') {
    const offer=window.amazonOffer(country,models[i]);
    const label=offer.direct?t.direct:t.searchAmazon;
    const site=offer.host.replace(/^www\./,'');
    const style=placement==='catalog'?'catalog-buy':placement==='hero'?'button outline':'button blue';
    return `<a href="${offer.url}" target="_blank" rel="noopener noreferrer" class="amazon-link ${style}" aria-label="${label} · ${site}">${amazonMark}<span>${label}</span></a>`;
  }
  function directBuy(i) {
    const checkout=window.storeCheckout(models[i].slug,country);
    const mark='<img src="assets/mark.svg" width="24" height="24" alt="">';
    if(checkout) {
      const link=document.createElement('a');
      link.href=checkout;
      link.className='button store-buy';
      link.innerHTML=mark+`<span>${t.store}</span>`;
      return link.outerHTML;
    }
    return `<button type="button" class="button store-buy" disabled>
      ${mark}<span>${t.store}<small>${t.out}</small></span></button>`;
  }
  function purchaseOptions(i){
    const offer=window.amazonOffer(country,models[i]);
    const hideAmazon=models[i].preview&&!offer.direct;
    const domain=hideAmazon?countryName(country):offer.host.slice(4);
    return `<div class="purchase-options" role="group" aria-label="${t.options}">
      <div class="purchase-heading"><strong>${t.options}</strong>
        <button class="shop-region" data-open="regions" aria-haspopup="dialog" aria-label="${t.region} · ${countryName(country)}${hideAmazon?'':' · '+domain}">
          ${flag(country)}${domain}${icon('down',14)}
        </button>
      </div>
      <div class="purchase-actions">${directBuy(i)}${hideAmazon?'':amazon(i)}</div>
      ${hideAmazon||offer.direct?'':`<small class="concept">${t.note}</small>`}
    </div>`;
  }
  function publication(i) {
    const {site,pages}=window.storePublished;
    const formatter=new Intl.DateTimeFormat(localeCode(),{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
    const row=(type,date,label)=>date?`<div><dt>${label}</dt><dd><time data-${type}-published datetime="${date}">${formatter.format(new Date(date+'T00:00:00Z'))}</time></dd></div>`:'';
    return `<dl class="publication">${row('site',site,t.site)}${row('page',pages[models[i].slug],t.page)}</dl>`;
  }
  function navigation(){
    const nav = ['technology','about','support'].map(k => `<a href="${url(k)}" ${page===k?'aria-current="page"':''}>${t[k]}</a>`).join('');
    const cards = order.map(i=>`<a href="${detail(i)}" class="nav-card">${image(i)}<span>${products[i].category}</span></a>`).join('');
    header.innerHTML=`<div class="wrap topbar">
      <button class="icon-button mobile-toggle" data-toggle="mobile" aria-controls="mobile" aria-expanded="false" aria-label="${t.menu}">${icon('menu',24)}</button>
      ${logo()}
      <nav class="nav-links">
        <button class="nav-products" data-toggle="mega" aria-controls="mega" aria-expanded="false" ${page==='products'?'aria-current="page"':''}>${t.products}${icon('down',15)}</button>${nav}
      </nav>
      <div class="utilities"><button class="icon-button" aria-label="${t.search}" data-open="search" aria-haspopup="dialog">${icon('search',23)}</button><span class="divider"></span>${regionSelect()}</div>
    </div>
    <section class="dropdown" id="mega" hidden><div class="wrap"><div class="mega-row">${cards}</div>${viewAll()}</div></section>
    <nav class="dropdown" id="mobile" hidden>
      <div class="mobile-links"><a href="${url('products')}">${t.all} ${icon('right',16)}</a>
      <div class="mobile-list">${cards}</div>${nav}${regionSelect()}</div>
    </nav>`;
    find('#footer').innerHTML=`<div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-signature">${logo()}<p lang="en">${media.slogan}</p></div>
          ${media.contact(lang,true)}${regionSelect()}
        </div>
        <div><a class="footer-title" href="${url('products')}">${t.products}</a>${order.map(i=>`<a href="${detail(i)}">${products[i].category}</a>`).join('')}</div>
        <div><span class="footer-title">EaseAura</span>${nav}</div>
      </div>
      <div class="legal"><small>© ${new Date().getFullYear()} EaseAura</small><small>${window.proCopy[lang].conceptNote}</small></div>
    </div>`;
  }
  function slideContent() {
    const headline = (isKit(slide)?products[slide].headline:t.headlines[slide]).split('|');
    return `<div class="slide s${slide}" data-lang="${lang}">
      <div class="hero-media">${campaign(slide)}</div>
      <div class="hero-copy">
        <a class="model-name" href="${detail(slide)}">EaseAura ${models[slide].name}${isKit(slide)?'':`<span class="concept-flag">${products[proIndex].concept}</span>`}</a>
        <h1>${headline[0]}<br>${headline[1]}</h1>
        ${price(slide)}
        <div class="actions"><a class="button blue" href="${detail(slide)}">${t.more}</a>${amazon(slide,'hero')}</div>
      </div>
      ${isKit(slide)?filmFor(slide).hero:''}
    </div>`;
  }
  function carousel(){
    return `<section class="hero" aria-label="${t.products}" aria-roledescription="carousel">
      <div class="slides" aria-live="polite">${slideContent()}</div>
      <button class="slide-btn prev" data-step="-1" aria-label="${t.previous}">${icon('left',22)}</button>
      <button class="slide-btn next" data-step="1" aria-label="${t.next}">${icon('right',22)}</button>
      <div class="dots">${order.map(i=>`<button aria-label="${models[i].name}" data-slide="${i}" aria-pressed="${slide===i}"></button>`).join('')}</div>
    </section>`;
  }
  function chooseSlide(i){
    slide=(i+order.length)%order.length;
    find('.slides').innerHTML=slideContent();
    find('.hero').classList.toggle('dark',slide===2);
    all('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.slide)===slide));
  }
  function categories(omit=-1) {
    return `<section class="wrap categories">
      <div class="section-head"><h2>${omit===-1?t.categories:t.related}</h2>${viewAll()}</div>
      <div class="category-row ${omit>=0?'related':''}">
        ${order.map(i=>i===omit?'':`<a class="category tone${i}" href="${detail(i)}">
          <span class="cat-art">${image(i)}</span><span class="cat-title">${products[i].category}</span>
        </a>`).join('')}
      </div>
    </section>`;
  }
  function previewShelf(omit=-1){
    return `<section class="wrap preview-shelf">
      <div class="section-head"><h2>${t.upcoming}</h2>${viewAll()}</div>
      <div class="preview-list ${omit>=0?'more-previews':''}">
        ${previewOrder.filter(i=>i!==omit).map(i=>`<a href="${detail(i)}">
          ${previewArt(i)}<h3>${models[i].name}</h3><span>${products[i].type}</span></a>`).join('')}
      </div>
    </section>`;
  }
  function home(){
    const films=`<section class="wrap film-showcase" aria-labelledby="film-heading">
      <div class="section-head"><h2 id="film-heading" lang="en">${media.slogan}</h2></div>
      <div class="film-pair">${filmFor(proIndex).tile}${filmFor(womenIndex).tile}</div>
    </section>`;
    return carousel()+categories()+films+previewShelf()+`<div class="wrap stories">
      ${['technology','about'].map((key,i)=>`<a href="${url(key)}" class="story-panel">
        <div class="story-picture ${i===0?'motor-picture':key}"></div>
        <div class="story-text"><span>${t[key]}</span><h2>${i===0?products[proIndex].motorName:copy.storyTitle}</h2><span class="text-link">${t.more}</span></div></a>`).join('')}
    </div>`;
  }
  function catalog(){
    return `<section class="wrap catalog inner">
      <h1>${t.all}</h1><div class="filters">${t.groups.map((label,i)=>`<button aria-pressed="${i===group}" data-filter="${i}">${label}</button>`).join('')}</div>
      <div class="catalog-grid">${catalogOrder.map(i=>`<article class="${models[i].preview?'preview-card':isKit(i)?'listed-card':'concept-card'}" data-group="${models[i].group}" ${group!==0&&group!==models[i].group?'hidden':''}>
        <a class="catalog-image tone${i}" href="${detail(i)}">${image(i)}</a>
        <div class="catalog-copy"><span>${models[i].preview?t.upcoming:products[i].category+(isKit(i)?'':' · '+products[proIndex].concept)}</span><h2><a href="${detail(i)}">EaseAura ${models[i].name}</a></h2><p>${products[i].type}</p>${price(i)}
        <div class="catalog-actions"><a class="text-link" href="${detail(i)}">${t.details}</a>${isKit(i)?amazon(i,'catalog'):''}</div></div></article>`).join('')}</div>
    </section>`;
  }
  const detailsRow=(title,body,open=false)=>`<details ${open?'open':''}><summary>${title}${icon('plus',20)}${icon('minus',20)}</summary><div class="answer">${body}</div></details>`;
  function galleryImage(i,type,thumb=false){
    if(models[i].preview)return `<span class="gallery-art">${previewArt(i)}</span>`;
    if(isKit(i)){
      const label=products[i].images[type];
      const src=thumb?`thumb/${type}.webp`:`${type}.jpg`;
      return `<span class="gallery-art actual-art"><img src="${assetRoot(i)}${src}" alt="${thumb?'':'EaseAura '+models[i].name+' · '+label}" decoding="async"></span>`;
    }
    return `<span class="gallery-art g${type} ${type===1?'':'tone'+i}">${type===1?campaign(i):image(i)}</span>`;
  }
  function previewPage(i){
    const m=models[i],p=products[i];
    return `<div class="wrap">
      <nav class="crumbs"><a href="${url()}">${t.home}</a>${icon('right',13)}<a href="${url('products')}">${t.products}</a>${icon('right',13)}<span>${p.category}</span></nav>
      <article class="product-main preview-product">
        <section class="gallery" aria-label="${t.gallery}">
          <button class="large-photo" data-open="zoom" aria-label="${t.gallery}">${galleryImage(i,0)}<span class="zoom-icon">${icon('zoom',23)}</span></button>
          <small class="preview-note">${t.renderNote}</small>
        </section>
        <section class="product-info">
          <p class="eyebrow">${t.upcoming} · ${p.type}</p>
          <h1>EaseAura ${m.name}</h1>
          ${price(i)}
          <p class="description">${p.description}</p>
          <ul class="features">${p.features.map(f=>`<li>${icon('check',18)}${f}</li>`).join('')}</ul>
          ${purchaseOptions(i)}
          <div class="disclosures">${detailsRow(t.specs,`<dl>${p.specs.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`,true)}</div>
          ${publication(i)}
        </section>
      </article>
    </div>${previewShelf(i)}`;
  }
  function productPage(i){
    if(models[i].preview)return previewPage(i);
    const m=models[i], p=products[i];
    const real=isKit(i);
    const labels=real?p.images:t.imageLabels;
    const offer=window.amazonOffer(country,m);
    const spec = i===womenIndex ? [
      [t.time,p.runtime],[t.charging,'USB-C'],[t.use,t.wet+' · IPX7'],
      [t.finish,`<span class="swatch" style="background:${m.color}"></span>${p.color}`],
      ...(offer.direct?[['ASIN',offer.asin]]:[])
    ] : i===proIndex ? [
      [t.time,p.runtime], [t.charging,'USB-C · 2 h'], [p.motorName,p.motor],
      [p.images[5],'IPX7'],...(offer.direct?[['ASIN',offer.asin]]:[])
    ] : [[t.time, m.minutes+' '+t.minutes],[t.use, m.wet?t.wet:t.dry],[t.charging,'USB-C'],[t.finish,`<span class="swatch" style="background:${m.color}"></span>${t.colors[i]}`]];
    return `<div class="wrap">
      <nav class="crumbs"><a href="${url()}">${t.home}</a>${icon('right',13)}<a href="${url('products')}">${t.products}</a>${icon('right',13)}<span>${products[i].category}</span></nav>
      <article class="product-main">
        <section class="gallery ${real?'pro-gallery':''}" aria-label="${t.gallery}">
          <button class="large-photo" data-open="zoom" aria-label="${t.gallery}">${galleryImage(i,0)}<span class="zoom-icon">${icon('zoom',23)}</span></button>
          ${real?`<div class="gallery-nav">${pictureStep(-1)}<span class="picture-caption" aria-live="polite">${labels[0]} · 1 / ${labels.length}</span>${pictureStep(1)}</div>`:''}
          <div class="thumbs">${labels.map((l,n)=>`<button data-photo="${n}" aria-label="${l}" aria-pressed="${!n}">${galleryImage(i,n,true)}</button>`).join('')}</div>
        </section>
        <section class="product-info">
          <p class="eyebrow">${p.type}</p>
          <h1 class="${real?'pro-title':''}${i===womenIndex?' women-title':''}">${real?m.name:'EaseAura '+m.name}</h1>
          ${real?`<div class="kit-intro">${price(i)}${filmFor(i).detail}</div>`:price(i)}
          <p class="description">${p.description}</p>
          <ul class="features">${p.features.map(([a])=>`<li>${icon('check',18)}${a}</li>`).join('')}</ul>
          ${purchaseOptions(i)}
          ${Number.isFinite(offer.amount)?`<small class="price-note">${t.priceNote}</small>`:''}
          <div class="disclosures">
            ${detailsRow(t.specs,`<dl>${spec.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`,true)}
            ${detailsRow(t.box,p.box)}${detailsRow(t.care,p.care)}
          </div>
          ${publication(i)}
          ${real?`<button class="ap-jump" aria-controls="pro-features">${window.aplusCopy[lang].overview}</button>`:''}
        </section>
      </article>
      ${real?window.proDetails.markup(window.aplusCopy[lang], p, t, icon, price(i)+purchaseOptions(i)):`<section class="highlights">
        <div class="highlight-art">${campaign(i)}</div>
        <div class="highlight-copy"><h2>${t.highlights}</h2>
          ${p.features.map(([h,b])=>`<div><h3>${h}</h3><p>${b}</p></div>`).join('')}
        </div>
      </section>`}
    </div>${categories(i)}`;
  }
  function brandPage(tech){
    const key=tech?'tech':'story';
    const pro=products[proIndex];
    const heading=tech?'h2':'h1';
    return `<article class="wrap brand-page inner">
      ${tech?`<section class="motor-hero">
        <div class="motor-copy">
          <p class="eyebrow">${t.technology} · PRO Series 7000</p>
          <h1>${pro.motorName}</h1>
          <p class="motor-benefits">${pro.motorBenefits}</p>
          <p>${pro.motorDescription}</p>
          <a class="button blue" href="${detail(proIndex)}">PRO Series 7000</a>
        </div>
        <div class="motor-picture" aria-hidden="true"></div>
      </section>`:''}
      <div class="brand-intro">
        <div class="brand-text"><p class="eyebrow">${tech?t.technologyName:t[page]}</p><${heading}${tech?'':' lang="en"'}>${tech?copy.techTitle:media.slogan}</${heading}><p class="lead">${copy[key+'Lead']}</p><p>${copy[key+'Body']}</p>
          <a class="button blue" href="${url(tech?'products':'technology')}">${tech?t.see:t.technology}</a>
        </div>
        <div class="story-picture ${page}"></div>
      </div>
      ${tech?`<div class="tech-list">${order.map(i=>`<a href="${detail(i)}"><span class="head-shot">${isKit(i)?campaign(i):galleryImage(i,2)}</span><div><span class="eyebrow">EaseAura ${models[i].name}</span><h2>${products[i].features[0][0]}</h2><p>${products[i].features[0][1]}</p></div>${icon('right')}</a>`).join('')}</div>`:''}
    </article>${tech?'':categories()}`;
  }
  function support(){
    return `<div class="wrap support-page inner">
      <div class="support-title"><span class="eyebrow">${t.support}</span><h1>${t.help}</h1></div>
      ${media.contact(lang)}
      <section class="faqs"><h2>${t.faq}</h2>${copy.faq.map(([q,a])=>detailsRow(q,a)).join('')}</section>
      <section class="manuals"><h2>${t.care}</h2>${order.map(i=>detailsRow('EaseAura '+models[i].name,`<p>${products[i].care}</p><a class="text-link" href="${detail(i)}">${t.details}</a>`)).join('')}</section>
    </div>`;
  }

  function hideMenu(){
    const showing=find('.dropdown:not([hidden])');
    if(showing)showing.hidden=true;
    all('[data-toggle]').forEach(btn=>btn.setAttribute('aria-expanded','false'));
    if(find('.mobile-toggle')) find('.mobile-toggle').innerHTML=icon('menu',24);
    find('.backdrop').hidden=true;
    document.body.classList.remove('menu-open');
  }
  function toggleMenu(button){
    const open=button.getAttribute('aria-expanded')==='true';
    hideMenu();
    if(open)return;
    button.setAttribute('aria-expanded','true');
    find('#'+button.dataset.toggle).hidden=false;
    if(button.dataset.toggle==='mobile')button.innerHTML=icon('close',24);
    document.body.classList.add('menu-open');
    find('.backdrop').hidden=false;
  }
  const simple = q=>q.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^\p{Letter}\d]+/gu,'');
  function searchResults(value=''){
    const key=simple(value);
    const results = catalogOrder.map(i=>{
      const p=products[i];
      const english=i===proIndex?window.proCopy.en:window.productCopy.en[i];
      const extras=models[i].preview?[t.upcoming,...p.specs.flat()]:isKit(i)?[...models[i].aliases,p.searchTerms,english.searchTerms,english.name||models[i].name,
        english.category,window.amazonOffer(country,models[i]).asin]:[english.category,t.colors[i]];
      const source=['EaseAura',models[i].name,p.category,p.type,p.description, ...p.features.flat(),...extras,t.groups[models[i].group]];
      if(!source.some(v=>simple(v).includes(key))&&!simple('EaseAura '+models[i].name).includes(key))return '';
      return `<a class="result" href="${detail(i)}">${image(i)}<span><b>EaseAura ${models[i].name}</b><small>${products[i].category}</small>${price(i)}</span>${icon('right',18)}</a>`;
    }).join('');
    find('#results').innerHTML=results||`<p>${t.noResults}</p>`;
  }
  function pictureStep(step){
    const direction=step===1?'right':'left';
    return `<button class="icon-button" data-picture="${step}" aria-label="${t.gallery} · ${products[proIndex].photoNav[step===1?1:0]}">${icon(direction,18)}</button>`;
  }
  function selectPicture(n){
    const labels=isKit(selected)?products[selected].images:t.imageLabels;
    activePhoto=(n+labels.length)%labels.length;
    all('[data-photo]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.photo)===activePhoto));
    find('.large-photo .gallery-art').outerHTML=galleryImage(selected,activePhoto);
    if(isKit(selected)){
      const thumb=find('[data-photo][aria-pressed=true]');
      const strip=thumb.parentElement;
      strip.scrollLeft=thumb.offsetLeft-(strip.clientWidth-thumb.offsetWidth)/2;
      all('.picture-caption').forEach(e=>e.textContent=labels[activePhoto]+' · '+(activePhoto+1)+' / '+labels.length);
      if(modal.open&&modal.classList.contains('zoom')){
        find('.zoom-frame',modal).classList.remove('magnified');
        find('.zoom-frame',modal).innerHTML=galleryImage(selected,activePhoto);
      }
    }
  }
  function openDialog(type,film=null) {
    hideMenu();
    const title=film?film.title:type==='regions'?t.region:type==='languages'?t.language:type==='search'?t.search:models[selected].name;
    modal.className=type+(type==='zoom'&&isKit(selected)?' pro-zoom':'');
    let body='';
    if(film){
      body=film.player;
    }else if(type==='regions'||type==='languages'){
      body=preferenceOptions(type);
    }else if(type==='search'){
      body=`<div class="searchbox">${icon('search')}<input type="search" aria-label="${t.placeholder}" placeholder="${t.placeholder}" autocomplete="off" autofocus></div><div id="results" aria-live="polite"></div>`;
    }else{
      const n=models[selected].preview?0:Number(find('[data-photo][aria-pressed=true]').dataset.photo);
      body=`<div class="zoom-frame">${galleryImage(selected,n)}</div>`;
      if(isKit(selected)){
        const captions=products[selected].images;
        body+=`<div class="gallery-nav">${pictureStep(-1)}<span class="picture-caption">${captions[n]} · ${n+1} / ${captions.length}</span>${pictureStep(1)}</div>`;
      }
    }
    modal.innerHTML=`<div class="modal-head"><h2 id="modal-title">${title}</h2><button class="icon-button" data-close aria-label="${t.close}">${icon('close',23)}</button></div>${body}`;
    if(type==='search'){
      searchResults();
      const input=find('input',modal);
      input.addEventListener('input',()=>searchResults(input.value));
      input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)find('.result',modal)?.click()});
    }
    modal.showModal();
    if(film)media.start(modal);
  }
  function route() {
    const previousProduct=selected, previousPhoto=activePhoto;
    const detailState=isKit(selected) ? window.proDetails.position(main) : null;
    const [,code,section,requested]=location.hash.toLowerCase().split('/');
    let last='';
    try{last=localStorage.getItem('easeaura-region')}catch{}
    [lang,country]=readChoice(code)||readChoice(last)||['en','US'];
    try{localStorage.setItem('easeaura-region',localeCode())}catch{}
    const pro=window.proCopy[lang];
    models[womenIndex].name=window.womenCopy[lang].name;
    t={...window.locales[lang],...window.shopCopy[lang],groups:[...window.locales[lang].groups,pro.category,window.shopCopy[lang].styling]};
    copy={...window.brandCopy[lang],faq:window.brandCopy[lang].faq.map(row=>[...row])};
    copy.faq[0][1]=pro.faq;
    copy.faq.unshift(t.faqStore);
    products=[...window.productCopy[lang].map(p=>({...p})),{...pro,features:[...pro.features,[pro.motorName,pro.motorDescription]]}];
    const upcoming=[...window.previewMen[lang],...window.previewWomen[lang]];
    products.push(...upcoming.map((p,j)=>({...p,category:t.groups[previews[j].group]})));
    products[womenIndex].photoNav=pro.photoNav;
    products[womenIndex].story=window.womenStory[lang];
    if(country==='GB'&&lang==='en')products[3].description=products[3].description.replace('shape bangs','shape a fringe');
    const nextPage=['products','support','about','technology'].includes(section)?section:'home';
    if(page!==nextPage){ slide=proIndex; group=0; }
    page=nextPage;
    // Preserve product links shared before the women's kit replaced Silk S1.
    const legacy=page==='products'&&requested==='silk-s1';
    const slug=legacy?models[womenIndex].slug:requested;
    selected=page==='products'?models.findIndex(m=>m.slug===slug):-1;
    if(legacy||code==='zh-cn'){
      const destination=selected>=0?detail(selected):url(page==='home'?'':page);
      try{history.replaceState(history.state,'',destination)}catch{}
    }
    activePhoto=0;
    document.documentElement.lang=localeCode();
    const heading=selected>=0?models[selected].name+' '+products[selected].type:page==='home'?t.title:t[page];
    document.title='EaseAura | '+heading;
    find('meta[name="description"]').content=selected>=0?products[selected].description:page==='technology'?pro.motorName+' · '+pro.motorBenefits+' '+pro.motor:media.slogan+' '+copy.storyLead;
    modal.close();
    hideMenu();
    navigation();
    main.innerHTML=page==='home'?home():
        page==='products'?(selected>=0?productPage(selected):catalog()):
        page==='support'?support():brandPage(page==='technology');
    let scrollTop=0;
    if(isKit(selected)){
      if(previousProduct===selected&&previousPhoto)selectPicture(previousPhoto);
      scrollTop=window.proDetails.bind(main,window.aplusCopy[lang],previousProduct===selected?detailState:null);
    }
    if(page==='home'&&slide===2)find('.hero').classList.add('dark');
    window.scrollTo(0,scrollTop);
  }
  document.addEventListener('click',e=>{
    const target=e.target.closest('a, button, .backdrop');
    if(e.target===modal){
      const r=modal.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
    }
    if(e.target.closest('.pro-zoom .zoom-frame')){
      const frame=find('.zoom-frame',modal);
      const magnified=frame.classList.toggle('magnified');
      if(magnified){
        const rect=frame.getBoundingClientRect();
        frame.scrollLeft=(e.clientX-rect.left)*2-rect.width/2;
        frame.scrollTop=(e.clientY-rect.top)*2-rect.height/2;
      }
      return;
    }
    if(!target)return;
    const a=target.dataset;
    if(a.film){
      const i=models.findIndex(m=>m.slug===a.film);
      if(isKit(i))openDialog('film-player',filmFor(i));
      return;
    }
    if(a.toggle){toggleMenu(target);return}
    if(a.open){openDialog(a.open);return}
    if(a.close!==undefined){modal.close();return}
    if(target.matches('.backdrop')){hideMenu();return}
    if(target.matches('a[href^="#/"]')){
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      modal.close();
      hideMenu();
      if(target.hash===location.hash){
        if(target.matches('.market'))return;
        if(target.hash===url('products'))group=0;
        route();
      }
      return;
    }
    if(a.step){chooseSlide(slide+Number(a.step))}
    if(a.slide!==undefined){chooseSlide(Number(a.slide))}
    if(a.filter!==undefined){
      group=Number(a.filter);
      all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===target));
      all('[data-group]').forEach(el=>el.hidden=!!group&&Number(el.dataset.group)!==group);
    }
    if(a.photo!==undefined)selectPicture(Number(a.photo));
    if(a.picture)selectPicture(activePhoto+Number(a.picture));
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!modal.open){
      const toggle=find('[data-toggle][aria-expanded=true]');
      if(toggle){hideMenu();toggle.focus()}
    }
    if((e.target.closest('.pro-gallery')||e.target.closest('.pro-zoom'))&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();selectPicture(activePhoto+(e.key==='ArrowLeft'?-1:1));
    }
    if(e.target.closest('.hero')&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();chooseSlide(slide+(e.key==='ArrowLeft'?-1:1));
      find('[data-slide][aria-pressed=true]').focus({preventScroll:true});
    }
  });
  let finger;
  main.addEventListener('touchstart',e=>{
    finger=e.target.closest('.hero, .pro-gallery .large-photo')&&e.touches.length===1?e.touches[0]:null;
  },{passive:true});
  main.addEventListener('touchend',e=>{
    if(!finger)return;
    const dx=e.changedTouches[0].clientX-finger.clientX;
    const dy=e.changedTouches[0].clientY-finger.clientY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){
      const step=dx>0?-1:1;
      if(e.target.closest('.pro-gallery'))selectPicture(activePhoto+step);
      else chooseSlide(slide+step);
    }
    finger=null;
  },{passive:true});
  header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))hideMenu()});
  matchMedia('(max-width: 900px)').addEventListener('change',hideMenu);
  window.addEventListener('hashchange',route);
  route();
})();
