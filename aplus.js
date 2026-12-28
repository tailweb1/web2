(() => {
  'use strict';
  // The facial kit uses D-prefixed artwork. The women's set uses numbers 1–11.
  const source = key => `assets/${/^D/.test(key)?'pro-7000':'pro-7000-women'}/aplus/${key}.jpg`;
  const full = key => `<img loading="lazy" decoding="async" src="${source(key)}" width="1464" height="600" alt="">`;
  const techKeys = ['D2', 'D14', 'D7', 'D8'];

  // Show selected regions of the supplied artwork with native, translated captions.
  // Coordinates are relative to the source JPEG, which remains intact in the viewer.
  function crop(key, x, y, w, h) {
    const fullWidth = key === 'D15' ? 600 : 1464;
    return `<span class="ap-crop" style="aspect-ratio:${w}/${h}">
      <img loading="lazy" decoding="async" alt="" src="${source(key)}"
           style="width:${100*fullWidth/w}%;left:${-100*x/w}%;top:${-100*y/h}%">
    </span>`;
  }

  function markup(c, p, t, icon, buy) {
    const view = (key, title, content) =>
      `<button type="button" class="ap-art" data-ap-image="${key}" data-ap-title="${title}"
        aria-label="${c.view} · ${title}" aria-haspopup="dialog" aria-controls="ap-dialog">
          ${content}<span class="ap-expand">${icon('zoom',20)}</span>
      </button>`;
    const story = p.story;
    const features = story ? story.tabs.map(([title,text],i)=>[p.tabNames[i],title,text]) : c.tech;
    const tabs = features.map(([name], i) =>
      `<button role="tab" type="button" data-ap-tab="${i}" id="ap-tab-${i}"
        aria-controls="ap-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${name}</button>`
    );
    const panels = features.map(([, title, text], i) => {
      const key = story ? String(i+3) : techKeys[i];
      return `<div class="ap-panel" role="tabpanel" id="ap-panel-${i}" aria-labelledby="ap-tab-${i}" ${i===0?'':'hidden'}>
        ${view(key, title, full(key))}
        <div><h3>${title}</h3>${key==='D14'?`<p class="motor-benefits">${p.motorBenefits}</p>`:''}<p>${text}</p></div>
      </div>`;
    });

    const selector = `<section class="ap-tech">
        <h2 id="ap-tech-title">${story?story.title:c.techTitle}</h2>
        <div class="ap-tabs" role="tablist" aria-labelledby="ap-tech-title">${tabs.join('')}</div>
        ${panels.join('')}
      </section>`;

    return `<section id="pro-features" class="aplus${story?' ap-women':''}" aria-labelledby="ap-title">
      ${story ? womenDetails(p,t,view,selector,buy) : facialDetails(c,p,view,selector,buy)}
      <dialog id="ap-dialog" aria-labelledby="ap-name">
        <div class="ap-heading"><h2 id="ap-name" aria-live="polite"></h2>
          <button type="button" class="icon-button" data-ap-close aria-label="${t.close}" autofocus>${icon('close')}</button>
        </div>
        <div class="ap-frame" tabindex="0" role="group" aria-label="${t.gallery}"></div>
        <div class="ap-tools">
          <button class="icon-button" type="button" data-ap-step="-1" aria-label="${p.photoNav[0]}">${icon('left')}</button>
          <span class="ap-position"></span>
          <button class="icon-button" type="button" data-ap-step="1" aria-label="${p.photoNav[1]}">${icon('right')}</button>
          <button type="button" data-ap-zoom aria-pressed="false">${c.zoom}</button>
        </div>
      </dialog>
    </section>`;
  }

  function facialDetails(c,p,view,selector,buy) {
    const areas = c.areas.map((name, i) => {
      const x = [756, 997, 1240][i%3], y = [76, 251, 424][Math.floor(i/3)];
      return `<li>${crop('D4', x, y, 187, 116)}${name}</li>`;
    });
    return `<div class="ap-banner">
        ${view('D1-2', c.introTitle, crop('D1-2', 797, 0, 667, 600))}
        <div class="ap-banner-text">
          <span>EaseAura PRO Series 7000</span>
          <h2 id="ap-title" tabindex="-1">${c.introTitle}</h2>
          <p>${c.introBody}</p>
        </div>
      </div>
      <section class="ap-uses" aria-labelledby="ap-uses-title">
        <div>
          <h2 id="ap-uses-title">${c.usesTitle}</h2>
          <p>${c.usesBody}</p>
          ${view('D4', c.usesTitle, crop('D4', 0, 267, 724, 333))}
        </div>
        <ul>${areas.join('')}</ul>
      </section>
      ${selector}
      <section class="ap-tips">
        <h2>${c.tipsTitle}</h2>
        <div>${c.tips.map(([title, text], i) =>
          `<article>
            ${i===0 ? view('D15',title,crop('D15', 8, 192, 588, 178)) : view('D9',title,crop('D9', 583, 30, 854, 425))}
            <h3>${title}</h3><p>${text}</p>
          </article>`
        ).join('')}</div>
      </section>
      <div class="ap-banner ap-end">
        ${view('D1', c.closing, crop('D1', 837, 0, 627, 600))}
        <div class="ap-banner-text">
          <span>${c.closing}</span>
          <h2>PRO Series 7000</h2>
          ${buy}
        </div>
      </div>`;
  }

  function womenDetails(p,t,view,selector,buy) {
    const story = p.story;
    const intro = p.headline.replace('|',document.documentElement.lang.startsWith('zh')?'':' ');
    const lifestyle = [37,390,742,1095].map(x=>crop('10',x,134,332,355)).join('');
    return `<div class="ap-banner">
        ${view('1',intro,crop('1',674,0,790,600))}
        <div class="ap-banner-text">
          <span>EaseAura ${p.name}</span>
          <h2 id="ap-title" tabindex="-1">${intro}</h2>
          <p>${story.intro}</p>
        </div>
      </div>
      <section class="ap-uses ap-kit">
        <div><h2>${t.box}</h2><p>${p.box}</p></div>
        ${view('2',t.box,full('2'))}
      </section>
      ${selector}
      <section class="ap-tips">
        <h2>${story.tipsTitle}</h2>
        <div>${story.tips.map(([title, text], i)=>`<article>
          ${i===0 ? view('8',title,crop('8',264,274,520,260)) : view('9',title,crop('9',698,86,766,383))}
          <h3>${title}</h3><p>${text}</p>
        </article>`).join('')}</div>
      </section>
      <section class="ap-travel">
        <h2>${story.travel}</h2>
        <p>${p.features[1][1]} ${p.features[3][1]}</p>
        ${view('10',story.travel,`<span class="ap-scenes">${lifestyle}</span>`)}
      </section>
      <div class="ap-banner ap-end">
        ${view('11',t.care,crop('11',604,0,644,532))}
        <div class="ap-banner-text">
          <span>${p.features[2][0]}</span>
          <h2>${t.care}</h2>
          <p>${p.care}</p>
          ${buy}
        </div>
      </div>`;
  }

  // Keep the current section in view when the market picker changes the language.
  const sections = '.ap-banner,.ap-uses,.ap-tech,.ap-tips,.ap-travel';
  function position(main) {
    const top = Math.min(innerHeight * .35, 260);
    const blocks = Array.from(main.querySelectorAll(sections));
    const block = blocks.findIndex(section => {
      const rect = section.getBoundingClientRect();
      return rect.top <= top && rect.bottom > 0;
    });
    return {
      block, offset: block < 0 ? 0 : blocks[block].getBoundingClientRect().top,
      tab: Number(main.querySelector('[data-ap-tab][aria-selected=true]').dataset.apTab)
    };
  }

  function bind(main, c, state) {
    const root = main.querySelector('.aplus');
    const tabs = Array.from(root.querySelectorAll('[data-ap-tab]'));
    const images = Array.from(root.querySelectorAll('[data-ap-image]'));
    const dialog = root.querySelector('#ap-dialog');
    const frame = dialog.querySelector('.ap-frame');
    const artwork = new Image();
    const zoom = dialog.querySelector('[data-ap-zoom]');
    let current = 0;

    main.querySelector('.ap-jump').addEventListener('click', () => {
      root.querySelector('#ap-title').focus({preventScroll:true});
      root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
    function activate(target) {
      tabs.forEach(tab => {
        const selected = tab === target;
        tab.setAttribute('aria-selected', selected);
        tab.tabIndex = selected ? 0 : -1;
        root.querySelector('#'+tab.getAttribute('aria-controls')).hidden = !selected;
      });
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', e => {
        const next = {ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
        if(next===undefined) return;
        e.preventDefault();
        activate(tabs[next]);
        tabs[next].focus();
      });
    });

    function setZoom(enlarge, point) {
      const box = point && artwork.getBoundingClientRect();
      const x = box ? (point.clientX-box.left)/box.width : .5;
      const y = box ? (point.clientY-box.top)/box.height : .5;
      frame.classList.toggle('ap-enlarged',enlarge);
      zoom.setAttribute('aria-pressed',enlarge);
      zoom.textContent = enlarge ? c.fit : c.zoom;
      frame.scrollLeft = enlarge ? artwork.clientWidth*x-frame.clientWidth/2 : 0;
      frame.scrollTop = enlarge ? artwork.clientHeight*y-frame.clientHeight/2 : 0;
    }
    function show(n) {
      current = (n+images.length)%images.length;
      const {apImage:key, apTitle:title} = images[current].dataset;
      dialog.classList.toggle('ap-small', key==='D15');
      dialog.querySelector('#ap-name').textContent = title;
      dialog.querySelector('.ap-position').textContent = `${current+1} / ${images.length}`;
      artwork.src = source(key);
      artwork.alt = 'PRO Series 7000 · '+title;
      artwork.style.setProperty('--original',key==='D15'?'600px':'1464px');
      setZoom(false);
    }
    images.forEach((button, i) => button.addEventListener('click', () => {
      frame.append(artwork);
      show(i);
      dialog.showModal();
    }));
    dialog.addEventListener('close', () => {if(!dialog.open) artwork.remove()});
    dialog.querySelectorAll('[data-ap-step]').forEach(b => b.addEventListener('click', () => show(current+Number(b.dataset.apStep))));
    dialog.querySelector('[data-ap-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if(e.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
    });
    const enlarged = () => frame.classList.contains('ap-enlarged');
    zoom.addEventListener('click', () => setZoom(!enlarged()));
    artwork.addEventListener('click', e => setZoom(!enlarged(), e));
    dialog.addEventListener('keydown', e => {
      if((e.key!=='ArrowRight' && e.key!=='ArrowLeft') || (enlarged() && e.target===frame)) return;
      e.preventDefault();
      show(current+(e.key==='ArrowRight'?1:-1));
    });
    let finger;
    frame.addEventListener('touchstart',e => {
      finger = !enlarged() && e.touches.length===1 ? e.touches[0] : null;
    },{passive:true});
    frame.addEventListener('touchend',e => {
      if(!finger) return;
      const dx=e.changedTouches[0].clientX-finger.clientX;
      const dy=e.changedTouches[0].clientY-finger.clientY;
      if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) show(current+(dx<0?1:-1));
      finger=null;
    },{passive:true});
    if(state?.tab) activate(tabs[state.tab]);
    if(state && state.block>=0) {
      const anchor = root.querySelectorAll(sections)[state.block];
      return window.scrollY + anchor.getBoundingClientRect().top - state.offset;
    }
    return 0;
  }
  window.proDetails = {markup, bind, position};
})();
