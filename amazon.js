// Each marketplace can use its own ASIN. Blank entries open a local model search.
// The three-in-one listing varies by market, independently of display language.
window.amazonCatalog = {
  US: { currency: "USD", host: "www.amazon.com",    "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  GB: { currency: "GBP", host: "www.amazon.co.uk",  "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  DE: { currency: "EUR", host: "www.amazon.de",     "pro-7000": "B0HP9ZC4C8", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  FR: { currency: "EUR", host: "www.amazon.fr",     "pro-7000": "B0HWFC99ZH", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  IT: { currency: "EUR", host: "www.amazon.it",     "pro-7000": "B0GVPRFLGT", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" },
  ES: { currency: "EUR", host: "www.amazon.es",     "pro-7000": "B0GW667F64", "arc-pro": "", "pro-7000-women": "B0HXMDHGKZ", "edge-c1": "", "aircut-h1": "", "bare-b1": "" }
};

// Brand-supplied display prices. Values are fixed by currency, not live FX rates.
window.productPrices = {
  'pro-7000':       { USD: 29.99, GBP: 29.99, EUR: 29.99 },
  'pro-7000-women': { USD: 39.99, GBP: 39.99, EUR: 39.99 }
};

window.amazonOffer = function (marketCode, model) {
  const market = window.amazonCatalog[marketCode];
  const {host, currency} = market;
  const amount = window.productPrices[model.slug]?.[currency];
  const asin = (market[model.slug] || '').trim().toUpperCase();
  const direct = /^[A-Z0-9]{10}$/.test(asin);
  const path = direct ? '/dp/' + asin + '?th=1' : '/s?k=' + encodeURIComponent('EaseAura ' + model.name);
  return { host, currency, amount, asin, direct, url: 'https://' + host + path };
};
