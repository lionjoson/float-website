(function () {
  'use strict';
  var sandboxLinks = {
    mainland: 'https://buy.stripe.com/test_bJe5kCdE5ffI9HP7lC9Ve01',
    overseas: 'https://buy.stripe.com/test_5kQfZg6bD3x0dY50Xe9Ve02'
  };
  if (new URLSearchParams(window.location.search).get('checkout') !== 'test') return;

  var checkoutAvailable = false;
  document.querySelectorAll('[data-sandbox-market]').forEach(function (link) {
    var checkout = sandboxLinks[link.dataset.sandboxMarket];
    if (!checkout || !/^https:\/\/buy\.stripe\.com\/test_[A-Za-z0-9]+$/.test(checkout)) return;
    link.href = checkout;
    link.hidden = false;
    checkoutAvailable = true;
  });

  if (checkoutAvailable) {
    document.querySelector('[data-purchase-pending]').hidden = true;
    document.querySelector('[data-purchase-sandbox]').hidden = false;
  }
})();
