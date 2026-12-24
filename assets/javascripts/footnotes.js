// Footnotes open in a popover next to their number. The links and the list at
// the end of the post are Hugo's own, and keep working without this script.

const GAP = 8;     // between the number and the note
const MARGIN = 16; // between the note and the edge of the window

let open = null; // { ref, note } while a footnote is showing

function buildNote(ref, source) {
    const note = document.createElement('div');
    note.className = 'footnote-popover';
    note.popover = 'auto'; // closes on Escape, an outside click, or another note
    note.tabIndex = -1;
    note.setAttribute('role', 'dialog');
    note.setAttribute('aria-label', `Footnote ${ref.textContent}`);

    const body = document.createElement('div');
    body.className = 'footnote-popover-body';
    body.append(...source.cloneNode(true).childNodes);
    body.querySelectorAll('.footnote-backref').forEach(a => a.remove());
    body.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'footnote-popover-close';
    close.setAttribute('aria-label', 'Close footnote');
    close.textContent = '×';
    close.addEventListener('click', () => note.hidePopover());

    note.append(body, close);
    return note;
}

// Below the number, or above it when there isn't room. Measured from the top of
// the document so the note scrolls with the text. CSS decides whether to use it.
function place() {
    if (!open) return;
    const { ref, note } = open;
    const at = ref.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = note;
    const viewWidth = document.documentElement.clientWidth;

    const x = Math.max(MARGIN, Math.min(at.left + at.width / 2 - width / 2, viewWidth - width - MARGIN));
    const below = at.bottom + GAP;
    const above = at.top - GAP - height;
    const y = below + height > window.innerHeight && above >= 0 ? above : below;

    note.style.setProperty('--x', `${x + window.scrollX}px`);
    note.style.setProperty('--y', `${y + window.scrollY}px`);
}

function show(ref, source) {
    const note = buildNote(ref, source);
    (ref.closest('sup') || ref).after(note); // so Tab carries on from the number
    note.addEventListener('toggle', (e) => {
        if (e.newState !== 'closed') return;
        note.remove();
        if (open?.note === note) open = null;
    });

    ref.focus({ preventScroll: true }); // Safari doesn't focus a clicked link; closing returns here
    note.showPopover();
    open = { ref, note };
    place();
    note.focus({ preventScroll: true });
}

export default function initFootnotes() {
    const list = document.querySelector('.footnotes');
    if (!list) return;

    const heading = document.createElement('h2');
    heading.className = 'sr';
    heading.textContent = 'Footnotes';
    list.prepend(heading);
    list.querySelectorAll('.footnote-backref').forEach(a => a.setAttribute('aria-label', 'Back to content'));

    if (!('popover' in HTMLElement.prototype)) return;

    // Pressing an open note's number closes the note before the click arrives,
    // so remember it here or the click would open it again.
    let pressed = null;
    document.addEventListener('pointerdown', () => { pressed = open?.ref; }, true);

    document.addEventListener('click', (e) => {
        const wasOpen = pressed || open?.ref;
        pressed = null;
        const ref = e.target.closest('a.footnote-ref');
        if (!ref || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const source = document.getElementById(decodeURIComponent(ref.hash.slice(1)));
        if (!source) return;

        e.preventDefault();
        if (ref === wasOpen) open?.note.hidePopover();
        else show(ref, source);
    });

    window.addEventListener('resize', place);
}
