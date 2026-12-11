(() => {
  const pageMap = {
    'index-4.html': 'index.html',
    'about-1.html': 'about.html',
    'about-2.html': 'about.html',
    'about-3.html': 'about.html',
    'about-4.html': 'about.html',
    'about-5.html': 'about.html',
    'services-1.html': 'services.html',
    'services-2.html': 'services.html',
    'services-3.html': 'services.html',
    'services-4.html': 'services.html',
    'services-5.html': 'services.html',
    'services-details.html': 'services-details.html',
    'services-details-1.html': 'services-details.html',
    'services-details-2.html': 'services-details.html',
    'services-details-3.html': 'services-details.html',
    'services-details-4.html': 'services-details.html',
    'services-details-5.html': 'services-details.html',
    'contact-1.html': 'contact.html',
    'contact-2.html': 'contact.html'
  };

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const file = href.split(/[?#]/)[0];
    if (pageMap[file]) {
      link.setAttribute('href', pageMap[file]);
    }
    if (href === 'mailto:hello@aleric.com') {
      link.setAttribute('href', 'mailto:hello@tevtechnology.com');
    }
  });

  document.querySelectorAll('img[alt]').forEach((image) => {
    const alt = image.getAttribute('alt');
    if (alt && alt.toLowerCase().includes('orisa')) {
      image.setAttribute('alt', alt.replace(/orisa/gi, 'TEV Technology'));
    }
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    node.nodeValue = node.nodeValue
      .replace(/Orisa/g, 'TEV Technology')
      .replace(/orisa/g, 'TEV Technology')
      .replace(/hello@orisa\.com/g, 'hello@tevtechnology.com')
      .replace(/sale@orisa\.com/g, 'sales@tevtechnology.com')
      .replace(/hello@aleric\.com/g, 'hello@tevtechnology.com');
  });

  document.title = document.title
    .replace(/Orisa/g, 'TEV Technology')
    .replace(/orisa/g, 'TEV Technology');

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute('content', 'TEV Technology — AI, technology, and digital solutions for modern businesses.');
  }
})();
