(() => {
  'use strict';

  const base = 'assets/imgs/tev-digital/';
  const setSrc = (elements, files, altPrefix) => {
    elements.forEach((el, i) => {
      el.setAttribute('src', base + files[i % files.length]);
      el.setAttribute('alt', `${altPrefix} — TEV DIGITAL`);
    });
  };

  const replaceBackgrounds = (selector, files) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.setAttribute('data-background', base + files[i % files.length]);
    });
  };

  const page = location.pathname.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === 'index-4.html') {
    setSrc([...document.querySelectorAll('.sec-1-home-4__card img')], ['tev-01-unsplash.jpg','tev-03-unsplash.jpg','tev-06-unsplash.jpg'], 'Consulting and collaboration');
    setSrc([...document.querySelectorAll('.at-service-card img')], ['tev-05-unsplash.jpg','tev-06-unsplash.jpg','tev-07-unsplash.jpg','tev-08-unsplash.jpg'], 'TEV DIGITAL services');
    setSrc([...document.querySelectorAll('.team-card-2__image img')], ['tev-09-unsplash.jpg','tev-13-unsplash.jpg','tev-08-unsplash.jpg'], 'Consultant profile');
    replaceBackgrounds('.sec-1-home-4', ['tev-03-unsplash.jpg']);
  }

  if (page === 'about.html' || page === 'about-4.html') {
    setSrc([...document.querySelectorAll('.about-4-hero__shot img')], ['tev-01-unsplash.jpg','tev-04-unsplash.jpg','tev-03-unsplash.jpg'], 'TEV DIGITAL team collaboration');
    setSrc([...document.querySelectorAll('.about-4-belief img')], ['tev-06-unsplash.jpg','tev-07-unsplash.jpg','tev-09-unsplash.jpg','tev-12-unsplash.jpg','tev-13-unsplash.jpg'], 'TEV DIGITAL values');
    setSrc([...document.querySelectorAll('.about-4-space__bento img')], ['tev-10-unsplash.jpg','tev-11-unsplash.jpg','tev-14-unsplash.jpg','tev-01-unsplash.jpg'], 'TEV DIGITAL office and team');
  }

  if (page === 'services.html' || page === 'services-4.html') {
    const serviceImages = [
      'tev-05-unsplash.jpg',
      'tev-06-unsplash.jpg',
      'tev-08-unsplash.jpg',
      'tev-12-unsplash.jpg',
      'tev-09-unsplash.jpg',
      'tev-02-unsplash.jpg',
      'tev-13-unsplash.jpg',
      'tev-14-unsplash.jpg'
    ];

    setSrc([...document.querySelectorAll('.svc4-hero__portrait img')], ['tev-06-unsplash.jpg'], 'Corporate training workshop');
    setSrc([...document.querySelectorAll('[data-svc4-float-img]')], ['tev-05-unsplash.jpg'], 'TEV DIGITAL consulting');

    document.querySelectorAll('.svc4-item').forEach((item, i) => {
      const image = serviceImages[i % serviceImages.length];
      setSrc([...item.querySelectorAll('.svc4-item__thumb img')], [image], 'TEV DIGITAL service');
      setSrc([...item.querySelectorAll('.svc4-item__visual img')], [image], 'TEV DIGITAL service delivery');
      item.setAttribute('data-preview', base + image);
    });

    setSrc([...document.querySelectorAll('.svc4-process__media img')], ['tev-01-unsplash.jpg','tev-05-unsplash.jpg','tev-06-unsplash.jpg','tev-12-unsplash.jpg'], 'TEV DIGITAL consulting process');

    setSrc([...document.querySelectorAll('.about-me-slider-thumb img')], [
      'tev-06-unsplash.jpg','tev-05-unsplash.jpg','tev-09-unsplash.jpg','tev-12-unsplash.jpg','tev-14-unsplash.jpg'
    ], 'TEV DIGITAL people and organizational development');

    setSrc([...document.querySelectorAll('main img')], serviceImages, 'TEV DIGITAL consulting, training and human resources');

    document.querySelectorAll('[data-preview]').forEach((item) => {
      const index = [...document.querySelectorAll('.svc4-item')].indexOf(item);
      const image = index >= 0 ? serviceImages[index % serviceImages.length] : serviceImages[0];
      item.setAttribute('data-preview', base + image);
    });

    document.querySelectorAll('img').forEach((img, i) => {
      const src = img.getAttribute('src') || '';
      if (src.includes('assets/imgs/template/logo/')) return;
      if (src.includes('assets/imgs/tev-digital/')) return;
      const image = serviceImages[i % serviceImages.length];
      img.setAttribute('src', base + image);
      img.setAttribute('alt', 'TEV DIGITAL consulting and people development');
    });
  }

  if (page === 'services-details.html' || page === 'services-details-4.html') {
    setSrc([...document.querySelectorAll('.sd4-hero__fig img')], ['tev-01-unsplash.jpg','tev-05-unsplash.jpg','tev-12-unsplash.jpg'], 'Business consulting engagement');
    setSrc([...document.querySelectorAll('.sd4-deliver__media img')], ['tev-06-unsplash.jpg'], 'Consulting strategy delivery');
  }

  if (page === 'contact.html' || page === 'contact-1.html') {
    setSrc([...document.querySelectorAll('.at-banner-thumb img')], ['tev-14-unsplash.jpg'], 'Contact TEV DIGITAL');
  }

  // Final global replacement pass: prevent any template-only content image or background
  // from appearing beside TEV DIGITAL content.
  const visualSet = [
    'tev-01-unsplash.jpg',
    'tev-05-unsplash.jpg',
    'tev-06-unsplash.jpg',
    'tev-08-unsplash.jpg',
    'tev-09-unsplash.jpg',
    'tev-12-unsplash.jpg',
    'tev-13-unsplash.jpg',
    'tev-14-unsplash.jpg'
  ];

  document.querySelectorAll('.brand').forEach((brand) => {
    const hasTemplateLogo = brand.querySelector('img[src*="logo-brand"]');
    if (hasTemplateLogo) {
      brand.innerHTML = '<span class="tev-wordmark">TEV DIGITAL</span>';
    }
  });

  document.querySelectorAll('img').forEach((img, i) => {
    const src = img.getAttribute('src') || '';
    if (src.includes('assets/imgs/template/logo/') || src.includes('assets/imgs/template/logo')) return;
    if (src.includes('assets/imgs/template/icon') || src.includes('assets/imgs/icons/')) return;

    const image = visualSet[i % visualSet.length];
    img.setAttribute('src', base + image);
    img.setAttribute('alt', 'TEV DIGITAL consulting, training and human resources');
  });

  document.querySelectorAll('[data-background]').forEach((el, i) => {
    el.setAttribute('data-background', base + visualSet[i % visualSet.length]);
  });

  document.querySelectorAll('[data-preview]').forEach((el, i) => {
    el.setAttribute('data-preview', base + visualSet[i % visualSet.length]);
  });

  document.querySelectorAll('[data-img-award]').forEach((el) => {
    el.remove();
  });

  const textReplacements = [
    [/AI & Technology Agency/gi, 'Consulting & HR Services'],
    [/AI Solutions/gi, 'TEV DIGITAL'],
    [/AI[- ]Driven Demand Forecasting System/gi, 'Workforce Performance Improvement'],
    [/Smart Automation/gi, 'Practical Organizational Development'],
    [/Data Intelligence/gi, 'Strategic Workforce Planning'],
    [/Real-world AI solutions/gi, 'Practical solutions with measurable impact'],
    [/Inside the World of AI/gi, 'Insights for Leaders and Teams'],
    [/Future of intelligent systems/gi, 'Future of people and organizational performance'],
    [/LLMs/gi, 'Leadership'],
    [/Data pipelines/gi, 'Strategic Planning'],
    [/Automation tools/gi, 'Training Solutions'],
    [/Cloud & APIs/gi, 'Human Resources'],
    [/Network Integration/gi, 'Integrated HR Support'],
    [/Digital Experience/gi, 'Professional Development'],
    [/Robot/gi, 'People'],
    [/AI/gi, 'Consulting'],
    [/Technology Architect/gi, 'Consulting Adviser'],
    [/Creative Director/gi, 'Leadership Consultant']
  ];

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    textReplacements.forEach(([pattern, replacement]) => {
      node.nodeValue = node.nodeValue.replace(pattern, replacement);
    });
  });

  document.querySelectorAll('.at-service-card-icon, .svc4-item__icon, .sd4-pillar__i').forEach((icon, i) => {
    icon.setAttribute('aria-label', 'TEV DIGITAL service');
  });

  document.querySelectorAll('.at-service-card-icon svg').forEach((svg, i) => {
    svg.outerHTML = '<span class="tev-service-icon tev-service-icon-' + ((i % 4) + 1) + '" aria-hidden="true">' + (i + 1).toString().padStart(2, '0') + '</span>';
  });

  document.documentElement.classList.remove('tev-loading');
})();
