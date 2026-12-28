// Direct checkout is configured separately from Amazon. Supply public hosted
// checkout URLs only. Each checkout provider must enforce stock and price.
const emptyStock = () => Object.fromEntries(Object.keys(window.amazonCatalog).map(country =>
  [country, {stock:0, checkout:''}]
));
window.storeInventory = {
  'pro-7000': emptyStock(),
  'pro-7000-women': emptyStock(),
  'arc-pro': emptyStock(),
  'edge-c1': emptyStock(),
  'aircut-h1': emptyStock(),
  'bare-b1': emptyStock(),
  'orbit-x4': emptyStock(),
  'glide-x4': emptyStock(),
  'trim-546': emptyStock(),
  'luma-517': emptyStock(),
  'veil-7100': emptyStock(),
  'airfold-6': emptyStock()
};

window.storeCheckout = function(slug,country) {
  const item = window.storeInventory[slug]?.[country];
  if(!Number.isSafeInteger(item?.stock) || item.stock<=0 || !item.checkout) return null;
  try {
    const url=new URL(item.checkout);
    if(url.protocol==='https:' && !url.username && !url.password) return url.href;
  } catch {}
  return null;
};

// Calendar dates (UTC) of the first successful www.easeaura.store deployments.
// These are website dates only, not product invention or rights registration dates.
window.storePublished = {
  site:'2026-01-26',
  pages:{
    'arc-pro':'2026-12-28', 'edge-c1':'2026-12-28', 'aircut-h1':'2026-12-28',
    'bare-b1':'2026-12-28', 'pro-7000':'2026-12-28', 'pro-7000-women':'2026-12-28',
    'orbit-x4':'2026-12-28', 'glide-x4':'2026-12-28', 'trim-546':'2026-12-28',
    'luma-517':'2026-12-28', 'veil-7100':'2026-12-28', 'airfold-6':'2026-12-28'
  }
};

window.shopCopy = {
  en: {
    styling:'Hair Styling', renderNote:'Product rendering. Final design and specifications may change.',
    options:'Where to buy', store:'Buy from EaseAura', out:'Out of stock', searchAmazon:'Search Amazon',
    site:'Website first published', page:'Page first published', upcoming:'Coming soon',
    faqStore:['Can I buy directly from EaseAura?', 'Check the EaseAura option on the product page. When in stock, it takes you to checkout. Amazon has separate inventory and pricing.']
  },
  de: {
    styling:'Haarstyling', renderNote:'Produktvisualisierung. Design und technische Daten können sich noch ändern.',
    options:'Kaufoptionen', store:'Bei EaseAura kaufen', out:'Nicht auf Lager', searchAmazon:'Auf Amazon suchen',
    site:'Website erstmals veröffentlicht', page:'Seite erstmals veröffentlicht', upcoming:'Demnächst',
    faqStore:['Kann ich direkt bei EaseAura kaufen?', 'Wähle auf der Produktseite den Kauf bei EaseAura. Ist der Artikel auf Lager, gelangst du zur Kasse. Bei Amazon können Preis und Verfügbarkeit abweichen.']
  },
  fr: {
    styling:'Coiffure', renderNote:'Visuel de présentation. Le design et les caractéristiques peuvent encore évoluer.',
    options:'Où acheter', store:'Acheter chez EaseAura', out:'Rupture de stock', searchAmazon:'Rechercher sur Amazon',
    site:'Mise en ligne du site', page:'Mise en ligne de la page', upcoming:'Bientôt disponible',
    faqStore:['Puis-je acheter directement chez EaseAura ?', 'Sur la fiche produit, choisissez EaseAura pour passer au paiement lorsque le produit est en stock. Le prix et la disponibilité sur Amazon peuvent varier.']
  },
  it: {
    styling:'Styling capelli', renderNote:'Immagine illustrativa. Il design e le specifiche possono cambiare.',
    options:'Dove acquistare', store:'Acquista da EaseAura', out:'Esaurito', searchAmazon:'Cerca su Amazon',
    site:'Prima pubblicazione del sito', page:'Prima pubblicazione della pagina', upcoming:'In arrivo',
    faqStore:['Posso acquistare direttamente da EaseAura?', 'Se il prodotto è disponibile, scegli EaseAura nella pagina del prodotto per procedere al pagamento. Prezzo e disponibilità su Amazon possono variare.']
  },
  es: {
    styling:'Peinado', renderNote:'Imagen ilustrativa. El diseño y las especificaciones pueden cambiar.',
    options:'Dónde comprar', store:'Comprar en EaseAura', out:'Agotado', searchAmazon:'Buscar en Amazon',
    site:'Primera publicación del sitio', page:'Primera publicación de la página', upcoming:'Próximamente',
    faqStore:['¿Puedo comprar directamente en EaseAura?', 'Si el producto está disponible, elige EaseAura en la página del producto para pasar al pago. El precio y la disponibilidad en Amazon pueden variar.']
  },
  zh: {
    styling:'美发造型', renderNote:'图片为产品效果图，外观与参数以正式上市版本为准。',
    options:'购买方式', store:'EaseAura 官网购买', out:'暂无库存', searchAmazon:'在亚马逊搜索',
    site:'官网首次发布', page:'本页上线', upcoming:'即将上市',
    faqStore:['可以直接在 EaseAura 官网购买吗？','可以在产品详情页查看官网库存。有货时，选择「EaseAura 官网购买」即可进入结算。官网与亚马逊的库存和价格分别管理。']
  }
};
