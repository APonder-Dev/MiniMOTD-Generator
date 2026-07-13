// --- Constants ---

const minecraftColorMap = {
    'black':        '#000000',
    'dark_blue':    '#0000AA',
    'dark_green':   '#00AA00',
    'dark_aqua':    '#00AAAA',
    'dark_red':     '#AA0000',
    'dark_purple':  '#AA00AA',
    'gold':         '#FFAA00',
    'gray':         '#AAAAAA',
    'dark_gray':    '#555555',
    'blue':         '#5555FF',
    'green':        '#55FF55',
    'aqua':         '#55FFFF',
    'red':          '#FF5555',
    'light_purple': '#FF55FF',
    'yellow':       '#FFFF55',
    'white':        '#FFFFFF'
};

const templates = [
    {
        name: 'Rainbow',
        emoji: '🌈',
        line1: '<rainbow><bold>✦ Welcome to the Server! ✦</bold></rainbow>',
        line2: '<gray>Join us for epic adventures'
    },
    {
        name: 'Gold Gradient',
        emoji: '💎',
        line1: '<gradient:gold:yellow><bold>★ EPIC SERVER ★</bold></gradient>',
        line2: '<aqua>Play  •  Build  •  Explore'
    },
    {
        name: 'PvP Arena',
        emoji: '⚔️',
        line1: '<red><bold>⚔ PvP Arena ⚔</bold></red>',
        line2: '<gradient:red:dark_red>Fight your way to the top'
    },
    {
        name: 'Creative',
        emoji: '🏗️',
        line1: '<gradient:aqua:blue><bold>✦ Creative World ✦</bold></gradient>',
        line2: '<green>Build anything you imagine'
    },
    {
        name: 'Survival',
        emoji: '🌲',
        line1: '<gradient:green:dark_green><bold>🌲 Survival SMP 🌲</bold></gradient>',
        line2: '<gold>Season 4 — Now Open!'
    },
    {
        name: 'SkyBlock',
        emoji: '☁️',
        line1: '<gradient:aqua:white><bold>☁ SkyBlock Island ☁</bold></gradient>',
        line2: '<yellow>Start from nothing. Build everything.'
    },
    {
        name: 'Minigames',
        emoji: '🎮',
        line1: '<gradient:light_purple:blue><bold>🎮 Minigames Hub</bold></gradient>',
        line2: '<gray>BedWars  •  SkyWars  •  UHC'
    },
    {
        name: 'Live Count',
        emoji: '👥',
        line1: '<yellow><bold>⚡ High Performance Server</bold></yellow>',
        line2: '<green><online_players></green><gray>/<dark_gray><max_players></dark_gray> <white>Players Online'
    }
];

const emojiList = [
    '👦','👧','🔥','💎','🍏','🐄','🦊','🐟','🍉','🏹','🍰','🐝','🧱','🍄','🐑','🐖',
    '🎣','🐲','🌼','🥧','🐔','🌻','⛏','🍞','⚔️','🌷','🌺','🌳','🥔','🌹','🐺','🐆',
    '🐉','⚒️','🐡','🌊','🥕','🐈','🍪','🏠','🐠','🥛','🪜'
];

const symbolList = [
    '☹','☻','☺','ツ','☚','☛','☜','☝','☞','☟','✍','✎','✌','❤','❥','♥','♡','❣','♨','☠',
    '☮','☯','☪','☀','☣','☢','☭','♏','♒','♈','☂','☃','☁','♔','♕','♚','۩','♛','✿','❀',
    '۞','❦','❧','❃','❂','❁','♠','♤','♣','♧','⚜','™','®','©','₪','★','☆','✮','✯','✪',
    '✣','✤','✥','✲','❈','☄','✦','❉','✧','♱','♰','๑','♂','♀','☿','⋄','⋅','⋆','⋇','☼',
    '✖','✗','✘','✕','✓','✔','ღ','✄','✂','☎','☏','✆','✉','♪','♩','♫','♬','♭','❝','❞',
    '▪','▫','□','▬','▂','▃','▄','■','▀','▢','▅','▆','▇','▌','▐','█','▓','▒','░','✚',
    '▲','△','▼','♢','♦','▽','Δ','►','◄','⇨','◈','◆','◇','◊','↔','↕','↑','↓','→','←',
    '↘','↙','╭','╮','╰','╯','┌','┐','└','┘','╔','╗','╚','╝','╬','═','●','◕','◐','◑',
    '○','◔','⊙','◎','∞','☾','☽','∃','∧','∠','∨','∩','⊂','⊃','∪','∀','Σ','Π','½','⅓','⅔'
];

const emoticonList = [
    '^_^','^︵^','^*^','^-^','~.~','-‿-','｡◕‿ ◕｡','*^_^*','^◕‿◕^','(◕^^◕)',
    '( ͡° ͜ʖ ͡°)','¯\\_(ツ)_/¯','(╯°□°）╯','(ﾉ◕ヮ◕)ﾉ','(づ｡◕‿‿◕｡)づ',
    'ᕙ(⇀‸↼‶)ᕗ','(ง\'̀-\'́)ง','٩(◕‿◕｡)۶'
];

// Characters used for obfuscated text scramble
const OBF_CHARS = '!"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~░▒▓█▀▄■□▪▫';

// --- Globals ---
let onlinePlayersInput, maxPlayersInput, randomBtn;
let previewContainer, previewEmpty, symbolContainer, emojiContainer, emoticonContainer, toastElement;
let lastFocusedInput = null;
let autoUpdateTimer;
let slotCount = 0;

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    onlinePlayersInput = document.getElementById('online-players');
    maxPlayersInput    = document.getElementById('max-players');
    randomBtn          = document.getElementById('random-btn');
    previewContainer   = document.getElementById('preview-container');
    previewEmpty       = document.getElementById('preview-empty');
    symbolContainer    = document.getElementById('symbols-content');
    emojiContainer     = document.getElementById('emojis-content');
    emoticonContainer  = document.getElementById('emoticons-content');
    toastElement       = document.getElementById('toast-notification');

    initTagBuilder();
    initMOTDEditor();
    initTabs();
    populateSymbolLibrary(symbolContainer,   symbolList);
    populateSymbolLibrary(emojiContainer,    emojiList);
    populateSymbolLibrary(emoticonContainer, emoticonList, 'emoticon');

    randomBtn.addEventListener('click', handleRandom);

    onlinePlayersInput.addEventListener('input', scheduleAutoUpdate);
    maxPlayersInput.addEventListener('input', scheduleAutoUpdate);

    // Event delegation for copy buttons in preview
    previewContainer.addEventListener('click', e => {
        const btn = e.target.closest('.mc-copy-btn');
        if (!btn) return;
        copyToClipboard(btn.dataset.copytext);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 1500);
    });

    // Obfuscated text scramble interval
    setInterval(scrambleObfuscated, 80);

    // Load first default slot
    addMOTDSlot(
        '<rainbow>MiniMOTD Default</rainbow>',
        '<gradient:blue:red>MiniMessage Gradients</gradient>'
    );

    handleGeneratePreview();
});

function scheduleAutoUpdate() {
    clearTimeout(autoUpdateTimer);
    autoUpdateTimer = setTimeout(handleGeneratePreview, 400);
}

// --- Obfuscated Scramble ---
function scrambleObfuscated() {
    document.querySelectorAll('.mc-obfuscated').forEach(el => {
        const len = parseInt(el.dataset.len, 10) || el.textContent.length;
        let s = '';
        for (let i = 0; i < len; i++) {
            s += OBF_CHARS[Math.floor(Math.random() * OBF_CHARS.length)];
        }
        el.textContent = s;
    });
}

// --- MOTD Editor ---

function initMOTDEditor() {
    // Templates
    const grid = document.getElementById('templates-grid');
    templates.forEach(t => {
        const card = document.createElement('button');
        card.className = 'template-card';
        card.innerHTML = `<span class="template-emoji">${t.emoji}</span><span class="template-name">${t.name}</span>`;
        card.title = `Load: ${t.name}`;
        card.addEventListener('click', () => loadTemplate(t));
        grid.appendChild(card);
    });

    // Add Slot button
    document.getElementById('add-slot-btn').addEventListener('click', () => addMOTDSlot('', ''));

    // Import toggle
    const importToggle  = document.getElementById('import-toggle-btn');
    const importSection = document.getElementById('import-section');
    importToggle.addEventListener('click', () => {
        const open = importSection.classList.toggle('open');
        importToggle.textContent = open ? '↑ Import' : '↓ Import';
    });

    // Parse & Load
    document.getElementById('import-parse-btn').addEventListener('click', () => {
        const raw = document.getElementById('import-config-textarea').value.trim();
        if (!raw) { showToast('Paste a config first', true); return; }
        const parsed = parseConfig(raw);
        if (!parsed.motds.length) { showToast('No valid MOTDs found in config', true); return; }
        // Clear slots and load parsed ones
        document.getElementById('motd-slots-container').innerHTML = '';
        slotCount = 0;
        parsed.motds.forEach(m => addMOTDSlot(m.line1 || '', m.line2 || ''));
        importSection.classList.remove('open');
        importToggle.textContent = '↓ Import';
        document.getElementById('import-config-textarea').value = '';
        showToast('Config loaded into editor!');
        handleGeneratePreview();
    });

    // Show/Hide raw config
    const configToggle  = document.getElementById('config-toggle-btn');
    const rawSection    = document.getElementById('raw-config-section');
    configToggle.addEventListener('click', () => {
        const open = rawSection.classList.toggle('open');
        configToggle.textContent = open ? '</> Hide Raw Config' : '</> Show Raw Config';
        if (open) updateRawConfig();
    });

    // Copy config
    document.getElementById('copy-config-btn').addEventListener('click', () => {
        const display = document.getElementById('raw-config-display');
        copyToClipboard(display.value);
    });
}

function addMOTDSlot(line1 = '', line2 = '') {
    slotCount++;
    const n = slotCount;
    const container = document.getElementById('motd-slots-container');

    const slot = document.createElement('div');
    slot.className = 'motd-slot';
    slot.dataset.slot = n;
    slot.innerHTML = `
        <div class="slot-header">
            <span class="mc-section-label" style="margin:0">MOTD Slot ${n}</span>
            <button class="mc-btn mc-btn-sm remove-slot-btn">✕ Remove</button>
        </div>
        <div class="slot-line-group">
            <label class="mc-field-label">Line 1</label>
            <input type="text" class="mc-line-input line-1-input"
                   placeholder="<rainbow>Welcome!</rainbow>"
                   autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
                   value="${escapeAttrValue(line1)}">
        </div>
        <div class="slot-line-group">
            <label class="mc-field-label">Line 2</label>
            <input type="text" class="mc-line-input line-2-input"
                   placeholder="<gray>Your server description..."
                   autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
                   value="${escapeAttrValue(line2)}">
        </div>
    `;

    // Remove button
    slot.querySelector('.remove-slot-btn').addEventListener('click', () => {
        if (document.querySelectorAll('.motd-slot').length <= 1) {
            showToast('At least one MOTD slot is required', true);
            return;
        }
        slot.remove();
        renumberSlots();
        scheduleAutoUpdate();
    });

    // Wire up inputs: track focus + auto-update
    slot.querySelectorAll('.mc-line-input').forEach(input => {
        input.addEventListener('focus', () => { lastFocusedInput = input; });
        input.addEventListener('input', scheduleAutoUpdate);
        addKeyboardShortcuts(input);
    });

    container.appendChild(slot);

    // Default focus to line1 of the first slot
    if (slotCount === 1) {
        lastFocusedInput = slot.querySelector('.line-1-input');
    }

    scheduleAutoUpdate();
    return slot;
}

function renumberSlots() {
    document.querySelectorAll('.motd-slot').forEach((slot, i) => {
        slot.querySelector('.mc-section-label').textContent = `MOTD Slot ${i + 1}`;
    });
}

function loadTemplate(t) {
    const slots = document.querySelectorAll('.motd-slot');
    const target = slots[0]; // Always load into slot 1
    if (target) {
        target.querySelector('.line-1-input').value = t.line1;
        target.querySelector('.line-2-input').value = t.line2;
        lastFocusedInput = target.querySelector('.line-1-input');
    }
    showToast(`Loaded: ${t.name}`);
    handleGeneratePreview();
}

function buildConfigFromSlots() {
    const slots = document.querySelectorAll('.motd-slot');
    const blocks = Array.from(slots).map(slot => {
        const l1 = slot.querySelector('.line-1-input').value || '';
        const l2 = slot.querySelector('.line-2-input').value || '';
        return `    {\n        line1="${l1.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"\n        line2="${l2.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"\n        icon=random\n    }`;
    });
    return `motds=[\n${blocks.join(',\n')}\n]\nmotd-enabled=true`;
}

function updateRawConfig() {
    const display = document.getElementById('raw-config-display');
    if (display && document.getElementById('raw-config-section').classList.contains('open')) {
        display.value = buildConfigFromSlots();
    }
}

// --- Keyboard Shortcuts ---
function addKeyboardShortcuts(input) {
    input.addEventListener('keydown', e => {
        if (!(e.ctrlKey || e.metaKey)) return;
        switch (e.key.toLowerCase()) {
            case 'b': e.preventDefault(); insertTagAroundSelection('<bold>', '</bold>'); break;
            case 'i': e.preventDefault(); insertTagAroundSelection('<italic>', '</italic>'); break;
            case 'u': e.preventDefault(); insertTagAroundSelection('<underlined>', '</underlined>'); break;
        }
    });
}

// --- Tag Builder ---

function initTagBuilder() {
    // Color swatches
    const swatchGrid = document.getElementById('color-swatches');
    Object.entries(minecraftColorMap).forEach(([name, hex]) => {
        const btn = document.createElement('button');
        btn.className = 'mc-color-swatch';
        btn.style.backgroundColor = hex;
        btn.title = name.replace(/_/g, ' ');
        btn.addEventListener('click', () => insertTagAroundSelection(`<${name}>`, `</${name}>`));
        swatchGrid.appendChild(btn);
    });

    // Gradient selects
    const grad1 = document.getElementById('grad-color-1');
    const grad2 = document.getElementById('grad-color-2');
    Object.keys(minecraftColorMap).forEach(name => {
        grad1.add(new Option(name.replace(/_/g, ' '), name));
        grad2.add(new Option(name.replace(/_/g, ' '), name));
    });
    grad1.value = 'blue';
    grad2.value = 'green';
    updateGradientPreview();
    grad1.addEventListener('change', updateGradientPreview);
    grad2.addEventListener('change', updateGradientPreview);

    document.getElementById('grad-btn').addEventListener('click', () => {
        insertTagAroundSelection(`<gradient:${grad1.value}:${grad2.value}>`, '</gradient>');
    });

    // Center button
    document.getElementById('center-btn').addEventListener('click', centerCurrentLine);

    // Space insert buttons
    document.querySelectorAll('.space-btn[data-spaces]').forEach(btn => {
        btn.addEventListener('click', () => insertAtCursor(' '.repeat(parseInt(btn.dataset.spaces, 10))));
    });

    // Format / special buttons
    document.querySelectorAll('.mc-format-btn[data-tag]').forEach(btn => {
        btn.addEventListener('click', () => {
            const tag = btn.dataset.tag;
            if (tag === 'reset') {
                insertAtCursor('<reset>');
            } else {
                insertTagAroundSelection(`<${tag}>`, `</${tag}>`);
            }
        });
    });

    // Hex color
    const hexPicker = document.getElementById('hex-picker');
    const hexText   = document.getElementById('hex-text');

    hexPicker.addEventListener('input', () => { hexText.value = hexPicker.value.toUpperCase(); });
    hexText.addEventListener('input', () => {
        const v = hexText.value;
        if (/^#[0-9A-Fa-f]{6}$/.test(v)) hexPicker.value = v;
    });
    document.getElementById('hex-insert-btn').addEventListener('click', () => {
        let hex = hexText.value.trim();
        if (!hex.startsWith('#')) hex = '#' + hex;
        if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
            insertTagAroundSelection(`<${hex}>`, `</${hex}>`);
        } else {
            showToast('Enter a valid hex color (e.g. #FF5500)', true);
        }
    });
}

function updateGradientPreview() {
    const c1  = minecraftColorMap[document.getElementById('grad-color-1').value];
    const c2  = minecraftColorMap[document.getElementById('grad-color-2').value];
    const bar = document.getElementById('gradient-preview-bar');
    if (bar && c1 && c2) bar.style.background = `linear-gradient(to right, ${c1}, ${c2})`;
}

function getActiveInput() {
    // Return last focused line input, or the first available one
    if (lastFocusedInput && document.contains(lastFocusedInput)) return lastFocusedInput;
    const first = document.querySelector('.mc-line-input');
    return first || null;
}

function insertTagAroundSelection(openTag, closeTag) {
    const ta = getActiveInput();
    if (!ta) return;
    const start = ta.selectionStart;
    const end   = ta.selectionEnd;
    const sel   = ta.value.substring(start, end);
    ta.value    = ta.value.substring(0, start) + openTag + sel + closeTag + ta.value.substring(end);
    const pos   = sel.length === 0
        ? start + openTag.length
        : start + openTag.length + sel.length + closeTag.length;
    ta.setSelectionRange(pos, pos);
    ta.focus();
    lastFocusedInput = ta;
    handleGeneratePreview();
}

function getVisibleLength(text) {
    const expanded = text
        .replace(/<online_players>/g, onlinePlayersInput?.value || '0')
        .replace(/<max_players>/g, maxPlayersInput?.value || '0');
    return expanded.replace(/<[^>]+>/g, '').length;
}

function centerCurrentLine() {
    const ta = getActiveInput();
    if (!ta) return;
    const trimmed = ta.value.trim();
    if (!trimmed) { showToast('Line is empty', true); return; }
    const visLen = getVisibleLength(trimmed);
    const MAX = 59;
    if (visLen >= MAX) { showToast('Text is too long to center', true); return; }
    const padding = Math.floor((MAX - visLen) / 2);
    ta.value = ' '.repeat(padding) + trimmed;
    lastFocusedInput = ta;
    handleGeneratePreview();
    showToast('Text centered!');
}

function insertAtCursor(tag) {
    const ta  = getActiveInput();
    if (!ta) return;
    const pos = ta.selectionStart;
    ta.value  = ta.value.substring(0, pos) + tag + ta.value.substring(pos);
    ta.setSelectionRange(pos + tag.length, pos + tag.length);
    ta.focus();
    lastFocusedInput = ta;
    handleGeneratePreview();
}

// --- Tabs ---
function initTabs() {
    const tabs     = document.querySelectorAll('.mc-tab');
    const contents = document.querySelectorAll('.mc-tab-content');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + '-content').classList.add('active');
        });
    });
}

// --- Generate / Random ---

function handleGeneratePreview() {
    if (!previewContainer) return;
    previewContainer.innerHTML = '';

    const config = parseConfig(buildConfigFromSlots());

    if (!config.motds.length) {
        previewEmpty.style.display = '';
        return;
    }

    previewEmpty.style.display = 'none';

    const online = onlinePlayersInput.value || '0';
    const max    = maxPlayersInput.value || '0';

    config.motds.forEach(motd => {
        previewContainer.appendChild(createMOTDElement(motd, online, max));
    });

    updateRawConfig();
}

function handleRandom() {
    const colors  = Object.keys(minecraftColorMap);
    const formats = ['<bold>', '<italic>', '<underlined>', '<strikethrough>'];
    const line1   = generateRandomLine(colors, formats);
    const line2   = generateRandomLine(colors, formats);
    const slots   = document.querySelectorAll('.motd-slot');
    if (slots.length > 0) {
        slots[0].querySelector('.line-1-input').value = line1;
        slots[0].querySelector('.line-2-input').value = line2;
    }
    handleGeneratePreview();
    showToast('Random MOTD generated!');
}

function generateRandomLine(colors, formats) {
    const r = Math.random();
    if (r < 0.25) {
        return `<rainbow>${getRandomGreeting()}! - ${getRandomNoun()} ${getRandomElement(emojiList)}</rainbow>`;
    }
    if (r < 0.5) {
        const c1 = getRandomElement(colors);
        const c2 = getRandomElement(colors);
        const c3 = Math.random() > 0.5 ? `:${getRandomElement(colors)}` : '';
        return `<gradient:${c1}:${c2}${c3}>${getRandomGreeting()} | ${getRandomNoun()}</gradient>`;
    }
    const parts = [];
    const n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
        let p = '';
        if (Math.random() > 0.4) p += getRandomElement(formats);
        p += `<${getRandomElement(colors)}>`;
        p += i === 0 ? getRandomGreeting() : getRandomNoun();
        parts.push(p);
    }
    return parts.join(' ');
}

function getRandomElement(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function getRandomGreeting()   { return getRandomElement(['Welcome','Hello','Howdy','Greetings','Join Us','Explore','Discover','Adventure Awaits']); }
function getRandomNoun()       { return getRandomElement(['Minecraft','Adventures','Fun','Blocks','Mining','Crafting','Friends','Survival','Creativity']); }

// --- Symbol Library ---

function populateSymbolLibrary(container, list, type = 'symbol') {
    if (!container) return;
    container.innerHTML = '';
    list.forEach(item => {
        const btn = document.createElement('button');
        btn.className = type === 'emoticon' ? 'mc-symbol-btn emoticon' : 'mc-symbol-btn';
        btn.textContent = item;
        btn.title = `Copy: ${item}`;
        btn.addEventListener('click', () => copyToClipboard(item));
        container.appendChild(btn);
    });
}

// --- Clipboard ---

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
            .then(() => showToast('Copied to clipboard!'))
            .catch(() => fallbackCopy(text));
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); showToast('Copied to clipboard!'); }
    catch { showToast('Failed to copy.', true); }
    document.body.removeChild(ta);
}

// --- Toast ---

let toastTimer;
function showToast(message, isError = false) {
    if (!toastElement) return;
    toastElement.textContent = message;
    toastElement.className = `mc-toast${isError ? ' error' : ''} show`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastElement.classList.remove('show'), 2300);
}

// --- Config Parser ---

function parseConfig(configStr) {
    const config = { motds: [] };
    const blockMatch = /motds=\[\s*([\s\S]*?)\s*\]/m.exec(configStr);
    if (!blockMatch) return config;

    const entryRegex = /\{\s*([\s\S]*?)\s*\}/g;
    let m;
    while ((m = entryRegex.exec(blockMatch[1])) !== null) {
        const motd = {};
        const pairRegex = /(line1|line2|icon)\s*=\s*"([\s\S]*?)"/g;
        let pair;
        while ((pair = pairRegex.exec(m[1])) !== null) {
            motd[pair[1]] = pair[2].replace(/\\"/g, '"');
        }
        if (motd.line1 || motd.line2) config.motds.push(motd);
    }
    return config;
}

// --- MOTD Rendering ---

function escapeAttrValue(s) {
    return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeHTML(s) {
    if (!s) return '';
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function createMOTDElement(motd, online, max) {
    const rawLine1 = motd.line1 || '';
    const rawLine2 = motd.line2 || '';
    const line1    = rawLine1.replace(/<online_players>/g, online).replace(/<max_players>/g, max);
    const line2    = rawLine2.replace(/<online_players>/g, online).replace(/<max_players>/g, max);

    const wrapper = document.createElement('div');
    wrapper.className = 'mc-entry-wrapper';
    wrapper.innerHTML = `
        <div class="mc-server-entry">
            <div class="mc-server-icon">&#9935;&#65039;</div>
            <div class="mc-server-info">
                <div class="mc-server-name">mc.example.com</div>
                <div class="mc-motd-display">
                    ${renderMOTDLine(line1)}
                    ${renderMOTDLine(line2)}
                </div>
            </div>
            <div class="mc-side-info">
                <div class="mc-ping-bars">
                    <div class="mc-ping-bar" style="height:4px"></div>
                    <div class="mc-ping-bar" style="height:7px"></div>
                    <div class="mc-ping-bar" style="height:10px"></div>
                    <div class="mc-ping-bar" style="height:13px"></div>
                    <div class="mc-ping-bar" style="height:16px"></div>
                </div>
                <div class="mc-player-count">
                    <span style="color:#AAAAAA">${online}</span><span style="color:#555555">/</span><span style="color:#AAAAAA">${max}</span>
                </div>
            </div>
        </div>
        <div class="mc-raw-text">
            <div class="mc-raw-text-line">
                <span>${escapeHTML(rawLine1)}</span>
                <button class="mc-copy-btn" data-copytext="${escapeAttrValue(rawLine1)}">Copy</button>
            </div>
            <div class="mc-raw-text-line">
                <span>${escapeHTML(rawLine2)}</span>
                <button class="mc-copy-btn" data-copytext="${escapeAttrValue(rawLine2)}">Copy</button>
            </div>
        </div>
    `;
    return wrapper;
}

function renderMOTDLine(text) {
    if (!text) {
        return `<div class="mc-motd-line"><div class="mc-motd-line-text"></div><span class="mc-char-count">(0/59)</span></div>`;
    }

    const segments = parseMiniMessage(text);
    const MAX = 59;

    const lines = [];
    let cur = [];
    segments.forEach(seg => {
        const parts = seg.text.split('\n');
        parts.forEach((part, i) => {
            if (part) cur.push({ ...seg, text: part });
            if (i < parts.length - 1) { lines.push(cur); cur = []; }
        });
    });
    lines.push(cur);

    return lines.map(lineSegs => {
        const chars = [];
        lineSegs.forEach(seg => {
            for (const ch of seg.text) chars.push({ ch, style: seg.style });
        });

        if (!chars.length) {
            return `<div class="mc-motd-line"><div class="mc-motd-line-text"></div><span class="mc-char-count">(0/${MAX})</span></div>`;
        }

        // Merge consecutive chars with same style into runs
        let html = '';
        let run  = { text: '', style: { ...chars[0].style } };
        for (const { ch, style } of chars) {
            if (JSON.stringify(style) === JSON.stringify(run.style)) {
                run.text += ch;
            } else {
                html += renderSegment(run.text, run.style);
                run  = { text: ch, style: { ...style } };
            }
        }
        html += renderSegment(run.text, run.style);

        const countClass = chars.length > MAX ? 'over-limit' : '';
        return `<div class="mc-motd-line">
            <div class="mc-motd-line-text">${html}</div>
            <span class="mc-char-count ${countClass}">(${chars.length}/${MAX})</span>
        </div>`;
    }).join('');
}

function renderSegment(text, style) {
    const safe = text.replace(/ /g, ' ').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Obfuscated: scrambling span
    if (style.obfuscated) {
        return `<span class="mc-obfuscated" data-len="${text.length}">${safe}</span>`;
    }

    // Rainbow: animated CSS class (no inline style)
    if (style.rainbow) {
        let extra = '';
        if (style.bold)          extra += 'font-weight:bold;';
        if (style.italic)        extra += 'font-style:italic;';
        if (style.underlined)    extra += 'text-decoration:underline;';
        if (style.strikethrough) extra += 'text-decoration:line-through;';
        return `<span class="mc-rainbow-text" style="${extra}">${safe}</span>`;
    }

    let css = '';

    if (style.gradient) {
        const stops = style.gradient.map(c => minecraftColorMap[c] || c).join(', ');
        css += `background:linear-gradient(to right,${stops});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;`;
    } else if (style.color) {
        css += `color:${style.color};`;
    }

    if (style.bold)          css += 'font-weight:bold;';
    if (style.italic)        css += 'font-style:italic;';
    if (style.underlined)    css += 'text-decoration:underline;';
    if (style.strikethrough) css += 'text-decoration:line-through;';

    return `<span style="${css}">${safe}</span>`;
}

// --- MiniMessage Parser ---

function parseMiniMessage(text) {
    const segments = [];
    const stack    = [];
    let   style    = {};
    let   buf      = '';

    const regex = /(<[^>]+>)|([^<]+)/g;
    let m;

    while ((m = regex.exec(text)) !== null) {
        const [, tag, content] = m;

        if (tag) {
            if (buf) { segments.push({ text: buf, style: { ...style } }); buf = ''; }

            if (tag.startsWith('</')) {
                const base = tag.slice(2, -1).split(':')[0];
                let idx = -1;
                for (let i = stack.length - 1; i >= 0; i--) {
                    if (stack[i].tag === base) { idx = i; break; }
                }
                if (idx !== -1) {
                    stack.splice(idx);
                    style = stack.length ? { ...stack[stack.length - 1].newStyle } : {};
                }
            } else {
                const inner = tag.slice(1, -1);
                const parts = inner.split(':');
                const type  = parts[0];
                style = { ...style };

                switch (type) {
                    case 'bold':          style.bold = true; break;
                    case 'italic':        style.italic = true; break;
                    case 'underlined':    style.underlined = true; break;
                    case 'strikethrough': style.strikethrough = true; break;
                    case 'obfuscated':    style.obfuscated = true; break;
                    case 'rainbow':
                        style.rainbow = true; style.gradient = null; style.color = null; style.obfuscated = false;
                        break;
                    case 'gradient':
                        style.gradient = parts.slice(1).map(c =>
                            minecraftColorMap[c] ? c : (/^#[0-9a-fA-F]{6}$/.test(c) ? c : null)
                        ).filter(Boolean);
                        style.rainbow = false; style.color = null; style.obfuscated = false;
                        break;
                    case 'color':
                        if (parts[1]) {
                            const cv = parts[1];
                            if (minecraftColorMap[cv]) {
                                style.color = minecraftColorMap[cv]; style.gradient = null; style.rainbow = false; style.obfuscated = false;
                            } else if (/^#[0-9a-fA-F]{6}$/.test(cv)) {
                                style.color = cv; style.gradient = null; style.rainbow = false; style.obfuscated = false;
                            }
                        }
                        break;
                    case 'reset':
                        style = {}; stack.length = 0; break;
                    default:
                        if (minecraftColorMap[type]) {
                            style.color = minecraftColorMap[type]; style.gradient = null; style.rainbow = false; style.obfuscated = false;
                        } else if (/^#[0-9a-fA-F]{6}$/.test(type)) {
                            style.color = type; style.gradient = null; style.rainbow = false; style.obfuscated = false;
                        }
                        break;
                }

                if (type !== 'reset') stack.push({ tag: type, newStyle: { ...style } });
            }
        } else if (content) {
            buf += content;
        }
    }

    if (buf) segments.push({ text: buf, style: { ...style } });
    return segments;
}
