/* Rastreamento — usa dataLayer (GTM) e, se existirem, gtag (GA4) e fbq (Meta Pixel). */
(function(){
  window.dataLayer = window.dataLayer || [];
  function track(name, params){
    params = params || {};
    window.dataLayer.push(Object.assign({event: name}, params));
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (typeof window.fbq === 'function') {
      if (name === 'ticket_click' || name === 'outbound_ticket_click') window.fbq('track', 'InitiateCheckout', params);
      else if (name === 'view_ticket_page') window.fbq('track', 'ViewContent', params);
    }
  }
  window.TCM_track = track;

  // Visualização da página de ingressos
  if (document.body.dataset.page === 'ingressos') track('view_ticket_page', {page_path: location.pathname});

  // Cliques nos botões de compra + links externos de compra
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[data-cta]');
    if (!a) return;
    var p = {cta_location: a.dataset.cta, page_path: location.pathname, link_url: a.href};
    track('ticket_click', p);
    if (a.hasAttribute('data-external-ticket')) track('outbound_ticket_click', p);
  });

  // Compra concluída: quando houver checkout próprio/página de obrigado, chame:
  //   TCM_track('purchase', {transaction_id:'ID', value: 1477, currency:'BRL', items:[{item_name:'Prata Plus'}]})
  // Na Hotmart, configure o pixel/GA4 no próprio produto ou use a página de obrigado para disparar este evento.
})();
