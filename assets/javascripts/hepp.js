import accessibleFootnotes from "./accessibleFootnotes.js";
import enableFloatingFootnotes from "./marginalia.js";

accessibleFootnotes();
enableFloatingFootnotes();

// ─── Keyboard shortcuts ───────────────────────────────────────────────────────

function initKeyboardShortcuts() {
    const navShortcuts = {
        e: '/blog/',
        j: '/archive/',
        i: '/publications/',
        y: '/research/',
        b: '/books/',
        '/': '/about/',
    };

    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable) return;

        if (e.metaKey || e.ctrlKey) {
            const path = navShortcuts[e.key.toLowerCase()];
            if (path) {
                e.preventDefault();
                window.location.href = path;
            }
            return;
        }
    });
}

initKeyboardShortcuts();

// ─── Vim keys (easter egg) ────────────────────────────────────────────────────

function initVimKeys() {
    const HELP = [
        '-- NORMAL --',
        'j / k    scroll down / up',
        'gg / G   top / bottom',
        'h / l    previous / next',
        'yy       yank permalink',
        '/        search',
        ':q       quit',
        '?        this help',
        '',
        'Press ENTER or type command to continue',
    ].join('\n');

    let box, hideTimer, seq = '', seqTimer, cmd = null;

    const say = (text, ms = 2500) => {
        if (!box) {
            box = document.body.appendChild(document.createElement('pre'));
            box.className = 'vim-msg';
            box.style.cssText = 'position:fixed;left:1rem;bottom:1rem;z-index:1000;margin:0;padding:.5rem .75rem;' +
                'font:14px/1.5 var(--tt-mono, ui-monospace, monospace);background:var(--tt-bg, Canvas);' +
                'color:var(--tt-fg, CanvasText);border:1px solid currentColor;';
        }
        box.textContent = text;
        box.hidden = false;
        clearTimeout(hideTimer);
        if (ms) hideTimer = setTimeout(() => { box.hidden = true; }, ms);
    };
    const hide = () => { if (box) box.hidden = true; };

    const go = (rel) => {
        const a = document.querySelector(`a[rel~="${rel}"]`);
        if (a) location.href = a.href;
    };

    const yank = () => navigator.clipboard?.writeText(location.href)
        .then(() => say('1 line yanked'), () => say('E353: Nothing in register "'));

    const run = (c) => {
        if (c === 'q') say('E37: No write since last change (add ! to override)');
        else if (c === 'q!') location.href = '/';
        else if (c === 'help' || c === 'h') say(HELP, 0);
        else if (c) say(`E492: Not an editor command: ${c}`);
        else hide();
    };

    const actions = {
        j: () => scrollBy(0, 80),
        k: () => scrollBy(0, -80),
        gg: () => scrollTo(0, 0),
        G: () => scrollTo(0, document.documentElement.scrollHeight),
        h: () => go('prev'),
        l: () => go('next'),
        yy: yank,
        '?': () => say(HELP, 0),
        ':': () => { cmd = ''; say(':', 0); },
    };

    document.addEventListener('keydown', (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
        const el = document.activeElement;
        if (/^(input|textarea|select)$/i.test(el?.tagName) || el?.isContentEditable) return;

        // Command-line mode: collect keys after ':' until Enter/Escape.
        if (cmd !== null) {
            e.preventDefault();
            if (e.key === 'Enter') { const c = cmd.trim(); cmd = null; run(c); return; }
            if (e.key === 'Escape' || (e.key === 'Backspace' && !cmd)) { cmd = null; hide(); return; }
            if (e.key === 'Backspace') cmd = cmd.slice(0, -1);
            else if (e.key.length === 1) cmd += e.key;
            say(':' + cmd, 0);
            return;
        }

        if (e.key === 'Escape' || (e.key === 'Enter' && box && !box.hidden)) { hide(); return; }

        // Two-key sequences (gg, yy) must land within 500ms.
        seq = (seq + e.key).slice(-2);
        clearTimeout(seqTimer);
        seqTimer = setTimeout(() => { seq = ''; }, 500);

        const action = actions[seq] || actions[e.key];
        if (!action) return;
        e.preventDefault();
        seq = '';
        action();
    });
}

initVimKeys();

// ─── Photo gallery lightbox ────────────────────────────────────────────────────

// Layout is set inline so every theme's .photo-lightbox styles work on a <dialog>.
function openLightbox(img) {
    const box = document.createElement('dialog');
    box.className = 'photo-lightbox';
    box.setAttribute('aria-label', 'Enlarged image');
    box.style.cssText = 'width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;outline:0;';
    box.tabIndex = -1;

    const full = document.createElement('img');
    full.src = img.dataset.microblogLightbox || img.src;
    full.alt = img.alt;
    full.style.maxHeight = 'calc(100% - 88px)'; // leaves a strip for Close

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'photo-lightbox-close';
    close.textContent = 'Close';
    close.style.cssText = 'position:absolute;top:0;right:calc(4vw - 12px);height:44px;padding:0 12px;' +
        'font:14px system-ui,sans-serif;color:#ebe7de;background:none;border:0;' +
        'text-decoration:underline;text-underline-offset:2px;cursor:pointer;';

    box.append(full, close);
    box.addEventListener('click', () => box.close());
    box.addEventListener('close', () => box.remove());
    document.body.appendChild(box);
    box.showModal();
    box.focus(); // not Close, which would look highlighted as soon as it opens
}

function initLightbox() {
    document.querySelectorAll('.post-body img, .prose img, .lm-prose img, .sg-prose img').forEach(img => {
        if (img.closest('a, button')) return; // already does something when activated
        img.style.cursor = 'zoom-in';
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-haspopup', 'dialog');
        img.setAttribute('aria-label', img.alt ? `Enlarge image: ${img.alt}` : 'Enlarge image');
        img.addEventListener('click', () => openLightbox(img));
        img.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            openLightbox(img);
        });
    });
}

initLightbox();

// ─── Email obfuscation ────────────────────────────────────────────────────────

document.querySelectorAll('.bs-email-link').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
        window.location.href = 'mailto:' + el.dataset.name + '@' + el.dataset.domain;
    });
});
