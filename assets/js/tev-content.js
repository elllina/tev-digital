(() => {
  'use strict';

  const init = () => {

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'assets/css/tev-content.css';
  document.head.appendChild(css);

  const setText = (selector, text) => {
    document.querySelectorAll(selector).forEach((el) => { el.textContent = text; });
  };

  const setHTML = (selector, html) => {
    document.querySelectorAll(selector).forEach((el) => { el.innerHTML = html; });
  };

  const replaceText = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      node.nodeValue = node.nodeValue
        .replace(/Orisa/g, 'TEV DIGITAL')
        .replace(/ORISA/g, 'TEV DIGITAL')
        .replace(/orisa/g, 'tev digital')
        .replace(/AI & Technology Agency/gi, 'Consulting & HR Services')
        .replace(/AI Solutions/gi, 'TEV DIGITAL')
        .replace(/AI-Driven Demand Forecasting System/gi, 'Workforce Performance Improvement')
        .replace(/Smart Automation/gi, 'Organizational Development')
        .replace(/Data Intelligence/gi, 'Strategic Workforce Planning')
        .replace(/Real-world AI solutions/gi, 'Practical solutions with measurable impact')
        .replace(/Inside the World of AI/gi, 'Insights for Leaders and Teams')
        .replace(/LLMs/gi, 'Leadership')
        .replace(/Data pipelines/gi, 'Strategic Planning')
        .replace(/Automation tools/gi, 'Training Solutions')
        .replace(/Cloud & APIs/gi, 'Human Resources')
        .replace(/Network Integration/gi, 'Integrated HR Support')
        .replace(/\bAI\b/gi, 'Consulting');
    });
  };

  replaceText(document.body);

  const normalizeNavigation = () => {
    const menuItems = [
      ['Home', 'index.html'],
      ['About', 'about.html'],
      ['Services', 'services.html'],
      ['Service Details', 'services-details.html'],
      ['Contact', 'contact.html']
    ];
    const current = ({
      'index-4.html': 'index.html',
      'about-4.html': 'about.html',
      'services-4.html': 'services.html',
      'services-details-4.html': 'services-details.html',
      'contact-1.html': 'contact.html'
    }[location.pathname.split('/').pop()] || location.pathname.split('/').pop() || 'index.html');

    const menuHtml = '<ul>' + menuItems.map(([label, href]) => {
      const active = href === current ? ' class="active"' : '';
      return '<li' + active + '><a href="' + href + '">' + label + '</a></li>';
    }).join('') + '</ul>';

    document.querySelectorAll('.at-mobile-menu-active').forEach((nav) => {
      nav.innerHTML = menuHtml;
    });

    document.querySelectorAll('.at-offcanvas-menu nav').forEach((nav) => {
      nav.innerHTML = menuHtml;
    });

    document.querySelectorAll('.alt-footer-link-item-wrap').forEach((wrap) => {
      wrap.innerHTML = '<div class="alt-footer-link-item col-12"><ul>' +
        menuItems.map(([label, href]) => '<li class="mb-15"><a href="' + href + '">' + label + '</a></li>').join('') +
        '</ul></div>';
    });

    document.querySelectorAll('a[href]').forEach((link) => {
      const href = (link.getAttribute('href') || '').trim();
      if (/^(pricing|shop|product|portfolio|archive|team|blog|faqs|404|coming-soon)/.test(href) ||
          /^(index-[0-9]|index-dark|about-[0-9]|services-[0-9]|service-details|services-details-[0-9]|contact-[0-9])/.test(href)) {
        const inNavigation = link.closest('.at-mobile-menu-active, .at-offcanvas-menu, .at-footer-widget, header, footer');
        if (inNavigation) {
          const listItem = link.closest('li');
          if (listItem) listItem.remove();
          else link.remove();
        }
      }
    });

    document.querySelectorAll('.at-main-menu .at-btn, .at-header-action .at-btn, a[href="pricing.html"]').forEach((link) => {
      if (link.closest('header')) link.remove();
    });
  };

  normalizeNavigation();

  document.title = document.title.replace(/Orisa|ORISA|orisa/g, 'TEV DIGITAL');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = 'TEV DIGITAL provides business consulting, corporate training, HR services, recruitment, leadership development, and professional development.';

  const page = location.pathname.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === 'index-4.html') {
    document.title = 'TEV DIGITAL вЂ” Business Consulting, Training and HR Services';
    setText('.sec-1-home-4__tagline', '[CONSULTING В· TRAINING В· HR]');
    setText('.sec-1-home-4__headline', 'Empowering Businesses Through People, Strategy, and Professional Development');
    setText('.sec-1-home-4__brand', 'TEV DIGITAL');

    const tags = document.querySelectorAll('.sec-1-home-4__tag');
    ['Business Consulting','Corporate Training','HR Services','Recruitment','Leadership Development','Professional Development'].forEach((text, i) => {
      if (tags[i]) {
        tags[i].childNodes.forEach((node) => { if (node.nodeType === Node.TEXT_NODE) node.nodeValue = text; });
      }
    });

    setText('.sec-2-home-4 h3.reveal-text', 'TEV DIGITAL helps organizations improve performance through strategic planning, workforce development, talent management, and organizational transformation.');

    const cards = document.querySelectorAll('.at-service-card');
    const cardContent = [
      ['Business Consulting','Strategic planning, operational improvement, process improvement, change management, and management advisory.'],
      ['Corporate Training','Customized training programs that improve employee capability, productivity, and organizational performance.'],
      ['HR Services','HR consulting, policies and procedures, performance management, and workforce planning.'],
      ['Leadership Development','Practical leadership programs and coaching for current and future leaders.']
    ];
    cards.forEach((card, i) => {
      if (!cardContent[i]) return;
      const title = card.querySelector('h4');
      const desc = card.querySelector('.at-service-card-description p');
      if (title) title.textContent = cardContent[i][0];
      if (desc) desc.textContent = cardContent[i][1];
    });

    setText('.sec-3-home-4 h3.reveal-text', 'A practical, results-driven approach');
    const processTitles = ['Discover & Diagnose','Assess & Plan','Implement & Develop','Measure & Sustain'];
    const processDescriptions = [
      'We identify business, people, and organizational challenges through structured analysis and consultation.',
      'We develop a clear strategy and practical action plan aligned with organizational goals.',
      'We deliver tailored consulting, training, recruitment, or HR solutions with your team.',
      'We measure outcomes, build capability, and support continuous improvement and long-term growth.'
    ];
    document.querySelectorAll('.card__process-title').forEach((el, i) => { el.textContent = processTitles[i] || el.textContent; });
    document.querySelectorAll('.card__process-desc').forEach((el, i) => { el.textContent = processDescriptions[i] || el.textContent; });

    ['.sec-4-home-4','.sec-5-home-4','.sec-6-home-4','.home-4-section-7','.home-4-section-8'].forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => el.remove());
    });

    const processSection = document.querySelector('.sec-3-home-4');
    if (processSection) {
      const why = document.createElement('section');
      why.className = 'tev-why pt-100 pb-100';
      why.innerHTML = `
        <div class="container">
          <div class="row mb-50"><div class="col-lg-7"><p class="text-uppercase text-white-50 mb-15">Why TEV DIGITAL</p><h2 class="text-white reveal-text mb-0">A trusted partner for stronger people and stronger business</h2></div></div>
          <div class="tev-why__grid">
            <article class="tev-why__item"><h3>Experienced consultants and trainers</h3><p>Professional guidance grounded in practical industry knowledge.</p></article>
            <article class="tev-why__item"><h3>Customized solutions</h3><p>Every engagement is shaped around the clientвЂ™s goals and realities.</p></article>
            <article class="tev-why__item"><h3>Results-driven approach</h3><p>Clear actions, measurable outcomes, and sustainable improvements.</p></article>
            <article class="tev-why__item"><h3>Professional and reliable</h3><p>Confidential, accountable, and focused on quality delivery.</p></article>
            <article class="tev-why__item"><h3>Industry expertise</h3><p>Integrated knowledge across strategy, people, leadership, and operations.</p></article>
            <article class="tev-why__item"><h3>Long-term partnership</h3><p>Support that continues beyond initial assessment or training delivery.</p></article>
          </div>
        </div>`;
      processSection.parentNode.insertBefore(why, processSection.nextSibling);
    }

    setText('.footer-4-connect-title', 'TEV DIGITAL');
  }

  if (page === 'about.html' || page === 'about-4.html') {
    document.title = 'About TEV DIGITAL';
    setText('.about-4-hero__eyebrow', 'Consulting В· Training В· Human Resources');
    setText('.about-4-hero__title', 'Who We Are');
    setText('.about-4-hero__lead', 'TEV DIGITAL is a consulting, training, and human resource services company committed to helping organizations and individuals achieve their full potential. We believe successful businesses are built on strong leadership, effective strategies, and skilled employees.');
    setText('.about-4-hero__meta', 'Consulting В· Training В· HR Solutions');
    setText('.about-4-cta__title', 'Build stronger people and stronger business');
    setText('.about-4-cta__text', 'Connect with TEV DIGITAL to discuss consulting, training, recruitment, leadership development, or HR needs.');

    document.querySelectorAll('.about-4-proof').forEach((el) => el.remove());

    setText('.about-4-beliefs__title', 'Our Core Values');
    setText('.about-4-beliefs__lead', 'The principles that guide every engagement and relationship.');
    const beliefs = document.querySelectorAll('.about-4-belief');
    const values = [
      ['Excellence','We deliver quality work and continuously improve every solution.'],
      ['Integrity','We act with honesty, transparency, and professional accountability.'],
      ['Innovation','We apply fresh thinking to practical organizational challenges.'],
      ['Professionalism','We work responsibly, respectfully, and with clear standards.'],
      ['Collaboration','We build solutions with clients rather than imposing solutions for them.'],
      ['Continuous learning','We support growth through learning, feedback, and reflection.']
    ];
    if (beliefs.length) {
      const last = beliefs[beliefs.length - 1];
      const clone = last.cloneNode(true);
      clone.querySelector('.about-4-belief__index').textContent = '06';
      last.parentNode.appendChild(clone);
    }
    document.querySelectorAll('.about-4-belief').forEach((el, i) => {
      if (!values[i]) return;
      el.querySelector('.about-4-belief__index').textContent = String(i + 1).padStart(2, '0');
      el.querySelector('.about-4-belief__name').textContent = values[i][0];
      el.querySelector('.about-4-belief__text').textContent = values[i][1];
    });

    setText('.about-4-craft__title', 'Our expertise');
    setText('.about-4-craft__lead', 'Integrated consulting and people-development services designed to improve organizational performance and individual capability.');
    setHTML('.about-4-skills', '<li>Business Consulting</li><li>Corporate Training</li><li>HR Services</li><li>Recruitment Services</li>');
    const skillLists = document.querySelectorAll('.about-4-skills');
    if (skillLists[1]) skillLists[1].innerHTML = '<li>Leadership Development</li><li>Professional Development</li><li>Organizational Development</li><li>Career Coaching</li>';

    setText('.about-4-space__title', 'Mission and Vision');
    setHTML('.about-4-space__bento', `
      <div class="tev-about-card"><p class="about-4-kicker">Mission</p><h3>Practical solutions for sustainable growth</h3><p>To deliver innovative consulting, training, and human resource solutions that empower organizations and individuals to achieve sustainable growth and long-term success.</p></div>
      <div class="tev-about-card"><p class="about-4-kicker">Vision</p><h3>A trusted partner for human capital and business success</h3><p>To become a trusted partner in business consulting, professional development, and human capital solutions.</p></div>`);
  }

  if (page === 'services.html' || page === 'services-4.html') {
    document.title = 'Services вЂ” TEV DIGITAL';
    setText('.svc4-hero h1', 'Business & People Services');
    setText('.svc4-hero .h6', 'Practical consulting, training, and human resource solutions that help organizations strengthen teams and achieve sustainable growth.');

    const names = ['Business Consulting','Corporate Training','HR Services','Recruitment Services','Leadership Development','Professional Development','Organizational Development','Career Coaching'];
    const tags = ['Strategy В· Operations В· Change','Skills В· Performance В· Growth','Policies В· Workforce В· Performance','Talent sourcing В· Selection','Leaders В· Managers В· Teams','Skills В· Capability В· Careers','Structure В· Culture В· Effectiveness','Goals В· Direction В· Confidence'];
    const items = document.querySelectorAll('.svc4-item');
    items.forEach((item, i) => {
      if (!names[i]) return;
      const name = item.querySelector('.svc4-item__name');
      const tag = item.querySelector('.svc4-item__tag');
      if (name) name.textContent = names[i];
      if (tag) tag.textContent = tags[i];
    });

    if (items.length >= 5) {
      const add = [5,6,7];
      const base = items[4];
      add.forEach((i) => {
        const clone = base.cloneNode(true);
        clone.id = `tev-service-${i + 1}`;
        clone.querySelector('.svc4-item__num').textContent = String(i + 1).padStart(2,'0');
        clone.querySelector('.svc4-item__name').textContent = names[i];
        clone.querySelector('.svc4-item__tag').textContent = tags[i];
        const btn = clone.querySelector('.svc4-item__btn');
        const target = `#tev-service-collapse-${i + 1}`;
        const collapse = clone.querySelector('.collapse');
        if (btn) { btn.classList.add('collapsed'); btn.setAttribute('data-bs-target', target); btn.setAttribute('aria-controls', target.replace('#','')); btn.setAttribute('aria-expanded','false'); }
        if (collapse) { collapse.id = target.replace('#',''); collapse.classList.remove('show'); }
        base.parentNode.appendChild(clone);
      });
      document.querySelectorAll('.svc4-item').forEach((item, i) => {
        if (!names[i]) return;
        item.querySelector('.svc4-item__name').textContent = names[i];
        item.querySelector('.svc4-item__tag').textContent = tags[i];
        const deliverables = item.querySelector('.svc4-item__deliverables');
        if (deliverables) {
          const serviceDescriptions = {
            'Business Consulting':'Business strategy, strategic planning, performance improvement, process improvement, change management, and management advisory.',
            'Corporate Training':'Customized programs designed to improve employee skills, productivity, and organizational growth.',
            'HR Services':'HR consulting, policy development, performance management, and workforce planning.',
            'Recruitment Services':'Recruitment planning, candidate sourcing, screening, and qualified professional placement.',
            'Leadership Development':'Leadership assessments, practical workshops, mentoring, and coaching.',
            'Professional Development':'Skills development, career capability planning, coaching, and practical learning.',
            'Organizational Development':'Structure, culture, effectiveness, and organizational improvement initiatives.',
            'Career Coaching':'Personalized career planning, guidance, interview preparation, and professional growth.'
          };
          const copy = item.querySelector('.svc4-item__copy > p');
          if (copy) copy.textContent = serviceDescriptions[names[i]];
          deliverables.innerHTML = `<li>${names[i]} needs assessment</li><li>Customized action plan</li><li>Practical implementation</li><li>Progress review</li><li>Final recommendations</li><li>Follow-up support</li>`;
        }
      });
    }

    setText('.svc4-engage h2', 'How we engage');
    const processNames = ['Discover','Assess','Design','Implement','Measure'];
    document.querySelectorAll('.svc4-process__name').forEach((el,i) => { el.textContent = processNames[i] || el.textContent; });
    document.querySelectorAll('.svc4-process__body p').forEach((el,i) => {
      const texts = [
        'Understand goals, stakeholders, challenges, and current performance.',
        'Assess priorities and identify practical gaps or opportunities.',
        'Define a tailored scope, engagement format, and delivery plan.',
        'Deliver consulting, training, recruitment, or organizational support.',
        'Review outcomes and agree follow-up actions for sustained growth.'
      ];
      el.textContent = texts[i] || el.textContent;
    });

    document.querySelectorAll('.sec-7-about').forEach((el) => el.remove());
    setText('.svc4-engage__mail', 'Contact details will be added');
  }

  if (page === 'services-details.html' || page === 'services-details-4.html') {
    document.title = 'Business Consulting вЂ” TEV DIGITAL';
    setText('.sd4-hero .sd4-crumb span:last-child', 'Business Consulting');
    const heroLines = document.querySelectorAll('.sd4-hero__line');
    if (heroLines[0]) heroLines[0].textContent = 'Practical strategy';
    if (heroLines[1]) heroLines[1].textContent = 'for sustainable growth';
    setText('.sd4-hero__lead', 'Helping organizations improve performance through strategic planning, operational improvement, process improvement, change management, and management advisory.');

    setText('.sd4-practice__title', 'How we support business performance');
    const pillarTitles = ['Diagnose','Plan','Implement','Review'];
    const pillarTexts = [
      'Understand business priorities, performance gaps, operating context, and stakeholder needs.',
      'Develop a clear strategy and practical roadmap aligned with organizational goals.',
      'Work alongside leadership and teams to implement agreed solutions and changes.',
      'Measure outcomes, identify lessons, and support continuous improvement.'
    ];
    document.querySelectorAll('.sd4-pillar h3').forEach((el,i) => { el.textContent = pillarTitles[i]; });
    document.querySelectorAll('.sd4-pillar p').forEach((el,i) => { el.textContent = pillarTexts[i]; });

    setText('.sd4-flow__title', 'From assessment to sustained improvement');
    const flowTitles = ['Discover','Assess','Plan','Implement','Measure','Improve'];
    document.querySelectorAll('.sd4-node h3').forEach((el,i) => { el.textContent = flowTitles[i]; });

    setText('.sd4-deliver__title', 'What a consulting engagement includes');
    setHTML('.sd4-deliver__list', `
      <li data-sd4-item><strong>Discovery brief</strong><span>Business priorities, stakeholder context, current performance, and key challenges.</span></li>
      <li data-sd4-item><strong>Strategic assessment</strong><span>Analysis of opportunities, constraints, risks, and practical improvement options.</span></li>
      <li data-sd4-item><strong>Implementation plan</strong><span>Clear actions, responsibilities, priorities, and milestones.</span></li>
      <li data-sd4-item><strong>Change support</strong><span>Leadership guidance and practical team support during implementation.</span></li>
      <li data-sd4-item><strong>Review and roadmap</strong><span>Outcomes review, recommendations, and next-stage actions.</span></li>`);

    setText('.sd4-cta__title', 'Need a clearer path to better performance?');
    setText('.sd4-cta__side p', 'Share your business challenge, priority area, and current stage. TEV DIGITAL will help define a practical next step.');
    setHTML('.sd4-next', '<a href="services.html">Corporate Training</a><a href="services.html">HR Services</a><a href="contact.html">Discuss a Project</a>');
  }

  if (page === 'contact.html' || page === 'contact-1.html') {
    document.title = 'Contact TEV DIGITAL';
    setText('.sec-4-about h2', 'Contact TEV DIGITAL');
    setText('.sec-4-about p.fz-font-lg', 'Start a conversation about your organizationвЂ™s consulting, training, recruitment, leadership, or human resource needs.');

    setText('.sec-4-about-form__disclaimer', 'By submitting this form, you agree to the website privacy policy.');
    setHTML('.sec-4-about-form', `
      <div class="sec-4-about-form__field"><input type="text" class="sec-4-about-form__input" name="name" placeholder="Full name *" required aria-label="Full name"></div>
      <div class="sec-4-about-form__field"><input type="text" class="sec-4-about-form__input" name="company" placeholder="Company name" aria-label="Company name"></div>
      <div class="sec-4-about-form__field"><input type="email" class="sec-4-about-form__input" name="email" placeholder="Email address *" required aria-label="Email address"></div>
      <div class="sec-4-about-form__field"><input type="tel" class="sec-4-about-form__input" name="phone" placeholder="Phone number *" required aria-label="Phone number"></div>
      <div class="sec-4-about-form__field"><select class="sec-4-about-form__input" name="service" required aria-label="Service required"><option value="">Service required *</option><option>Business Consulting</option><option>Corporate Training</option><option>HR Services</option><option>Recruitment Services</option><option>Leadership Development</option><option>Professional Development</option><option>Organizational Development</option><option>Career Coaching</option></select></div>
      <div class="sec-4-about-form__field"><textarea class="sec-4-about-form__input sec-4-about-form__textarea" name="message" placeholder="How can TEV DIGITAL help? *" rows="5" required aria-label="Message"></textarea></div>
      <div class="sec-4-about-form__actions"><button type="submit" class="sec-4-about-form__btn at-btn"><span><span class="text-1 text-capitalize">Send Inquiry</span><span class="text-2 text-capitalize">Send Inquiry</span></span></button></div>
      <p class="sec-4-about-form__disclaimer">By submitting this form, you agree to the website privacy policy.</p>`);

    const contactText = document.querySelectorAll('.sec-4-about .neutral-500');
    contactText.forEach((el, i) => {
      el.innerHTML = i === 0
        ? 'Phone number: details to be added<br>Email address: details to be added<br>Office address: details to be added'
        : 'WhatsApp: details to be added<br>Social media: links to be added';
    });
    setText('.sec-4-about h3.h6', 'TEV DIGITAL Contact');
  }

  document.querySelectorAll('.about-4-index').forEach((nav) => {
      nav.innerHTML = '<a href="#about-4-story">Who We Are</a><a href="#about-4-beliefs">Core Values</a><a href="#about-4-craft">Expertise</a><a href="#about-4-space">Mission &amp; Vision</a><a href="contact.html">Contact</a>';
    });

    document.querySelectorAll('.at-categories-list').forEach((list) => {
      list.innerHTML = ['Business Consulting','Corporate Training','HR Services','Recruitment','Leadership Development','Professional Development'].map((label) =>
        '<li><a href="services.html" class="at-categories-item">' + label + '</a></li>'
      ).join('');
    });

  [300, 900, 1800].forEach((delay) => {
    window.setTimeout(() => {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      if (window.gsap && window.gsap.globalTimeline) window.gsap.globalTimeline.timeScale(1);
      window.dispatchEvent(new Event('resize'));
    }, delay);
  });
  };

  window.addEventListener('load', init);
})();
