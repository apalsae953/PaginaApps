/* Snoker Studios: barra por capítulos, buscador por tecnología, proyectos con
   pantalla fija, sprites del arte y diálogo para abrir una app en el móvil. */
(() => {
    'use strict';

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touch = window.matchMedia('(pointer: coarse)').matches;

    /* ---------- Dispositivo ---------- */
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    root.dataset.platform = isIOS ? 'ios' : isAndroid ? 'android' : 'desktop';

    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    /* ---------- Palabras que encuentran cada proyecto: tecnologías y temas ---------- */
    const SW = ['pwa', 'service worker', 'service workers', 'service', 'worker', 'workers', 'offline', 'sin conexion'];
    const KEYS = {
        viceplan: ['next', 'nextjs', 'next js', 'typescript', 'ts', 'react', 'firebase', 'firestore', 'auth',
            'autenticacion', 'login', 'google', 'tiempo real', 'realtime', 'tailwind', 'shadcn', 'radix', 'zustand',
            'dnd kit', 'drag and drop', 'arrastrar', 'kanban', 'scrum', 'agil', 'agile', 'gestion de proyectos',
            'proyectos', 'tareas', 'tablero', 'gdd', 'videojuegos', 'burndown', 'metricas', 'equipo', 'multiusuario',
            'seguridad', 'rgpd', 'backend', 'base de datos'],
        tizamister: ['react', 'vite', 'typescript', 'ts', 'firebase', 'firestore', 'auth',
            'autenticacion', 'login', 'google', 'invitado', ...SW, 'sin cobertura', 'vitest', 'tests',
            'test', 'testing', 'drag and drop', 'arrastrar', 'futbol', 'entrenador', 'entrenadores',
            'alineacion', 'alineaciones', 'tactica', 'pizarra', 'sistemas', 'plantilla', 'exportar imagen'],
        monet: ['react', 'vite', 'react router', 'router', 'capacitor', 'android', 'apk', 'javascript', ...SW,
            'finanzas', 'gastos', 'ingresos', 'presupuesto', 'presupuestos', 'dinero', 'ahorro', 'cuentas', 'graficos'],
        nuztracker: ['react', 'vite', 'laravel', 'php', 'sanctum', 'api', 'rest', 'backend', 'docker', 'capacitor',
            'android', 'apk', 'excel', 'xlsx', 'full stack', 'fullstack', 'autenticacion', 'login', 'migraciones',
            'javascript', 'pokemon', 'nuzlocke'],
        nutriplan: ['javascript', 'vanilla', 'sin framework', 'python', 'sqlite', 'sql', 'servidor', 'backend', 'api',
            'sincronizacion', 'tiempo real', 'concurrencia', 'base de datos', ...SW, 'comidas', 'recetas', 'compra',
            'dieta', 'familia'],
        arbitrajes: ['react', 'vite', 'tailwind', 'pdf', 'pdfjs', 'pdf js', 'vitest', 'tests', 'test', 'testing',
            'firebase', 'csv', 'json', 'excel', 'javascript', ...SW, 'arbitro', 'arbitros', 'futbol'],
        remindly: ['react', 'vite', 'notificaciones', 'notificacion', 'notifications', 'push', 'lenguaje natural',
            'javascript', ...SW, 'recordatorios', 'calendario', 'agenda', 'oklch', 'diseño editorial', 'tema oscuro'],
        dnd: ['react', 'vite', 'tailwind', 'supabase', 'postgresql', 'postgres', 'sql', 'base de datos', 'backend',
            'autenticacion', 'login', 'javascript', 'rol', 'dnd', 'dragones'],
        furgolero: ['react', 'vite', 'tailwind', 'capacitor', 'android', 'apk', 'vercel', 'serverless', 'functions',
            'api', 'javascript', 'futbol', 'juego', 'juegos'],
        torino: ['javascript', 'vanilla', 'sin framework', 'webassembly', 'wasm', 'ffmpeg', 'pdf', 'word', 'imagenes',
            'audio', 'video', 'archivos'],
        tetoca: ['javascript', 'vanilla', 'sin framework', 'html', 'css', 'cifrado', 'crypto', 'criptografia', 'qr',
            'sorteos'],
        arte: ['node', 'nodejs', 'express', 'vercel', 'blob', 'vercel blob', 'sharp', 'multer', 'backend', 'api',
            'panel', 'admin', 'javascript', 'pixel', 'pixel art', 'arte', 'sprites', 'dibujo', 'videojuegos'],
    };

    const CAPTIONS = {
        viceplan: 'VicePlan, el tablero de ejemplo de su página de acceso.',
        tizamister: 'TizaMister, una alineación 4-2-3-1 de su portada.',
        monet: 'Monet, resumen del mes con datos de ejemplo.',
        nuztracker: 'NuzTracker, portada con las reglas básicas.',
        nutriplan: 'NutriPlan, el plan de comidas de la familia.',
        arbitrajes: 'Mis Arbitrajes, el resumen de la temporada 2026/27.',
        remindly: 'Remindly, la agenda de hoy con una tarea atrasada.',
        dnd: 'D&D Manager, tus personajes en modo local.',
        furgolero: 'Furgolero, elección de competición.',
        torino: 'Torino Tools, conversor de Word a PDF.',
        tetoca: 'TeToca, inicio con sus herramientas.',
    };

    const text = (node) => (node ? node.textContent.replace(/\s+/g, ' ').trim() : '');

    const apps = $$('.app').map((el) => ({
        id: el.id,
        el,
        name: el.dataset.name,
        web: el.dataset.web,
        apk: el.dataset.apk || '',
        repo: el.dataset.repo || '',
        meta: text($('.app-meta', el)),
        desc: text($('.app-desc', el)),
        stack: text($('.app-stack', el)),
        shot: `assets/images/apps/${el.dataset.app}.jpg`,
    }));
    const byId = Object.fromEntries(apps.map((a) => [a.id, a]));

    // Snoker Art no es una de las once apps, pero el buscador también lleva a su sección.
    const artSection = $('#arte');
    const searchable = artSection ? [...apps, {
        id: 'arte',
        el: artSection,
        name: 'Snoker Art',
        web: 'https://snokerart.vercel.app/',
        apk: '',
        repo: 'https://github.com/apalsae953/SnokerArt',
        meta: 'Galería de pixel art · Web · noviembre de 2026',
        desc: text($('.art-text p', artSection)),
        stack: 'Node · Express · Vercel Blob · sharp',
        shot: 'assets/images/art/nivel-de-los-espectros.png',
        art: true,
    }] : apps;

    /* ---------- Barra: toma el color del capítulo que tiene debajo ---------- */
    const bar = $('#bar');
    const chapters = $$('[data-chapter]');
    let barQueued = false;

    function paintBar() {
        barQueued = false;
        const y = bar.offsetHeight / 2;
        let mode = 'light';
        for (const c of chapters) {
            const r = c.getBoundingClientRect();
            if (r.top <= y && r.bottom > y) mode = c.dataset.chapter;
        }
        bar.classList.toggle('is-dark', mode === 'dark');
    }

    window.addEventListener('scroll', () => {
        if (!barQueued) {
            barQueued = true;
            requestAnimationFrame(paintBar);
        }
    }, { passive: true });
    window.addEventListener('resize', paintBar, { passive: true });
    paintBar();

    /* ---------- Menú del móvil ---------- */
    const menuBtn = $('.bar-menu');

    function setMenu(open) {
        bar.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.textContent = open ? 'Cerrar' : 'Menú';
    }

    menuBtn.addEventListener('click', () => setMenu(!bar.classList.contains('is-open')));
    $$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && bar.classList.contains('is-open')) {
            setMenu(false);
            menuBtn.focus();
        }
    });
    document.addEventListener('click', (e) => {
        if (bar.classList.contains('is-open') && !bar.contains(e.target)) setMenu(false);
    });

    /* ---------- Una ventana que va pasando imágenes mientras está a la vista ---------- */
    function rotate(watch, lists, every) {
        let index = 0;
        let timer = null;
        const show = (i) => lists.forEach((list) => list.forEach((img, k) => img.classList.toggle('is-on', k === i)));
        show(0);
        if (reduce.matches || !lists[0] || lists[0].length < 2) return;
        const start = () => {
            if (timer) return;
            timer = setInterval(() => {
                index = (index + 1) % lists[0].length;
                show(index);
            }, every);
        };
        const stop = () => { clearInterval(timer); timer = null; };
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(watch);
        } else {
            start();
        }
    }

    // Portada: las once apps dentro del titular
    const heroTitle = $('#hero-title');
    const heroLists = $$('.slot', heroTitle).map((s) => $$('img', s));
    heroLists.flat().forEach((img) => { img.style.objectPosition = img.dataset.pos || '50% 20%'; });
    rotate(heroTitle, heroLists, 1700);

    // Arte: los sprites del titular se turnan
    const artSlot = $('.art-slot');
    if (artSlot) rotate(artSlot, [$$('img', artSlot)], 1300);

    /* ---------- Proyectos: el del centro de la pantalla manda ---------- */
    const frameImgs = $$('.frame-pics img');
    const frameCap = $('#frame-cap');
    let activeId = apps[0] && apps[0].id;

    function activate(id) {
        if (!byId[id] || id === activeId) return;
        activeId = id;
        apps.forEach((a) => a.el.classList.toggle('is-active', a.id === id));
        frameImgs.forEach((img) => img.classList.toggle('is-on', img.dataset.for === id));
        if (frameCap) frameCap.textContent = CAPTIONS[id] || '';
    }

    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) activate(e.target.id); });
        }, { rootMargin: '-42% 0px -52% 0px' });
        apps.forEach((a) => spy.observe(a.el));
    }

    apps.forEach((a) => {
        a.el.addEventListener('focusin', () => activate(a.id));
        if (!touch) a.el.addEventListener('pointerenter', () => activate(a.id));
    });

    function goToApp(id) {
        const app = byId[id];
        if (!app) return;
        activate(id);
        app.el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
        history.replaceState(null, '', `#${id}`);
    }

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute('href').slice(1);
        if (byId[id]) {
            e.preventDefault();
            goToApp(id);
            const name = $('.app-name a', byId[id].el);
            if (name) setTimeout(() => name.focus({ preventScroll: true }), reduce.matches ? 0 : 500);
        }
    });

    if (byId[location.hash.slice(1)]) activate(location.hash.slice(1));

    /* ---------- Buscador «Experiencia con ___» ---------- */
    const STOP = new Set(['para', 'con', 'las', 'los', 'del', 'una', 'uno', 'unos', 'unas', 'que', 'por', 'mis', 'tus',
        'como', 'mas', 'algo', 'este', 'esta', 'app', 'apps', 'experiencia', 'usar', 'uso', 'sabe', 'sabes', 'hecho']);
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9& ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const NKEYS = Object.fromEntries(Object.entries(KEYS).map(([id, list]) => [id, list.map(norm)]));

    // Ordena por cuántas palabras de la búsqueda cumple cada proyecto; si alguno las cumple
    // todas o varias, se quedan solo esos (buscar «react y capacitor» no devuelve todo React).
    function search(q) {
        const nq = norm(q);
        if (!nq) return [];
        const tokens = [...new Set(nq.split(' ').filter((t) => t.length >= 2 && !STOP.has(t) && t !== 'y'))];
        if (!tokens.length) return [];
        const ranked = searchable.map((a) => {
            const hit = new Set();
            let score = 0;
            for (const k of NKEYS[a.id] || []) {
                if (k.includes(' ')) {
                    if (` ${nq} `.includes(` ${k} `)) { score += 3; k.split(' ').forEach((w) => hit.add(w)); }
                    continue;
                }
                for (const t of tokens) {
                    if (t === k) { score += 2; hit.add(t); } else if (t.length >= 4 && k.length >= 4 && (k.startsWith(t) || t.startsWith(k))) { score += 1; hit.add(t); }
                }
            }
            for (const w of norm(a.name).split(' ')) if (tokens.includes(w)) { score += 4; hit.add(w); }
            const matched = tokens.filter((t) => hit.has(t)).length;
            return { a, score, matched };
        }).filter((r) => r.score > 0);
        const best = Math.max(0, ...ranked.map((r) => r.matched));
        return ranked.filter((r) => best < 2 || r.matched === best)
            .sort((x, y) => y.matched - x.matched || y.score - x.score)
            .map((r) => r.a);
    }

    const input = $('#finder-input');
    const answer = $('#finder-answer');
    const el = (tag, cls, txt) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (txt) n.textContent = txt;
        return n;
    };
    const link = (cls, txt, href, external) => {
        const a = el('a', cls, txt);
        a.href = href;
        if (external) { a.target = '_blank'; a.rel = 'noopener'; }
        return a;
    };

    // La primera coincidencia sale como una ficha pequeña, con sus enlaces.
    function pickCard(a) {
        const card = el('div', 'pick');
        const img = el('img', a.art ? 'pick-shot is-art' : 'pick-shot');
        img.src = a.shot;
        img.alt = '';
        const body = el('div', 'pick-body');
        body.append(el('p', 'pick-name', a.name), el('p', 'pick-meta', a.stack));
        if (a.desc) body.append(el('p', 'pick-desc', a.desc));
        const actions = el('div', 'pick-actions');
        actions.append(link('btn btn-solid', a.art ? 'Ver la galería' : 'Abrir la app', a.web, true));
        if (a.repo) actions.append(link('btn btn-tone', 'Código', a.repo, true));
        actions.append(link('btn btn-tone', a.art ? 'Ver el arte' : 'Ver ficha', `#${a.id}`));
        body.append(actions);
        card.append(img, body);
        return card;
    }

    function hitRow(a) {
        const row = link('hit', '', `#${a.id}`);
        const img = el('img', a.art ? 'is-art' : '');
        img.src = a.shot;
        img.alt = '';
        img.width = 64;
        img.height = 64;
        const info = el('div');
        info.append(el('p', 'hit-name', a.name), el('p', 'hit-why', a.stack));
        row.append(img, info, el('span', 'hit-go', a.art ? 'Ver el arte' : 'Ver ficha'));
        return row;
    }

    function render(list) {
        answer.textContent = '';
        if (!list.length) {
            answer.append(el('p', 'finder-empty', norm(input.value)
                ? 'Ninguno de los once lo usa todavía. Prueba con otra tecnología o mira la tabla de stack.'
                : 'Escribe una tecnología: React, Laravel, Supabase, Python…'));
            return;
        }
        const n = list.length;
        answer.append(el('p', 'finder-count', n === 1 ? '1 proyecto' : `${n} proyectos`));
        answer.append(pickCard(list[0]));
        if (n > 1) {
            const wrap = el('div', 'hits also');
            list.slice(1, 6).forEach((a) => wrap.append(hitRow(a)));
            answer.append(wrap);
        }
        if (n > 6) {
            const more = el('p', 'finder-more', `Y ${n - 6} más en la `);
            more.append(link('', 'tabla de stack', '#stack'), '.');
            answer.append(more);
        }
    }

    let typing;
    input.addEventListener('input', () => {
        clearTimeout(typing);
        typing = setTimeout(() => render(search(input.value)), 120);
    });
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const first = $('.pick-actions a[href^="#"]', answer);
            if (first) first.click();
        }
    });
    $$('.example[data-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
            input.value = btn.dataset.q;
            render(search(input.value));
        });
    });
    render(search(input.value));

    /* ---------- En el móvil: QR en el ordenador, compartir en el móvil ---------- */
    const dialog = $('#pass-dialog');
    const qrBox = $('#pass-qr');
    const passUrl = $('#pass-url');
    const passCopy = $('#pass-copy');
    let qrLoad = null;

    function loadQR() {
        if (window.qrcode) return Promise.resolve();
        if (!qrLoad) {
            qrLoad = new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
                s.integrity = 'sha384-mZT2gIty7ZDdOGkxfP6joZcYdMW1Jvj9dRlfpTmaJAKKXTqzygtB22k7FLe+KZC1';
                s.crossOrigin = 'anonymous';
                s.onload = resolve;
                s.onerror = () => { qrLoad = null; reject(new Error('qr')); };
                document.head.append(s);
            });
        }
        return qrLoad;
    }

    const linkFor = (a) => {
        if (!a.apk || !/^https?:/.test(location.protocol)) return a.web;
        const u = new URL(location.href);
        u.hash = a.id;
        return u.href;
    };

    async function openPass(a) {
        const url = linkFor(a);
        $('#pass-title').textContent = `Abre ${a.name} en el móvil`;
        passUrl.textContent = url;
        passCopy.textContent = 'Copiar enlace';
        passCopy.dataset.url = url;
        qrBox.textContent = 'Preparando el código…';
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else { window.open(url, '_blank', 'noopener'); return; }
        try {
            await loadQR();
            const qr = window.qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            qrBox.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
            const svg = $('svg', qrBox);
            if (svg) {
                svg.setAttribute('role', 'img');
                svg.setAttribute('aria-label', `Código QR para abrir ${a.name}`);
            }
        } catch {
            qrBox.textContent = 'No se ha podido crear el código. Copia el enlace.';
        }
    }

    passCopy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(passCopy.dataset.url || '');
            passCopy.textContent = 'Copiado';
        } catch {
            passCopy.textContent = 'No se pudo copiar';
        }
    });

    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

    $$('[data-pass]').forEach((btn) => {
        const a = byId[btn.closest('.app').id];
        if (touch) btn.textContent = 'Compartir';
        btn.addEventListener('click', async () => {
            if (touch && navigator.share) {
                try {
                    await navigator.share({ title: a.name, text: `${a.name}, un proyecto de Snoker Studios`, url: linkFor(a) });
                } catch { /* cancelado */ }
                return;
            }
            openPass(a);
        });
    });

    /* ---------- Copiar el email del cierre ---------- */
    const copyMail = $('#copy-mail');
    if (copyMail) {
        let resetLabel;
        copyMail.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(copyMail.dataset.mail);
                copyMail.textContent = 'Email copiado';
            } catch {
                copyMail.textContent = 'No se pudo copiar';
            }
            clearTimeout(resetLabel);
            resetLabel = setTimeout(() => { copyMail.textContent = 'Copiar email'; }, 2200);
        });
    }

    /* ---------- Entradas al hacer scroll (en tableta y escritorio; en el móvil todo está a la vista) ---------- */
    if (!reduce.matches && window.matchMedia('(min-width: 761px)').matches) {
        const groups = [
            '.finder-line', '.finder-answer', '.finder-examples',
            '.catalogue-title', '.app-head', '.app-desc', '.app-how', '.app-stack', '.app-actions', '.frame',
            '.stack-head', '.stack-table tr',
            '.art-title', '.art-text', '.art-scene',
        ];
        // Todo lo que ya ha entrado (o que se ha saltado con un enlace) aparece:
        // nada se queda escondido aunque el scroll vaya a saltos.
        let pending = $$(groups.join(',')).filter((node) => {
            const r = node.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) return false;
            node.classList.add('rise');
            return true;
        });
        let riseQueued = false;
        const reveal = () => {
            riseQueued = false;
            const line = window.innerHeight * 0.94;
            let i = 0;
            pending = pending.filter((node) => {
                if (node.getBoundingClientRect().top > line) return true;
                node.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
                node.classList.add('in');
                node.addEventListener('transitionend', () => { node.style.transitionDelay = ''; }, { once: true });
                i += 1;
                return false;
            });
        };
        const queueReveal = () => {
            if (!riseQueued && pending.length) { riseQueued = true; requestAnimationFrame(reveal); }
        };
        window.addEventListener('scroll', queueReveal, { passive: true });
        window.addEventListener('resize', queueReveal, { passive: true });
        window.addEventListener('load', queueReveal);
    }

    /* ---------- El nombre del cierre se desliza con el scroll ---------- */
    const footName = $('.foot-name');
    const foot = $('.foot');
    if (footName && !reduce.matches) {
        let queued = false;
        const move = () => {
            queued = false;
            const r = foot.getBoundingClientRect();
            const p = Math.min(1, Math.max(0, 1 - r.top / window.innerHeight));
            footName.style.transform = `translate(${(1 - p) * 10}%, 30%)`;
        };
        window.addEventListener('scroll', () => {
            if (!queued) { queued = true; requestAnimationFrame(move); }
        }, { passive: true });
        move();
    }
})();
