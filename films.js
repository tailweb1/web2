// Shared brand copy and the two original PRO Series 7000 films.
window.easeAuraMedia = (() => {
  const slogan = 'Inner Ease, Outer Aura.';
  const email = 'support@easeaura.store';
  const copy = {
    en: {
      play:'Watch video', support:'After-sales support',
      help:'Need help with your EaseAura product? Email us with the model and a brief description of the issue. Include your order number if you have it.',
      trimmer:'See how the three attachments trim nose hair, tidy eyebrows and define a beard line.',
      shaver:'See how to switch heads for facial and body care, then rinse them clean.',
      retry:'Open video in a new tab'
    },
    de: {
      play:'Video ansehen', support:'Kundenservice',
      help:'Du hast Fragen zu deinem EaseAura-Produkt? Schreib uns, welches Modell du hast und worum es geht. Gib wenn möglich auch deine Bestellnummer an.',
      trimmer:'Mit den drei Aufsätzen kannst du Nasenhaare kürzen, Augenbrauen formen und Bartkonturen nachziehen.',
      shaver:'So wechselst du die Aufsätze für Gesicht und Körper und spülst sie nach der Anwendung ab.',
      retry:'Video in neuem Tab öffnen'
    },
    fr: {
      play:'Voir la vidéo', support:'Service après-vente',
      help:'Besoin d’aide avec votre produit EaseAura ? Indiquez le modèle et décrivez le problème par e-mail. Ajoutez votre numéro de commande si vous l’avez.',
      trimmer:'Découvrez les trois embouts pour couper les poils du nez, soigner les sourcils et dessiner les contours de la barbe.',
      shaver:'Découvrez comment changer les têtes pour le visage et le corps, puis les rincer après usage.',
      retry:'Ouvrir la vidéo dans un nouvel onglet'
    },
    it: {
      play:'Guarda il video', support:'Assistenza post-vendita',
      help:'Hai bisogno di aiuto con il tuo prodotto EaseAura? Scrivici indicando il modello e descrivendo il problema. Se disponibile, aggiungi il numero d’ordine.',
      trimmer:'Scopri come usare le tre testine per accorciare i peli del naso, regolare le sopracciglia e rifinire la barba.',
      shaver:'Scopri come cambiare le testine per viso e corpo e come risciacquarle dopo l’uso.',
      retry:'Apri il video in una nuova scheda'
    },
    es: {
      play:'Ver vídeo', support:'Servicio posventa',
      help:'¿Necesitas ayuda con tu producto EaseAura? Envíanos un correo con el modelo y una breve descripción del problema. Si tienes el número de pedido, inclúyelo también.',
      trimmer:'Descubre cómo usar los tres cabezales para recortar el vello nasal, arreglar las cejas y perfilar la barba.',
      shaver:'Aprende a cambiar los cabezales para el rostro y el cuerpo y a aclararlos después de usarlos.',
      retry:'Abrir el vídeo en otra pestaña'
    },
    zh: {
      play:'观看视频', support:'售后服务',
      help:'使用 EaseAura 产品时遇到问题？请在邮件中注明产品型号，简要描述问题。如有订单号，也请一并附上。',
      trimmer:'看看如何用三种刀头修剪鼻毛、整理眉形和勾勒胡须轮廓。',
      shaver:'了解如何更换面部和身体护理刀头，以及使用后如何冲洗刀头。',
      retry:'在新标签页中打开视频'
    }
  };
  const films = {
    'pro-7000': {key:'trimmer', duration:'0:45'},
    'pro-7000-women': {key:'shaver', duration:'0:46'}
  };
  const play = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path d="M6 4.5c0-1.3 1.4-2 2.5-1.4l12 7.5c1 .7 1 2.1 0 2.8l-12 7.5C7.4 21.5 6 20.8 6 19.5z" fill="currentColor"/></svg>';
  const mail = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6.5 9 7 9-7"/></svg>';
  function contact(lang,compact=false){
    const c=copy[lang];
    const link=`<a class="support-mail" href="mailto:${email}">${mail}${email}</a>`;
    if(compact)return `<div class="footer-contact"><span>${c.support}</span>${link}</div>`;
    return `<section class="support-contact"><h2>${c.support}</h2><p>${c.help}</p>${link}</section>`;
  }
  function film(slug,lang,type,productLink) {
    const {key,duration}=films[slug], c=copy[lang];
    const base='assets/films/'+slug;
    const title='PRO Series 7000 · '+type;
    const button=`type="button" data-film="${slug}" aria-haspopup="dialog" aria-label="${c.play} · ${title} · ${duration}"`;
    const poster=`<img src="${base}.webp" loading="lazy" decoding="async" alt="" width="1440" height="810">`;
    return {
      title,
      tile:`<button ${button} class="film-tile">
        ${poster}
        <span class="film-caption">
          <span class="film-play">${play}</span>
          <span class="film-label"><span>PRO Series 7000</span><strong>${type}</strong></span>
          <span class="film-duration">${duration}</span>
        </span>
      </button>`,
      hero:`<button ${button} class="hero-watch">${play}${c.play}</button>`,
      detail:`<button ${button} class="product-watch"><span>${poster}${play}</span>${c.play}<small>${duration}</small></button>`,
      player:`<video src="${base}.mp4" poster="${base}.webp" controls playsinline preload="none"
          aria-label="${title}" aria-describedby="film-description"></video>
        <div class="film-notes">
          <div><p id="film-description">${c[key]}</p>
            <a class="film-fallback" hidden href="${base}.mp4" target="_blank" rel="noopener">${c.retry}</a>
          </div>
          ${productLink}
        </div>`
    };
  }
  function start(dialog){
    const video=dialog.querySelector('video');
    const fallback=dialog.querySelector('.film-fallback');
    video.addEventListener('error',()=>{fallback.hidden=false},{once:true});
    // Covers the close button, Escape, backdrop clicks and hash navigation.
    dialog.addEventListener('close',()=>{
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
    },{once:true});
    // Only invoked in response to a user click. Controls remain usable if play is blocked.
    video.play().catch(()=>{if(video.error)fallback.hidden=false});
  }
  return {slogan, contact, film, start};
})();
