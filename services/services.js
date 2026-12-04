/* ==========================================================================
   AVEZ® — Services, Pricing & Project Inquiry Engine (Shared Data & UI)
   ========================================================================== */
(function () {
  'use strict';

  // Editable Indicative Pricing Constants (shown ONLY on service detail pages)
  const PRICING_TIERS = [
    { key: 'web', name: 'Web Development', scope: 'Marketing sites, company portals & editorial landing pages', range: '₹5,000–₹35,000+' },
    { key: 'fullstack', name: 'Full-Stack Applications', scope: 'SaaS platforms, auth, dashboards, billing & multi-role systems', range: '₹15,000–₹60,000+' },
    { key: 'ai', name: 'AI / ML Solutions', scope: 'LLM apps, RAG pipelines, document processing & predictive models', range: '₹10,000–₹50,000+' },
    { key: 'automation', name: 'AI Automation', scope: 'AI agents, n8n workflows, webhooks & operations automation', range: '₹5,000–₹25,000+' },
    { key: 'backend', name: 'Backend & APIs', scope: 'REST APIs, FastAPI / Node.js services, DB schemas & integrations', range: '₹5,000–₹30,000+' }
  ];

  // Direct inbox delivery via FormSubmit (delivers submitted inquiries to mdavez265@gmail.com)
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/mdavez265@gmail.com';

  const SERVICES = {
    'web-development': {
      num: '01',
      slug: 'web-development',
      route: '/services/web-development/',
      tag: 'Websites · SaaS · Dashboards',
      title: 'Full-Stack Web Development',
      shortDesc: 'Production websites, SaaS platforms, and custom web applications engineered for speed, clarity, and conversion.',
      capabilities: ['Business websites', 'SaaS platforms', 'Custom dashboards', 'Web applications', 'Frontend & backend development'],
      intro: 'From fast, conversion-focused business websites to multi-role SaaS products, I design and engineer complete web applications with clean architecture and responsive precision.',
      problems: [
        'Slow, generic template sites that fail to build credibility with enterprise clients or recruiters.',
        'Fragmented frontends and brittle backends that break when new product features are added.',
        'Complex internal workflows trapped in spreadsheets instead of role-based dashboards.'
      ],
      included: [
        'Responsive UI engineering across mobile, tablet, desktop, and large displays',
        'Full-stack implementation with React, Next.js, TypeScript, and relational databases',
        'Authentication, role-based access, and clean API integration',
        'Technical SEO, Open Graph metadata, and Core Web Vitals optimization',
        'Production deployment on Vercel or Cloudflare with CI/CD'
      ],
      tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Prisma', 'Vercel'],
      deliverables: [
        'Production-ready web application deployed on your custom domain',
        'Clean, documented GitHub repository with modular components',
        'Responsive QA across mobile, tablet, and desktop viewports',
        'Post-launch walkthrough and handover guide'
      ],
      process: [
        { step: '01', title: 'Scope & Architecture', desc: 'Align on core user flows, technical stack, and milestone plan.' },
        { step: '02', title: 'UI & Core Build', desc: 'Build responsive interfaces, database schema, and backend endpoints.' },
        { step: '03', title: 'Integration & QA', desc: 'Verify auth, edge cases, accessibility, and performance budgets.' },
        { step: '04', title: 'Launch & Handover', desc: 'Deploy to production with SEO checks and repository handover.' }
      ],
      pricingKeys: ['web', 'fullstack'],
      projects: [
        { id: 'cadence', title: 'Cadence', tag: 'Agency SaaS Module', desc: 'Structured portfolio and case study module inside an agency workspace.' },
        { id: 'furniview', title: 'Urban Habitat', tag: 'Full-Stack E-Commerce', desc: 'Multi-vendor furniture marketplace with customer, seller, and admin portals.' },
        { id: 'waymark', title: 'WAYMARK', tag: 'Booking Platform', desc: 'Trekking discovery, booking checkout, and staff operations console.' }
      ],
      faqs: [
        { q: 'How long does a typical website or MVP take?', a: 'Focused marketing sites take 1–2 weeks; full-stack SaaS MVPs with auth and dashboards typically ship in 3–6 weeks.' },
        { q: 'Do I own the source code and deployment?', a: 'Yes. Everything is delivered cleanly in your GitHub repository and deployed to your Vercel or cloud account.' },
        { q: 'Can you redesign or extend an existing codebase?', a: 'Yes. I can audit and upgrade existing React, Next.js, or vanilla web projects without disrupting live users.' }
      ]
    },
    'ai-ml': {
      num: '02',
      slug: 'ai-ml',
      route: '/services/ai-ml/',
      tag: 'LLMs · RAG · Predictive ML',
      title: 'AI & Machine Learning',
      shortDesc: 'Practical AI applications, retrieval-augmented generation (RAG), document intelligence, and predictive ML systems.',
      capabilities: ['AI-powered applications', 'LLM integrations', 'RAG systems', 'Intelligent document processing', 'Predictive ML solutions'],
      intro: 'I build grounded, measurable AI systems—moving beyond fragile prompt demos to production pipelines with citation tracking, structured outputs, and accuracy evaluations.',
      problems: [
        'LLM chatbots hallucinating answers instead of grounding responses in company documents.',
        'Manual hours spent reviewing, grading, or extracting structured data from PDFs and forms.',
        'No evaluation harness to measure prompt accuracy, latency, and cost before shipping.'
      ],
      included: [
        'Custom RAG pipelines with semantic chunking, vector indexing, and source citations',
        'Structured LLM tool-calling and streaming response interfaces',
        'Intelligent document parsing, rubric scoring, and classification workflows',
        'Predictive ML modeling in Python & PyTorch with REST API serving',
        'Automated evaluation suites tracking accuracy and latency regressions'
      ],
      tech: ['Python', 'PyTorch', 'OpenAI / LLMs', 'LangChain', 'pgvector', 'Neo4j', 'FastAPI'],
      deliverables: [
        'End-to-end AI application or inference API ready for production traffic',
        'Vector indexing pipeline and prompt/evaluation configuration',
        'Benchmark report covering accuracy, latency, and token cost',
        'API documentation and deployment setup'
      ],
      process: [
        { step: '01', title: 'Data & Use-Case Audit', desc: 'Inspect document formats, accuracy targets, and latency constraints.' },
        { step: '02', title: 'Pipeline Prototype', desc: 'Build retrieval, embedding, or ML inference workflow with real data.' },
        { step: '03', title: 'Evals & Guardrails', desc: 'Add structured schema validation, citations, and regression tests.' },
        { step: '04', title: 'Production Serving', desc: 'Wrap in FastAPI/Next.js with monitoring and cost controls.' }
      ],
      pricingKeys: ['ai'],
      projects: [
        { id: 'qvera', title: 'QVERA', tag: 'AI / EdTech QA', desc: 'Deterministic academic question verification and safe repair pipeline.' },
        { id: 'graphone', title: 'GraphOne', tag: 'AI, ML & Scraping', desc: 'Automated data ingestion paired with ML prediction dashboards.' },
        { id: 'maritix', title: 'MARITIX', tag: 'Maritime AI & Routing', desc: 'Risk prediction and hybrid route optimization dashboard.' }
      ],
      faqs: [
        { q: 'Can you work with open-source models or private data?', a: 'Yes. Systems can use OpenAI/Gemini APIs or self-hosted/open-weight models depending on privacy and budget needs.' },
        { q: 'How do you prevent hallucinations in RAG?', a: 'Using strict retrieval thresholds, metadata filtering, structured JSON schemas, and mandatory source citations.' }
      ]
    },
    'automation': {
      num: '03',
      slug: 'automation',
      route: '/services/automation/',
      tag: 'Agents · n8n · Workflows',
      title: 'AI Automation & Agents',
      shortDesc: 'Reliable business workflow automation, autonomous AI agents, webhook pipelines, and n8n orchestrations.',
      capabilities: ['Business workflow automation', 'AI agents', 'API integrations', 'Process automation', 'n8n workflows'],
      intro: 'Eliminate repetitive manual ops by connecting your CRM, forms, databases, email, and AI reasoning into deterministic automated workflows.',
      problems: [
        'Teams manually copying leads, invoices, or booking updates between tools every day.',
        'Slow response times to incoming client inquiries, support tickets, or document uploads.',
        'Fragile no-code zaps that silently fail without retries or error alerts.'
      ],
      included: [
        'Custom n8n workflows and Node.js/Python webhook orchestrations',
        'Multi-step AI agents with deterministic tool boundaries and human-in-the-loop approvals',
        'CRM, Slack, Email, Google Calendar, and database sync pipelines',
        'Idempotent webhook handling, retry logic, and failure notifications'
      ],
      tech: ['n8n', 'Python', 'Node.js', 'LangChain', 'Webhooks', 'REST APIs', 'Cloudflare Workers'],
      deliverables: [
        'Tested, live automation workflows running on your cloud or n8n instance',
        'Error-handling, logging, and retry configuration',
        'Architecture diagram and workflow maintenance guide'
      ],
      process: [
        { step: '01', title: 'Workflow Mapping', desc: 'Audit manual steps, triggers, and edge-case failure modes.' },
        { step: '02', title: 'Agent & Node Build', desc: 'Implement n8n flows, API connectors, and AI classification steps.' },
        { step: '03', title: 'Reliability Testing', desc: 'Verify retries, rate limits, and malformed payload handling.' },
        { step: '04', title: 'Live Rollout', desc: 'Enable production triggers with clear alert notifications.' }
      ],
      pricingKeys: ['automation'],
      projects: [
        { id: 'glamoure', title: 'Glamouré', tag: 'Salon SaaS & AI Ops', desc: 'Automated booking workflows and AI-assisted operations monitoring.' },
        { id: 'graphone', title: 'GraphOne', tag: 'Automated Ingestion', desc: 'Scheduled scraping and structured data transformation pipelines.' }
      ],
      faqs: [
        { q: 'Do I need expensive SaaS subscriptions to run automations?', a: 'No. Workflows can run on self-hosted n8n, Cloudflare Workers, or lightweight serverless functions to keep monthly costs minimal.' },
        { q: 'What happens if an external API fails?', a: 'Every workflow includes retry backoff, validation checks, and dead-letter alerts so nothing is silently lost.' }
      ]
    },
    'backend': {
      num: '04',
      slug: 'backend',
      route: '/services/backend/',
      tag: 'APIs · Databases · Auth',
      title: 'Backend & API Engineering',
      shortDesc: 'Scalable REST APIs, FastAPI and Node.js services, clean database schemas, and secure authentication systems.',
      capabilities: ['REST API development', 'FastAPI & Node.js backends', 'Database architecture', 'Authentication systems', 'Third-party integrations'],
      intro: 'Solid backend foundations built for speed, security, and maintainability—designed to power web apps, mobile clients, and AI services cleanly.',
      problems: [
        'Spaghetti backend routes with slow queries, missing validation, and inconsistent error formats.',
        'Insecure authentication flows or broken role permissions across users, sellers, and admins.',
        'Third-party payment, calendar, or webhook integrations that break under real traffic.'
      ],
      included: [
        'Clean REST or GraphQL APIs in FastAPI (Python), Node.js, or Go',
        'Normalized PostgreSQL, Redis, or Neo4j database design and indexing',
        'JWT / session authentication, RBAC permissions, and input validation',
        'Payment, storage, email, and third-party API integrations with Docker parity'
      ],
      tech: ['FastAPI', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Neo4j', 'Docker', 'AWS'],
      deliverables: [
        'Documented API codebase with OpenAPI / Swagger specification',
        'Database migrations, seed scripts, and environment setup',
        'Dockerized deployment configuration and automated test coverage'
      ],
      process: [
        { step: '01', title: 'Schema & Contract', desc: 'Define database tables, indexes, and typed API endpoints.' },
        { step: '02', title: 'Core Services', desc: 'Implement auth, business logic, and third-party integrations.' },
        { step: '03', title: 'Security & Load QA', desc: 'Validate permissions, rate limits, and query performance.' },
        { step: '04', title: 'Deploy & Docs', desc: 'Ship container/cloud service with complete OpenAPI docs.' }
      ],
      pricingKeys: ['backend', 'fullstack'],
      projects: [
        { id: 'furniview', title: 'Urban Habitat', tag: 'Multi-Vendor API', desc: 'Role-based storefront, cart, order engine, and seller/admin APIs.' },
        { id: 'waymark', title: 'WAYMARK', tag: 'Booking Backend', desc: 'Structured itinerary, slot availability, and payment workflow backend.' },
        { id: 'qvera', title: 'QVERA', tag: 'Verification Service', desc: 'Deterministic Python backend for academic QA processing.' }
      ],
      faqs: [
        { q: 'Which stack do you recommend for new backends?', a: 'FastAPI + PostgreSQL for AI/data-heavy backends, and Node.js/TypeScript + PostgreSQL for unified full-stack web apps.' },
        { q: 'Can you integrate with an existing frontend or mobile app?', a: 'Yes. APIs ship with OpenAPI documentation and predictable JSON contracts ready for web or mobile clients.' }
      ]
    }
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'className') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else if (c) node.appendChild(c);
      });
    }
    return node;
  }

  function initMobileDrawer() {
    const openBtn = document.getElementById('menu-open-btn');
    const closeBtn = document.getElementById('menu-close-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (!openBtn || !closeBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) closeBtn.focus();
      else openBtn.focus();
    }

    openBtn.addEventListener('click', function () { setOpen(true); });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  function initReveals() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll('.svc-reveal');
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach(function (t) {
      if (t.getBoundingClientRect().top > window.innerHeight * 0.92) {
        t.classList.add('is-pending');
        io.observe(t);
      }
    });
  }

  function renderServicesLanding() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    Object.keys(SERVICES).forEach(function (key) {
      const s = SERVICES[key];
      const capUl = el('ul', { className: 'svc-cap-list' }, s.capabilities.map(function (c) {
        return el('li', { className: 'svc-cap-item', text: c });
      }));

      const card = el('article', { className: 'svc-card svc-reveal' }, [
        el('div', null, [
          el('div', { className: 'svc-card-top' }, [
            el('span', { className: 'svc-card-tag', text: s.tag })
          ]),
          el('h3', { className: 'svc-card-title', text: s.title }),
          el('p', { className: 'svc-card-desc', text: s.shortDesc }),
          capUl
        ]),
        el('a', {
          href: s.route,
          className: 'svc-card-link',
          'aria-label': 'Explore ' + s.title + ' service details and indicative pricing'
        }, [
          el('span', { text: 'Explore Service' }),
          el('span', { 'aria-hidden': 'true', text: '→' })
        ])
      ]);
      grid.appendChild(card);
    });
  }

  function renderServiceDetail(slug) {
    const root = document.getElementById('service-detail-root');
    const s = SERVICES[slug];
    if (!root || !s) return;

    const crumbNav = el('nav', { className: 'svc-breadcrumb', 'aria-label': 'Breadcrumb' }, [
      el('a', { href: '../../', text: 'Home' }),
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('a', { href: '../', text: 'Services' }),
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('span', { 'aria-current': 'page', text: s.title })
    ]);

    const hero = el('section', { className: 'svc-hero' }, [
      el('span', { className: 'svc-eyebrow', text: s.tag }),
      el('h1', { className: 'svc-h1', text: s.title }),
      el('p', { className: 'svc-lead', text: s.intro }),
      el('div', { className: 'svc-cta-row' }, [
        el('a', { href: '#pricing', className: 'btn-primary', text: 'View Indicative Pricing ↓' }),
        el('button', { type: 'button', className: 'btn-secondary', 'data-open-inquiry': 'true', text: 'Request a Project Estimate' })
      ])
    ]);

    const detailsGrid = el('section', { className: 'svc-detail-grid', 'aria-label': 'Service overview and deliverables' }, [
      el('div', { className: 'svc-panel svc-reveal' }, [
        el('h2', { text: 'Problems This Solves' }),
        el('ul', { className: 'svc-bullets' }, s.problems.map(function (p) { return el('li', { text: p }); }))
      ]),
      el('div', { className: 'svc-panel svc-reveal' }, [
        el('h2', { text: 'What Is Included' }),
        el('ul', { className: 'svc-bullets' }, s.included.map(function (p) { return el('li', { text: p }); }))
      ]),
      el('div', { className: 'svc-panel svc-reveal' }, [
        el('h2', { text: 'Technologies Used' }),
        el('ul', { className: 'svc-cap-list' }, s.tech.map(function (t) { return el('li', { className: 'svc-cap-item', text: t }); }))
      ]),
      el('div', { className: 'svc-panel svc-reveal' }, [
        el('h2', { text: 'Key Deliverables' }),
        el('ul', { className: 'svc-bullets' }, s.deliverables.map(function (d) { return el('li', { text: d }); }))
      ]),
      el('div', { className: 'svc-panel is-full svc-reveal' }, [
        el('h2', { text: 'Development Process' }),
        el('div', { className: 'svc-process-grid' }, s.process.map(function (st) {
          return el('div', { className: 'svc-step' }, [
            el('h3', { text: st.title }),
            el('p', { text: st.desc })
          ]);
        }))
      ])
    ]);

    const pricingSection = el('section', { className: 'svc-pricing-panel svc-reveal', id: 'pricing', 'aria-labelledby': 'pricing-heading' }, [
      el('span', { className: 'svc-section-kicker', text: 'Transparent Indicative Pricing' }),
      el('h2', { id: 'pricing-heading', className: 'svc-section-title', text: 'Indicative Starting Ranges' }),
      el('div', { className: 'svc-pricing-rows' }, PRICING_TIERS.map(function (tier) {
        const featured = s.pricingKeys.indexOf(tier.key) !== -1;
        return el('div', { className: 'svc-pricing-row' + (featured ? ' is-featured' : '') }, [
          el('div', null, [
            el('div', { className: 'svc-pricing-name', text: tier.name + (featured ? ' (Selected Service)' : '') }),
            el('div', { className: 'svc-pricing-scope', text: tier.scope })
          ]),
          el('div', { className: 'svc-pricing-range', text: tier.range })
        ]);
      })),
      el('div', { className: 'svc-pricing-notes' }, [
        el('ul', { className: 'svc-disclaimer-list' }, [
          el('li', { text: '• Final estimates depend on project requirements and scope.' }),
          el('li', { text: '• Complex integrations and additional features may affect costs.' }),
          el('li', { text: '• A custom quote is available after discussing your requirements.' })
        ]),
        el('button', { type: 'button', className: 'btn-primary', 'data-open-inquiry': 'true', text: 'Request a Project Estimate →' })
      ])
    ]);

    const projSection = el('section', { className: 'svc-panel svc-reveal', style: 'margin-bottom: clamp(44px, 6vw, 72px);' }, [
      el('span', { className: 'svc-section-kicker', text: 'Proof of Work' }),
      el('h2', { text: 'Relevant Portfolio Projects' }),
      el('div', { className: 'svc-proj-grid', style: 'margin-top: 16px;' }, s.projects.map(function (pr) {
        return el('a', { href: '../../project.html?id=' + pr.id, className: 'svc-proj-card' }, [
          el('span', { text: pr.tag }),
          el('strong', { text: pr.title + ' ↗' }),
          el('p', { text: pr.desc })
        ]);
      }))
    ]);

    const faqSection = el('section', { className: 'svc-panel svc-reveal', style: 'margin-bottom: clamp(44px, 6vw, 72px);' }, [
      el('span', { className: 'svc-section-kicker', text: 'FAQ' }),
      el('h2', { text: 'Frequently Asked Questions' }),
      el('div', { className: 'svc-faq-list', style: 'margin-top: 12px;' }, s.faqs.map(function (fq, idx) {
        const ansId = 'faq-ans-' + idx;
        const ans = el('div', { className: 'svc-faq-a', id: ansId, hidden: '' }, [document.createTextNode(fq.a)]);
        const btn = el('button', {
          type: 'button',
          className: 'svc-faq-q',
          'aria-expanded': 'false',
          'aria-controls': ansId
        }, [
          el('span', { text: fq.q }),
          el('span', { 'aria-hidden': 'true', text: '+' })
        ]);
        btn.addEventListener('click', function () {
          const open = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', open ? 'false' : 'true');
          btn.lastElementChild.textContent = open ? '+' : '−';
          if (open) ans.setAttribute('hidden', '');
          else ans.removeAttribute('hidden');
        });
        return el('div', { className: 'svc-faq-item' }, [btn, ans]);
      }))
    ]);

    root.appendChild(crumbNav);
    root.appendChild(hero);
    root.appendChild(detailsGrid);
    root.appendChild(pricingSection);
    root.appendChild(projSection);
    root.appendChild(faqSection);
  }

  function initInquiryModal(defaultServiceTitle) {
    const backdrop = document.getElementById('svc-inquiry-modal');
    const closeBtn = document.getElementById('svc-modal-close');
    const form = document.getElementById('svc-inquiry-form');
    if (!backdrop || !form) return;

    function openModal() {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      const nameInput = document.getElementById('inq-name');
      if (nameInput) setTimeout(function () { nameInput.focus(); }, 60);
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-open-inquiry], a[href="#inquiry"]');
      if (trigger) {
        e.preventDefault();
        openModal();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
    });

    const svcSelect = document.getElementById('inq-service');
    if (svcSelect && defaultServiceTitle) {
      svcSelect.value = defaultServiceTitle;
    }

    const resultBox = document.getElementById('inq-result');
    const submitBtn = document.getElementById('inq-submit');

    function setError(id, msg) {
      const input = document.getElementById(id);
      const err = document.getElementById(id + '-error');
      if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
    }

    function validate() {
      let ok = true;
      const name = document.getElementById('inq-name').value.trim();
      const email = document.getElementById('inq-email').value.trim();
      const service = document.getElementById('inq-service').value;
      const budget = document.getElementById('inq-budget').value;
      const timeline = document.getElementById('inq-timeline').value.trim();
      const desc = document.getElementById('inq-desc').value.trim();

      if (name.length < 2) { setError('inq-name', 'Please enter your full name.'); ok = false; } else setError('inq-name', '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('inq-email', 'Please enter a valid email address.'); ok = false; } else setError('inq-email', '');
      if (!service) { setError('inq-service', 'Please select a service.'); ok = false; } else setError('inq-service', '');
      if (!budget) { setError('inq-budget', 'Please select an estimated budget.'); ok = false; } else setError('inq-budget', '');
      if (timeline.length < 2) { setError('inq-timeline', 'Please specify an expected timeline.'); ok = false; } else setError('inq-timeline', '');
      if (desc.length < 15) { setError('inq-desc', 'Please share a brief project description (at least 15 characters).'); ok = false; } else setError('inq-desc', '');

      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const hp = document.getElementById('inq-company-url');
      if (hp && hp.value) return;

      if (!validate()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const payload = {
        name: document.getElementById('inq-name').value.trim(),
        email: document.getElementById('inq-email').value.trim(),
        service: document.getElementById('inq-service').value,
        budget: document.getElementById('inq-budget').value,
        timeline: document.getElementById('inq-timeline').value.trim(),
        description: document.getElementById('inq-desc').value.trim(),
        reference: (document.getElementById('inq-ref').value || '').trim(),
        _subject: 'New AVEZ Project Inquiry: ' + document.getElementById('inq-service').value + ' — ' + document.getElementById('inq-name').value.trim(),
        _template: 'table',
        _captcha: 'false'
      };

      const briefText = [
        'Project Inquiry — AVEZ®',
        'Name: ' + payload.name,
        'Email: ' + payload.email,
        'Service: ' + payload.service,
        'Estimated Budget: ' + payload.budget,
        'Expected Timeline: ' + payload.timeline,
        payload.reference ? 'Reference Link: ' + payload.reference : null,
        'Description:\n' + payload.description
      ].filter(Boolean).join('\n');

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Inquiry...';
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok && (data.success === 'true' || data.success === true), data: data };
        }).catch(function () { return { ok: res.ok }; });
      }).then(function (result) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request a Project Estimate →';
        showConfirmation(briefText, payload, result.ok);
      }).catch(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request a Project Estimate →';
        showConfirmation(briefText, payload, false);
      });
    });

    function showConfirmation(briefText, payload, deliveredDirectly) {
      if (!resultBox) return;
      resultBox.hidden = false;
      const mailHref = 'mailto:mdavez265@gmail.com?subject=' + encodeURIComponent('Project Inquiry: ' + payload.service + ' — ' + payload.name) + '&body=' + encodeURIComponent(briefText);
      const gcalHref = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(payload.service + ' Scoping — ' + payload.name + ' x Mohammed Avez') + '&details=' + encodeURIComponent(briefText) + '&location=' + encodeURIComponent('Google Meet') + '&add=' + encodeURIComponent('mdavez265@gmail.com');

      resultBox.innerHTML = '';
      resultBox.appendChild(el('h3', {
        text: deliveredDirectly ? 'Inquiry Sent Directly to Mohammed Avez ✓' : 'Direct Delivery Unavailable — Send Manually Below'
      }));
      resultBox.appendChild(el('p', {
        text: deliveredDirectly
          ? 'Your project details have been dispatched directly to mdavez265@gmail.com. You can also book a Google Meet slot or copy your brief below.'
          : 'Could not reach the email relay from this session. Send your validated brief directly via Email, Google Calendar + Meet, or Copy Brief below.'
      }));

      const copyBtn = el('button', { type: 'button', className: 'btn-secondary', text: 'Copy Inquiry Brief' });
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(briefText).then(function () {
            copyBtn.textContent = 'Copied Brief ✓';
          });
        }
      });

      resultBox.appendChild(el('div', { className: 'svc-cta-row' }, [
        el('a', { href: gcalHref, target: '_blank', rel: 'noopener noreferrer', className: 'btn-primary', text: 'Book Google Calendar + Meet ↗' }),
        el('a', { href: mailHref, className: 'btn-secondary', text: 'Send via Email ↗' }),
        copyBtn
      ]));
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileDrawer();
    const pageSlug = document.body.getAttribute('data-service-slug');
    if (pageSlug && SERVICES[pageSlug]) {
      renderServiceDetail(pageSlug);
      initInquiryModal(SERVICES[pageSlug].title);
    } else {
      renderServicesLanding();
      initInquiryModal('');
    }
    initReveals();
  });
})();
