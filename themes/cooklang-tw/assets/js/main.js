// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
        mobileMenu.classList.add('hidden');
      }
    });
  }
});

// Carry the campaign tag of a link that led here (?utm_source=…) on to our own
// links, so that cook.md can count what an ad or a newsletter brought. The tag
// travels in the addresses only: nothing is stored in the browser.
(function() {
  const here = new URLSearchParams(window.location.search);
  if (!here.get('utm_source')) return;

  const tags = ['utm_source', 'utm_medium', 'utm_campaign'].filter(function(tag) { return here.get(tag); });
  const hosts = [window.location.hostname, 'cooklang.org', 'cook.md'];

  function carryTag(link) {
    if (!/^https?:$/.test(link.protocol) || !hosts.includes(link.hostname)) return;
    // "#section" on this page, and "https://cook.md/https://…", where the rest
    // of the address is a recipe to convert.
    if ((link.getAttribute('href') || '').startsWith('#') || link.pathname.startsWith('/http')) return;

    const url = new URL(link.href);
    if (url.searchParams.has('utm_source')) return;

    tags.forEach(function(tag) { url.searchParams.set(tag, here.get(tag)); });
    link.href = url.href;
  }

  document.addEventListener('DOMContentLoaded', function() {
    Array.from(document.links).forEach(carryTag);
  });

  // Links added later, such as search results.
  ['click', 'auxclick'].forEach(function(type) {
    document.addEventListener(type, function(event) {
      const link = event.target.closest && event.target.closest('a[href]');
      if (link) carryTag(link);
    }, true);
  });
})();
