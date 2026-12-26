// Keep the existing GA4 measurement ID; do not pollute reports with local/preview visits.
if (location.hostname === 'worththeclickofficial.netlify.app' && location.protocol === 'https:') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){window.dataLayer.push(arguments);};
  window.gtag('js', new Date());
  window.gtag('config', 'G-VB7MZ4W1ML');
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-VB7MZ4W1ML';
  document.head.appendChild(script);
}
