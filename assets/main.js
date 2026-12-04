/* =====================================================================
   CONFIG: the only block you need to edit to change content/order
   ===================================================================== */
const CONFIG = {
    githubUsername: 'cyrax3589',

    // Repos shown FIRST, in exactly this order. Edit freely.
    pinnedRepos: [
        'Car_Rental_Management_System',
        'NUTRIX',
        'Real-Time-Sentiment-Analysis-Using-Twitter',
        'Reddit-Sentiment-Analyzer',
        'AI-Website-Sentiment-Analyzer'
    ],
    // Repos never shown.
    hiddenRepos: [],
    // Repos pushed to the end of the list.
    deprioritizedRepos: ['debabrata_kuiry','NUTRIX_Web_Service'],
    // Max GitHub cards before the "View All" card.
    maxProjects: 12,
    // Cache GitHub response (minutes) to avoid the 60 req/hour API limit.
    cacheMinutes: 30,

   // Collaboration projects: add more objects to this array.
    collabProjects: [
        {
            title: 'ECLIPSE',
            roleNote: 'Early Cancer Lesion Identification',
            description:
                'Standalone offline skin-cancer detection system built with Swin Transformer + DenseNet-169 + U-Net architecture, deployed as a Windows WPF MSI installer using ONNX for real-time local inference.',
            repoUrl: 'https://github.com/Vaibhav5012/ECLIPSE',
            logoUrl: 'assets/eclipse-logo.png',
            collaborators: [
                {
                    name: 'Anu-253',
                    github: 'https://github.com/Anu-253',
                    linkedin: 'https://www.linkedin.com/in/anagha-p-kulkarni-723498341/'
                },
                {
                    name: 'B Chiru Vaibhav',
                    github: 'https://github.com/Vaibhav5012',
                    linkedin: 'https://www.linkedin.com/in/bchiruvaibhav/'
                }
            ]
        },
        {
            title: 'NUTRIX',
            roleNote: 'Nutrient Monitoring & Intelligence Exchange System',
            description:
                'AIoT-based smart agriculture and soil macronutrient profiling platform integrating ESP32 hardware, Ion-Selective Electrode (ISE) sensors, a FastAPI/MongoDB backend, and a Jetpack Compose Android app.',
            repoUrl: 'https://github.com/cyrax3589/NUTRIX',
            logoUrl: 'assets/nutrix-logo.png',
            collaborators: [
                {
                    name: 'Anu-253',
                    github: 'https://github.com/Anu-253',
                    linkedin: 'https://www.linkedin.com/in/anagha-p-kulkarni-723498341/'
                },
                {
                    name: 'B Chiru Vaibhav',
                    github: 'https://github.com/Vaibhav5012',
                    linkedin: 'https://www.linkedin.com/in/bchiruvaibhav/'
                }
            ]
        }
    ],

    // Path to your CV (case-sensitive on GitHub Pages).
    cvPath: 'assets/Debabrata_Kuiry_CV.pdf',

    skillsJsonUrl: 'data/skills.json',
    iconBasePath: 'assets/icons/'
};

/* ---------- helpers ---------- */
function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
}

// Only allow http(s) links in generated markup.
function safeUrl(url) {
    return /^https?:\/\//i.test(String(url || '')) ? esc(url) : '#';
}

// Replace a broken <img> with a fallback (emoji / letter) without inline handlers.
function attachImgFallback(root, fallbackText) {
    root.querySelectorAll('img[data-fallback]').forEach(img => {
        const swap = () => {
            const parent = img.parentElement;
            if (!parent) return;
            img.remove();
            parent.textContent = fallbackText(img);
        };
        img.addEventListener('error', swap, { once: true });
        if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) swap();
    });
}

function setupCarousel(carousel, prevBtn, nextBtn) {
    if (!carousel) return;
    const step = dir => {
        const card = carousel.querySelector('.project-card');
        if (!card) return;
        const gap = parseFloat(getComputedStyle(carousel).columnGap) || 16;
        carousel.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    };
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));
    carousel.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
}

/* =====================================================================
   1) Navbar, active links, smooth scroll, mobile menu, hero photo, year
   ===================================================================== */
(function () {
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('nav-links');
    const toggle = document.getElementById('nav-toggle');
    const links = Array.from(document.querySelectorAll('.nav-links a'));
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const navH = () =>
        parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64;

    function updateActive() {
        const probe = navH() + 80;
        let current = null;
        links.forEach(a => {
            const href = a.getAttribute('href');
            if (!href || href.charAt(0) !== '#' || href.length < 2) return;
            const sec = document.querySelector(href);
            if (!sec) return;
            const r = sec.getBoundingClientRect();
            if (r.top <= probe && r.bottom > probe) current = a;
        });
        links.forEach(a => a.classList.toggle('active', a === current));
    }

    function closeMenu() {
        if (!toggle || !navLinks) return;
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(open));
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
        document.addEventListener('click', e => {
            if (!navbar.contains(e.target)) closeMenu();
        });
    }

    window.addEventListener('scroll', () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
        updateActive();
    }, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href.length < 2) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            closeMenu();
            const top = target.getBoundingClientRect().top + window.pageYOffset - navH() + 1;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // Hero portrait: show initials if assets/profile.png is missing
    const visual = document.getElementById('hero-visual');
    const photo = document.getElementById('hero-photo');
    if (visual && photo) {
        const noPhoto = () => visual.classList.add('no-photo');
        photo.addEventListener('error', noPhoto, { once: true });
        if (photo.complete && photo.naturalWidth === 0) noPhoto();
    }

    updateActive();
})();

/* =====================================================================
   2) Skills from data/skills.json
   ===================================================================== */
(function () {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    async function loadSkills() {
        try {
            const res = await fetch(CONFIG.skillsJsonUrl);
            if (!res.ok) throw new Error('Failed to load skills');
            const skills = await res.json();
            if (!Array.isArray(skills)) throw new Error('skills.json must be an array');

            grid.innerHTML = '';
            skills.forEach(skill => {
                const name = (skill && skill.name) || 'Unnamed skill';
                const file = (skill && skill.file) || '';
                const card = document.createElement('div');
                card.className = 'skill-card';
                card.innerHTML = `
                    <div class="skill-logo-wrap">${file
                        ? `<img data-fallback src="${esc(CONFIG.iconBasePath + file)}" alt="${esc(name)} logo" data-letter="${esc(name.charAt(0).toUpperCase())}">`
                        : esc(name.charAt(0).toUpperCase())}</div>
                    <div class="skill-name">${esc(name)}</div>`;
                grid.appendChild(card);
                attachImgFallback(card, img => img.dataset.letter || '?');
            });
        } catch (err) {
            console.error('Error loading skills:', err);
            grid.innerHTML = '<p class="empty-note">Skills could not be loaded. Check that data/skills.json exists and is valid JSON.</p>';
        }
    }
    loadSkills();
})();

/* =====================================================================
   3) GitHub projects carousel (pinned first, cached, with fallback)
   ===================================================================== */
(function () {
    const carousel = document.getElementById('projects-carousel');
    if (!carousel) return;
    setupCarousel(carousel, document.getElementById('projects-prev'), document.getElementById('projects-next'));

    const user = CONFIG.githubUsername;
    const API = `https://api.github.com/users/${user}/repos?per_page=100&sort=updated`;
    const CACHE_KEY = `gh-repos:${user}`;

    const logoUrl = name => `https://raw.githubusercontent.com/${user}/${name}/main/${name}.png`;

    function readCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            const { t, data } = JSON.parse(raw);
            return { fresh: Date.now() - t < CONFIG.cacheMinutes * 60000, data };
        } catch (_) { return null; }
    }
    function writeCache(data) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data })); } catch (_) { /* ignore */ }
    }

    // Pinned (in config order) -> others by stars -> recency -> deprioritized last.
    function orderRepos(repos) {
        const hidden = new Set(CONFIG.hiddenRepos);
        const sink = new Set(CONFIG.deprioritizedRepos);
        const pinnedIdx = new Map(CONFIG.pinnedRepos.map((n, i) => [n, i]));
        const rank = r => pinnedIdx.has(r.name) ? pinnedIdx.get(r.name)
            : sink.has(r.name) ? 100000 : 1000;

        return repos
            .filter(r => r && !r.fork && !r.archived && !hidden.has(r.name))
            .sort((a, b) => {
                const d = rank(a) - rank(b);
                if (d) return d;
                if (b.stargazers_count !== a.stargazers_count) return b.stargazers_count - a.stargazers_count;
                return new Date(b.updated_at) - new Date(a.updated_at);
            })
            .slice(0, CONFIG.maxProjects);
    }

    function repoCard(repo) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-head">
                <div class="project-logo-wrapper">
                    <img data-fallback src="${esc(logoUrl(repo.name))}" alt="${esc(repo.name)} logo">
                </div>
                <div class="project-title">${esc(repo.name)}</div>
            </div>
            <p class="description-text">${esc(repo.description || 'Project description coming soon.')}</p>
            <div class="project-footer">
                <a class="project-link" href="${safeUrl(repo.html_url)}" target="_blank" rel="noopener">View on GitHub →</a>
            </div>`;
        carousel.appendChild(card);
        attachImgFallback(card, () => '📦');
    }

    function viewAllCard() {
        const card = document.createElement('div');
        card.className = 'project-card view-all';
        card.innerHTML = `
            <img src="assets/icons/folder.png" alt="" onerror="this.replaceWith(document.createTextNode('📁'))">
            <div class="project-title">View All Projects</div>
            <a class="project-link" href="https://github.com/${esc(user)}?tab=repositories" target="_blank" rel="noopener">View All →</a>`;
        carousel.appendChild(card);
    }

    function render(repos) {
        carousel.innerHTML = '';
        orderRepos(repos).forEach(repoCard);
        viewAllCard();
    }

    // If the API is down or rate-limited, still show the pinned repos as links.
    function renderFallback() {
        carousel.innerHTML = '';
        CONFIG.pinnedRepos.forEach(name => repoCard({
            name,
            description: 'Live details are unavailable right now. Open the repository on GitHub.',
            html_url: `https://github.com/${user}/${name}`
        }));
        viewAllCard();
    }

    async function load() {
        const cached = readCache();
        if (cached && cached.fresh) { render(cached.data); return; }
        try {
            const res = await fetch(API);
            if (!res.ok) throw new Error('GitHub API error ' + res.status);
            const data = await res.json();
            if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
            writeCache(data);
            render(data);
        } catch (err) {
            console.error('Error loading GitHub projects:', err);
            if (cached) render(cached.data); else renderFallback();
        }
    }
    load();
})();

/* =====================================================================
   4) Collaboration projects carousel (CONFIG.collabProjects)
   ===================================================================== */
(function () {
    const carousel = document.getElementById('collab-carousel');
    if (!carousel) return;
    setupCarousel(carousel, document.getElementById('collab-prev'), document.getElementById('collab-next'));

    function render() {
        carousel.innerHTML = '';
        const list = CONFIG.collabProjects || [];

        if (!list.length) {
            carousel.innerHTML = `
                <div class="project-card">
                    <div class="project-title">No collaboration projects yet</div>
                    <p class="description-text">Add an entry to CONFIG.collabProjects in main.js to show shared work here.</p>
                </div>`;
            return;
        }

        list.forEach(p => {
            const people = (p.collaborators || []).map(c => `
                <li><strong>${esc(c.name)}</strong>
                    ${c.github ? `<a href="${safeUrl(c.github)}" target="_blank" rel="noopener">GitHub</a>` : ''}
                    ${c.linkedin ? `<a href="${safeUrl(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : ''}
                </li>`).join('');

            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <div class="project-head">
                    <div class="project-logo-wrapper">${p.logoUrl
                        ? `<img data-fallback src="${esc(p.logoUrl)}" alt="${esc(p.title)} logo">`
                        : '🤝'}</div>
                    <div class="project-title">${esc(p.title)}</div>
                    ${p.roleNote ? `<div class="project-role">${esc(p.roleNote)}</div>` : ''}
                </div>
                <p class="description-text">${esc(p.description)}</p>
                <div class="project-footer">
                    <a class="project-link" href="${safeUrl(p.repoUrl)}" target="_blank" rel="noopener">View collaboration repo →</a>
                </div>
                ${people ? `<div class="collab-people"><h4>Collaborators</h4><ul>${people}</ul></div>` : ''}`;
            carousel.appendChild(card);
            attachImgFallback(card, () => '🤝');
        });
    }
    render();
})();

/* =====================================================================
   5) Download CV: only downloads if a real PDF exists at CONFIG.cvPath
   (a missing file on GitHub Pages returns the 404 HTML page, which
   browsers would otherwise save as a ".htm" file)
   ===================================================================== */
(function () {
    const btn = document.getElementById('cv-btn');
    const toast = document.getElementById('toast');
    if (!btn) return;
    btn.setAttribute('href', CONFIG.cvPath);

    let timer;
    function say(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove('show'), 5000);
    }
    function save() {
        const a = document.createElement('a');
        a.href = CONFIG.cvPath;
        a.download = CONFIG.cvPath.split('/').pop();
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    btn.addEventListener('click', async e => {
        e.preventDefault();
        try {
            const res = await fetch(CONFIG.cvPath, { method: 'HEAD', cache: 'no-store' });
            const type = (res.headers.get('content-type') || '').toLowerCase();
            if (res.ok && type.includes('pdf')) save();
            else say('CV not found at ' + CONFIG.cvPath + '. Upload the PDF with that exact name.');
        } catch (_) {
            save(); // e.g. opened from disk: let the browser try directly
        }
    });
})();