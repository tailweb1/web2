// Each marketplace can use its own ASIN. Blank entries open a local model search.
// Each PRO Series 7000 kit uses its own ASIN across the six storefronts.
window.amazonCatalog = {
  US: { host: "www.amazon.com",    "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  GB: { host: "www.amazon.co.uk",  "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  DE: { host: "www.amazon.de",     "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  FR: { host: "www.amazon.fr",     "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  IT: { host: "www.amazon.it",     "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  ES: { host: "www.amazon.es",     "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" }
};

window.amazonOffer = function (marketCode, model) {
  const market = window.amazonCatalog[marketCode];
  const host = market.host;
  const asin = (market[model.slug] || '').trim().toUpperCase();
  const direct = /^[A-Z0-9]{10}$/.test(asin);
  const path = direct ? '/dp/' + asin + '?th=1' : '/s?k=' + encodeURIComponent('EaseAura ' + model.name);
  return { host, asin, direct, url: 'https://' + host + path };
};
