(function () {
  'use strict';

  const HERO_NODES = [
    {
      id: 'aws',
      short: 'AWS Cloud',
      title: 'Amazon Web Services (AWS)',
      tag: 'Cloud Infrastructure',
      accent: 'amber',
      angle: -0.55,
      radius: 2.15,
      y: -0.42,
      body: 'Provisioning compute, networking, storage, and least-privilege access across core AWS services.',
      chips: ['EC2', 'VPC', 'Lambda', 'S3', 'IAM', 'Security Groups']
    },
    {
      id: 'jenkins',
      short: 'Jenkins CI/CD',
      title: 'Jenkins & Pipeline Automation',
      tag: 'Continuous Delivery',
      accent: 'teal',
      angle: 0.45,
      radius: 2.25,
      y: 0.42,
      body: 'Declarative Jenkinsfiles in Groovy triggered by GitHub webhooks with Maven builds, rollback, and notifications.',
      chips: ['Declarative Pipeline', 'Groovy', 'Webhooks', 'Apache Maven']
    },
    {
      id: 'docker',
      short: 'Docker',
      title: 'Containerization',
      tag: 'Containers',
      accent: 'teal',
      angle: 1.5,
      radius: 2.08,
      y: -0.56,
      body: 'Packaging React and web workloads into reproducible Docker containers scanned before EC2 deployment.',
      chips: ['Dockerfile', 'Image Scans', 'Container Deploy']
    },
    {
      id: 'k8s',
      short: 'Kubernetes',
      title: 'Container Orchestration',
      tag: 'Orchestration',
      accent: 'amber',
      angle: 2.5,
      radius: 2.18,
      y: 0.34,
      body: 'Hands-on training orchestrating containerized workloads with Kubernetes during PySpiders DevOps traineeship.',
      chips: ['Kubernetes', 'Pods', 'Deployments', 'Service Scaling']
    },
    {
      id: 'security',
      short: 'DevSecOps',
      title: 'Security & Vulnerability Scanning',
      tag: 'Security & IAM',
      accent: 'amber',
      angle: 3.45,
      radius: 2.2,
      y: -0.35,
      body: 'Automated static quality and CVE checks in pipelines plus IAM policies and read-only S3 bucket rules.',
      chips: ['SonarQube', 'OWASP Check', 'Trivy', 'IAM Policies']
    },
    {
      id: 'linux',
      short: 'Linux & Bash',
      title: 'Linux Administration & Scripting',
      tag: 'Systems',
      accent: 'teal',
      angle: 4.45,
      radius: 2.12,
      y: 0.45,
      body: 'Managing EC2 Linux hosts, SSH deployment channels, user permissions, and automated Bash & Python workflows.',
      chips: ['Linux', 'Bash/Shell', 'Python', 'SSH']
    },
    {
      id: 'github',
      short: 'Git & GitHub',
      title: 'Source Control & Webhooks',
      tag: 'Version Control',
      accent: 'teal',
      angle: 5.38,
      radius: 2.15,
      y: -0.22,
      body: 'Version-controlled pipelines and repositories powering automated commit-triggered CI builds.',
      chips: ['Git', 'GitHub', 'Rupesh1908']
    }
  ];

  const PIPELINES = {
    'web-app': {
      label: 'Web App CI/CD',
      repo: 'https://github.com/Rupesh1908/web-app',
      stages: [
        { name: 'Checkout', tool: 'GitHub Webhook', status: 'Verified', logs: ['[webhook] Push event detected on github.com/Rupesh1908/web-app (branch: main)', '[git] Fetching commit and loading declarative Jenkinsfile...'] },
        { name: 'Dependencies', tool: 'Build Env', status: 'Installed', logs: ['[deps] Installing application dependencies cleanly', '[deps] Package integrity verified'] },
        { name: 'Build', tool: 'Jenkins Stage', status: 'Packaged', logs: ['[build] Executing build stage in Groovy Declarative Pipeline', '[build] Artifact archived with build metadata'] },
        { name: 'SSH Deploy', tool: 'AWS EC2', status: 'Deployed', logs: ['[ssh] Opening SSH session to AWS EC2 Linux instance', '[deploy] Syncing artifact with basic rollback checkpoint'] },
        { name: 'Notify', tool: 'Build Status', status: 'Healthy', logs: ['[notify] Build status notification dispatched — SUCCESS', '[trace] Deployment traceable to triggering Git commit'] }
      ]
    },
    'zomato': {
      label: 'React + DevSecOps',
      repo: 'https://github.com/Rupesh1908/zomato-project1',
      stages: [
        { name: 'Checkout', tool: 'GitHub Source', status: 'Verified', logs: ['[git] Cloning github.com/Rupesh1908/zomato-project1', '[jenkins] Pipeline triggered on AWS EC2 controller'] },
        { name: 'Quality Gate', tool: 'SonarQube', status: 'Analyzed', logs: ['[sonar] Running static analysis on React Zomato clone source', '[sonar] Code quality report published'] },
        { name: 'Dep Scan', tool: 'OWASP Check', status: 'Scanned', logs: ['[owasp] Scanning project dependencies for known CVEs', '[owasp] Dependency-Check report archived'] },
        { name: 'Containerize', tool: 'Docker + Trivy', status: 'Hardened', logs: ['[docker] Building container image from application workspace', '[trivy] Scanning container image layers for vulnerabilities'] },
        { name: 'EC2 Deploy', tool: 'AWS EC2', status: 'Live', logs: ['[deploy] Starting containerized React app on AWS EC2', '[verify] Container health check passed — pipeline complete'] }
      ]
    },
    's3-static': {
      label: 'AWS S3 Hosting',
      repo: null,
      stages: [
        { name: 'IAM Setup', tool: 'Least Privilege', status: 'Configured', logs: ['[iam] Provisioning IAM user and scoped permissions policy', '[iam] Restricting write/delete to authorized principals'] },
        { name: 'Bucket Config', tool: 'Amazon S3', status: 'Enabled', logs: ['[s3] Enabling static website hosting on Amazon S3 bucket', '[s3] Configuring index.html and error document routes'] },
        { name: 'Bucket Policy', tool: 'Read-Only ACL', status: 'Applied', logs: ['[policy] Attaching bucket policy for public read-only objects', '[policy] Keeping PutObject and DeleteObject restricted'] },
        { name: 'Upload Site', tool: 'HTML / CSS', status: 'Synced', logs: ['[upload] Deploying static HTML/CSS site assets to S3', '[verify] Index and error document responses confirmed'] },
        { name: 'Access Audit', tool: 'AWS IAM', status: 'Compliant', logs: ['[audit] Confirming least-privilege access rules active', '[done] Static website serving cleanly from Amazon S3'] }
      ]
    }
  };

  const SKILLS_DATA = [
    { name: 'AWS EC2', cat: 'cloud', accent: 'amber', note: 'Deployed web applications, Jenkins CI/CD controllers, and containerized React workloads on Linux EC2 instances.' },
    { name: 'Amazon S3', cat: 'cloud', accent: 'amber', note: 'Hosted static HTML/CSS websites with index/error document routing and public read-only bucket policies.' },
    { name: 'IAM', cat: 'security', accent: 'amber', note: 'Managed IAM users, roles, and least-privilege policies across AWS services and S3 hosting.' },
    { name: 'VPC', cat: 'cloud', accent: 'amber', note: 'Configured cloud networking concepts, VPC structure, and Security Groups for EC2 instances.' },
    { name: 'Lambda', cat: 'cloud', accent: 'amber', note: 'Listed among core AWS cloud computing services explored during DevOps training.' },
    { name: 'Jenkins', cat: 'cicd', accent: 'teal', note: 'Authored Declarative Pipelines (Groovy) with GitHub webhooks, Maven builds, rollback, and notifications.' },
    { name: 'Groovy', cat: 'cicd', accent: 'teal', note: 'Used Groovy syntax to author multi-stage Jenkinsfile declarative pipelines.' },
    { name: 'Maven', cat: 'cicd', accent: 'teal', note: 'Configured Jenkins pipelines with Apache Maven for automated build, test, and deployment.' },
    { name: 'Webhooks', cat: 'cicd', accent: 'teal', note: 'Integrated GitHub webhooks to trigger automated CI builds on every commit.' },
    { name: 'Docker', cat: 'containers', accent: 'teal', note: 'Containerized React (Zomato clone) and practice applications for reproducible EC2 deployments.' },
    { name: 'Kubernetes', cat: 'containers', accent: 'amber', note: 'Learned container orchestration with Kubernetes during the PySpiders DevOps trainee program.' },
    { name: 'SonarQube', cat: 'security', accent: 'teal', note: 'Integrated into Jenkins pipeline on AWS EC2 for code quality inspection on containerized React app.' },
    { name: 'OWASP', cat: 'security', accent: 'amber', note: 'Added OWASP Dependency-Check scans to identify vulnerable dependencies before deployment.' },
    { name: 'Trivy', cat: 'security', accent: 'amber', note: 'Scanned Docker container images with Trivy to surface security vulnerabilities early.' },
    { name: 'Linux', cat: 'security', accent: 'teal', note: 'Administered Linux (EC2) environments, user permissions, SSH access, and routine operations.' },
    { name: 'SSH', cat: 'security', accent: 'teal', note: 'Automated remote application deployments to AWS EC2 instances over SSH.' },
    { name: 'Python', cat: 'scripting', accent: 'amber', note: 'Programming & workflow automation; certified in NPTEL "The Joy of Computing Using Python".' },
    { name: 'Bash', cat: 'scripting', accent: 'teal', note: 'Wrote shell scripts to automate routine Linux administration tasks on EC2.' },
    { name: 'Git', cat: 'scripting', accent: 'teal', note: 'Daily source version control and repository branching workflows.' },
    { name: 'GitHub', cat: 'scripting', accent: 'teal', note: 'Hosts web-app and zomato-project1 repositories integrated with Jenkins webhooks.' },
    { name: 'VS Code', cat: 'scripting', accent: 'amber', note: 'Primary editor for pipelines, scripts, and web projects alongside AI-assisted debugging.' }
  ];

  const TERMINAL_RESPONSES = {
    help: () => `<span class="term-cyan">Available commands:</span>
  whoami      — Profile summary & headline
  skills      — Technical skills grouped by domain
  projects    — Resume projects with GitHub repos
  experience  — Current DevOps internship details
  education   — Academic degree & CGPA
  certs       — Certifications & leadership
  contact     — Email, phone, GitHub & LinkedIn
  ls          — List portfolio sections
  clear       — Clear terminal screen`,
    whoami: () => `<span class="term-accent">UPPULETI RUPESH</span>
DevOps Engineer | AWS | CI/CD | Linux | Python & Bash
Location: Tirupati, India

B.Tech in Computer Science & Engineering (AI/ML) with hands-on experience
across Linux administration, shell scripting, Jenkins CI/CD, Maven, AWS core
services (EC2, VPC, Lambda, S3, IAM), Docker, Kubernetes, and Git.`,
    skills: () => `<span class="term-cyan">Programming & Scripting:</span> Python, Bash/Shell scripting, workflow automation
<span class="term-cyan">CI/CD:</span> Jenkins (Declarative Pipeline, Groovy), GitHub Webhooks, Apache Maven
<span class="term-cyan">Containers:</span> Docker, Kubernetes
<span class="term-cyan">Cloud (AWS):</span> EC2, VPC, Lambda, S3, IAM
<span class="term-cyan">Linux & Networking:</span> Linux admin, SSH, user permissions, VPC, Security Groups
<span class="term-cyan">Security & Access:</span> SonarQube, OWASP Dependency-Check, Trivy, IAM & S3 policies
<span class="term-cyan">Version Control:</span> Git, GitHub
<span class="term-cyan">AI & Tools:</span> ChatGPT, Claude, VS Code, IDLE`,
    projects: () => `<span class="term-accent">01. CI/CD Automated Deployment of a Web Application</span>
    Stack: Jenkins, GitHub, AWS EC2, Linux, SSH
    Repo:  https://github.com/Rupesh1908/web-app

<span class="term-accent">02. CI/CD Pipeline for a Containerized React Application</span>
    Stack: Jenkins, Docker, SonarQube, OWASP Dependency-Check, Trivy, AWS EC2
    Repo:  https://github.com/Rupesh1908/zomato-project1

<span class="term-accent">03. Static Website Hosting on AWS</span>
    Stack: Amazon S3, EC2, IAM (least privilege & read-only bucket policy)`,
    experience: () => `<span class="term-accent">DevOps Engineer (Trainee)</span> — PySpiders | DevOps
Period: June 2026 – Present
  • Administered Linux (EC2) environments and automated tasks with shell scripts
  • Configured Jenkins CI/CD pipelines with Maven for build, test & deploy
  • Explored AWS core services (EC2, S3, IAM) for cloud & access management
  • Containerized apps with Docker and learned orchestration with Kubernetes`,
    education: () => `<span class="term-accent">B.Tech — Computer Science and Engineering (AI & ML)</span>
Siddarth Institute of Engineering and Technology
2022 – 2026 | CGPA: 7.68 / 10`,
    certs: () => `<span class="term-cyan">Certifications & Achievements:</span>
  • NPTEL — The Joy of Computing Using Python
  • Led college Kabaddi team to the finals`,
    contact: () => `<span class="term-cyan">Email:</span>    rupeshuppuleti6@gmail.com
<span class="term-cyan">Phone:</span>    +91 9160733107
<span class="term-cyan">GitHub:</span>   https://github.com/Rupesh1908
<span class="term-cyan">LinkedIn:</span> https://linkedin.com/in/rupesh-uppuleti-650b09420
<span class="term-cyan">Location:</span> Tirupati, India`,
    ls: () => `about/   projects/   pipeline-sim/   skills-3d/   experience/   terminal/   contact/`
  };

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2300);
  }

  // Theme toggle
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('rupesh-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }
  const themeBtn = document.getElementById('theme-toggle');
  const updateThemeIcon = () => {
    const isLight = html.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeBtn.innerHTML = isLight
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  };
  if (themeBtn) {
    updateThemeIcon();
    themeBtn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      localStorage.setItem('rupesh-theme', next);
      updateThemeIcon();
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('is-open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('is-open')));
  }

  // Hero 3D Node Inspector + Engine init
  const updateInspector = (node) => {
    const titleEl = document.getElementById('insp-title');
    const tagEl = document.getElementById('insp-tag');
    const bodyEl = document.getElementById('insp-body');
    const chipsEl = document.getElementById('insp-chips');
    if (!titleEl) return;
    titleEl.textContent = node.title;
    tagEl.textContent = node.tag;
    bodyEl.textContent = node.body;
    chipsEl.innerHTML = node.chips.map(c => `<span class="mini-chip">${c}</span>`).join('');
  };
  updateInspector(HERO_NODES[0]);

  const heroCanvas = document.getElementById('hero-canvas');
  let heroScene = null;
  if (heroCanvas && window.DevOpsCluster3D) {
    heroScene = new window.DevOpsCluster3D(heroCanvas, HERO_NODES, updateInspector);
    document.getElementById('ctrl-reset')?.addEventListener('click', () => {
      heroScene.reset();
      document.getElementById('ctrl-orbit')?.classList.add('is-active');
    });
    document.getElementById('ctrl-orbit')?.addEventListener('click', (e) => {
      const active = heroScene.toggleOrbit();
      e.currentTarget.classList.toggle('is-active', active);
      e.currentTarget.textContent = active ? 'Orbit: On' : 'Orbit: Off';
    });
    document.getElementById('ctrl-zoom-in')?.addEventListener('click', () => heroScene.adjustZoom(0.14));
    document.getElementById('ctrl-zoom-out')?.addEventListener('click', () => heroScene.adjustZoom(-0.14));
  }

  // 3D Tilt Project Cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -9;
      const ry = ((x / rect.width) - 0.5) * 10;
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const pipeKey = card.getAttribute('data-pipeline');
      if (pipeKey) {
        selectPipeline(pipeKey);
        document.getElementById('pipeline-simulator')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // 3D Pipeline Simulator
  let activePipe = 'web-app';
  let simTimer = null;

  const renderPipeline = (key) => {
    const p = PIPELINES[key];
    const track = document.getElementById('pipeline-track');
    const consoleEl = document.getElementById('pipeline-console');
    if (!track || !p) return;

    track.innerHTML = p.stages.map((st, idx) => `
      <div class="pipe-stage" data-stage="${idx}">
        <div class="pipe-stage-num">
          <span>STAGE 0${idx + 1}</span>
          <span class="pipe-led"></span>
        </div>
        <div class="pipe-stage-name">${st.name}</div>
        <div class="pipe-stage-tool">${st.tool}</div>
        <div class="pipe-stage-status" data-status="${idx}">Ready</div>
      </div>
      ${idx < p.stages.length - 1 ? '<div class="pipe-connector" aria-hidden="true">›</div>' : ''}
    `).join('');

    if (consoleEl) {
      const repoLine = p.repo ? `Repository: ${p.repo}` : 'Target: Amazon S3 Static Website Bucket';
      consoleEl.innerHTML = `<span class="log-muted">$ # ${p.label} — ${repoLine}</span>\n<span class="log-info">Ready. Click "Simulate Pipeline" to step through each stage.</span>`;
    }

    document.querySelectorAll('.pipe-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-pipe') === key);
    });
    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.toggle('is-selected', card.getAttribute('data-pipeline') === key);
    });
  };

  const selectPipeline = (key) => {
    clearInterval(simTimer);
    activePipe = key;
    renderPipeline(key);
  };

  const runSimulation = () => {
    clearInterval(simTimer);
    const p = PIPELINES[activePipe];
    renderPipeline(activePipe);
    const consoleEl = document.getElementById('pipeline-console');
    const runBtn = document.getElementById('btn-run-pipeline');
    if (runBtn) runBtn.disabled = true;
    consoleEl.innerHTML = `<span class="log-info">[jenkins] Starting pipeline: ${p.label}</span>\n`;

    let idx = 0;
    const step = () => {
      if (idx > 0) {
        const prev = document.querySelector(`.pipe-stage[data-stage="${idx - 1}"]`);
        const prevSt = document.querySelector(`[data-status="${idx - 1}"]`);
        if (prev) { prev.classList.remove('is-running'); prev.classList.add('is-done'); }
        if (prevSt) prevSt.textContent = p.stages[idx - 1].status;
      }

      if (idx >= p.stages.length) {
        consoleEl.innerHTML += `<span class="log-ok">✓ Pipeline finished — all ${p.stages.length} stages passed cleanly.</span>`;
        consoleEl.scrollTop = consoleEl.scrollHeight;
        clearInterval(simTimer);
        if (runBtn) runBtn.disabled = false;
        return;
      }

      const stageEl = document.querySelector(`.pipe-stage[data-stage="${idx}"]`);
      const stText = document.querySelector(`[data-status="${idx}"]`);
      if (stageEl) stageEl.classList.add('is-running');
      if (stText) stText.textContent = 'Running...';

      const st = p.stages[idx];
      consoleEl.innerHTML += `<span class="log-run">→ Stage 0${idx + 1}: ${st.name} (${st.tool})</span>\n`;
      for (const l of st.logs) {
        consoleEl.innerHTML += `  ${l}\n`;
      }
      consoleEl.scrollTop = consoleEl.scrollHeight;
      idx++;
    };

    step();
    simTimer = setInterval(step, 880);
  };

  renderPipeline(activePipe);
  document.querySelectorAll('.pipe-tab').forEach(btn => {
    btn.addEventListener('click', () => selectPipeline(btn.getAttribute('data-pipe')));
  });
  document.getElementById('btn-run-pipeline')?.addEventListener('click', runSimulation);

  // 3D Skills Sphere
  const catNames = {
    all: 'All Domains',
    cloud: 'AWS & Cloud',
    cicd: 'CI/CD Pipeline',
    containers: 'Containers',
    security: 'Linux & Security',
    scripting: 'Scripting & Tools'
  };
  const updateSkillDetail = (sk) => {
    const n = document.getElementById('skill-detail-name');
    const c = document.getElementById('skill-detail-cat');
    const d = document.getElementById('skill-detail-note');
    if (n) n.textContent = sk.name;
    if (c) c.textContent = catNames[sk.cat] || sk.cat;
    if (d) d.textContent = sk.note;
  };
  updateSkillDetail(SKILLS_DATA[0]);

  const sphereCanvas = document.getElementById('skill-sphere');
  let sphere = null;
  if (sphereCanvas && window.SkillSphere3D) {
    sphere = new window.SkillSphere3D(sphereCanvas, SKILLS_DATA, updateSkillDetail);
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        sphere.setFilter(btn.getAttribute('data-cat'));
      });
    });
  }

  // Interactive Terminal
  const termOut = document.getElementById('terminal-output');
  const termInput = document.getElementById('terminal-input');

  const execCmd = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      termOut.innerHTML = '';
      return;
    }
    const line = document.createElement('div');
    line.className = 'term-line';
    const fn = TERMINAL_RESPONSES[cmd];
    const body = fn
      ? fn()
      : `<span class="term-dim">Command not found: ${cmd.replace(/[<>]/g, '')}. Type "help" for available commands.</span>`;
    line.innerHTML = `<span class="term-prompt">rupesh@devops:~$</span> <span class="term-cmd">${cmd.replace(/[<>]/g, '')}</span>\n${body}`;
    termOut.appendChild(line);
    termOut.scrollTop = termOut.scrollHeight;
  };

  if (termOut) {
    execCmd('whoami');
    termOut.innerHTML += `<div class="term-line"><span class="term-dim">Tip: click a quick command above or type "help" below.</span></div>`;
  }
  termInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      execCmd(termInput.value);
      termInput.value = '';
    }
  });
  document.querySelectorAll('.cmd-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      execCmd(btn.getAttribute('data-cmd'));
      termInput?.focus();
    });
  });

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Honest mailto composer
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const subj = document.getElementById('cf-subject').value.trim() || 'DevOps Opportunity';
    const msg = document.getElementById('cf-message').value.trim();
    const body = encodeURIComponent(`Hi Rupesh,\n\n${msg}\n\nBest,\n${name || 'Hiring Team'}`);
    window.location.href = `mailto:rupeshuppuleti6@gmail.com?subject=${encodeURIComponent(subj)}&body=${body}`;
    showToast('Opening your email client...');
  });

  // Print summary button
  document.getElementById('btn-print')?.addEventListener('click', () => window.print());

  // Reveal on scroll + active nav link
  const observer = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) en.target.classList.add('in-view');
    }
  }, { threshold: 0.04 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { rootMargin: '-38% 0px -52% 0px' });
  sections.forEach(s => spy.observe(s));
})();
