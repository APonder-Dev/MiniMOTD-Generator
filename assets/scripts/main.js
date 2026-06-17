// --- Constants & Globals ---

const defaultConfig = `
# MiniMOTD Main Configuration
motds=[
    {
        line1="<rainbow>MiniMOTD Default</rainbow>"
        line2="<gradient:blue:red>MiniMessage Gradients</gradient>"
        icon=random
    },
    {
        line1="<blue>Another <bold><red>MOTD"
        line2="<italic><underlined><gradient:green:light_purple>much wow"
        icon=random
    }
]
# Enable MOTD-related features
motd-enabled=true
        `;

const minecraftColorMap = {
    'black': '#000000',
    'dark_blue': '#0000AA',
    'dark_green': '#00AA00',
    'dark_aqua': '#00AAAA',
    'dark_red': '#AA0000',
    'dark_purple': '#AA00AA',
    'gold': '#FFAA00',
    'gray': '#AAAAAA',
    'dark_gray': '#555555',
    'blue': '#5555FF',
    'green': '#55FF55',
    'aqua': '#55FFFF',
    'red': '#FF5555',
    'light_purple': '#FF55FF',
    'yellow': '#FFFF55',
    'white': '#FFFFFF'
};

const emojiList = [
    '👦', '👧', '🔥', '💎', '🍏', '🐄', '🦊', '🐟', '🍉', '🏹', '🍰', '🐝', '🧱', '🍄', '🐑', '🐖', '🎣', '🐲', '🌼', '🥧', '🐔', '🌻', '⛏', '🍞', '⚔️', '🌷', '🌺', '🌳', '🥔', '🌹', '🐺', '🐆', '🐉', '⚒️', '🐡', '🌊', '🥕', '🐈', '🍪', '🏠', '🐠', '🥛', '🪜'
];

const symbolList = [
    '☹', '☻', '☺', 'ツ', '☚', '☛', '☜', '☝', '☞', '☟', '✍', '✎', '✌', '❤', '❥', '♥', '♡', '❣', '♨', '☠', '☮', '☯', '☪', '☀', '☣', '☢', '☭', '♏', '♒', '♈', '☂', '☃', '☁', '♔', '♕', '♚', '۩', '♛', '✿', '❀', '۞', '❦', '❧', '❃', '❂', '❁', '♠', '♤', '♣', '♧', '⚜', '™', '®', '©', '₪', '★', '☆', '✮', '✯', '✪', '✣', '✤', '✥', '✲', '❈', '☄', '✦', '❉', '✧', '♱', '♰', '๑', '♂', '♀', '☿', '⋄', '⋅', '⋆', '⋇', '☼', '*', '✖', '✗', '✘', '✕', '✓', '✔', 'ღ', '✄', '✂', '☎', '☏', '✆', '✉', '♪', '♩', '♫', '♬', '♭', '❝', '❞', '‘', 'ﾟ', '.', '･', '‖', '﹉', '﹊', '﹍', '﹎', '︱', '︳', '︴', '﹏', '﹋', '﹌', ' ', '┠', '┨', '┯', '┷', '┏', '┓', '﹃', '﹄', '┗', '┛', '┳', '⊥', '╝', '╚', '╔', '╗', '╬', '═', '╓', '╩', '▪', '▫', '□', '〓', '≡', '▬', '▂', '▃', '▄', '■', '▀', '▢', '▅', '▆', '▇', '▌', '▐', '█', '▓', '▒', '░', '┇', '┅', '✚', '▣', '▧', '▨', '▤', '▥', '▦', '▩', '回', 'ஐ', '⋖', '⋗', '▲', '△', '▼', '♢', '♦', '▽', 'Δ', '►', '◄', '⇨', '◈', '◆', '◇', '◊', '⋘', '⋙', '⋚', '⋛', '⋜', '⋝', '⋞', '⋟', '⋠', '⋡', '⋢', '⋣', '⋤', '⋥', '⋦', '⋧', '⋨', '⋩', '⋪', '⋫', '⋬', '⋭', '⋈', '⋉', '⋊', '⋋', '⋌', '⋍', '⋎', '⋏', '⋐', '⋑', '⋒', '⋓', '⋔', '5', '∵', '∴', '⋮', '⋯', '⋰', '⋱', '⋲', '⋳', '⋴', '⋵', '⋶', '⋷', '⋸', '⋹', '⋺', '⋻', '⋼', '≈', '⋽', '⋾', '⋿', '⌀', '⌁', 'ϟ', '⌂', '⌃', '⌄', '⌅', '⌆', '⌇', '⌈', '⌉', '⌊', '⌋', '⊮', '⊯', '⊰', '⊱', '⊲', '3', '⊴', '⊵', '【', '】', '⊶', '⊷', '⊸', '⊹', '⊺', '⊻', '⊼', '⊽', '⊾', '⊿', '⋀', '⋁', '⋂', '⋃', '╭', '╮', '╰', '╯', 'ぃ', '↔', '↕', '↑', '↓', '→', '←', '↘', '↙', '➹', 'ψ', '♆', '◠', '◡', '┌', '┐', '└', '┘', '∟', '「', '」', '◯', '●', '◕', '◐', '◑', '○', '◔', '⊙', '◎', '㊚', '_t', '¤', '㊣', '∞', '☾', '☽', '◘', '◙', 'の', '➀', '➁', '➂', '➃', '➄', '➅', '➆', '➇', '➈', '➉', 'Ⓐ', 'Ⓑ', 'Ⓒ', 'Ⓓ', 'Ⓔ', 'Ⓕ', 'Ⓖ', 'Ⓗ', 'Ⓘ', 'Ⓙ', 'Ⓚ', 'Ⓛ', 'Ⓜ', 'Ⓝ', 'Ⓞ', 'Ⓟ', 'Ⓠ', 'Ⓡ', 'Ⓢ', 'Ⓣ', 'Ⓤ', 'Ⓥ', 'Ⓦ', 'Ⓧ', 'Ⓨ', 'Ⓩ', 'ⓐ', 'ⓑ', 'ⓒ', 'ⓓ', 'ⓔ', 'ⓕ', 'ⓖ', 'ⓗ', 'ⓘ', 'ⓙ', 'ⓚ', 'ⓛ', 'ⓜ', 'ⓝ', 'ⓞ', 'ⓟ', 'ⓠ', 'ⓡ', 'ⓢ', 'ⓣ', 'ⓤ', 'ⓥ', 'ⓦ', 'ⓧ', 'ⓨ', 'ⓩ', 'Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ', 'Ⅺ', 'Ⅻ', 'ⅰ', 'ⅱ', 'ⅲ', 'ⅳ', 'ⅴ', 'ⅵ', 'ⅶ', 'ⅷ', 'ⅸ', 'x', 'ⅺ', 'ⅻ', '∃', '∧', '∠', '∨', '∩', '⊂', '⊃', '∪', '∀', 'Ξ', 'Γ', 'ɐ', 'ə', 'ɘ', 'ε', 'β', 'ɟ', 'ɥ', 'ɯ', 'ɔ', 'и', '๏', 'ɹ', 'ʁ', 'я', 'ʌ', 'ʍ', 'λ', 'ч', 'Σ', 'Π', '℘', 'ℑ', '￡', 'あ', 'ℜ', 'ℵ', 'η', 'α', 'ʊ', 'ї', 'з', '¢', '℃', '№', '¿', '¡', 'Ƹ', '̵', '̡', 'Ӝ', '̨', '̄', 'Ʒ', 'ξ', 'Ж', 'З', 'ж', '½', '⅓', '⅔', '¼', '¾', '⅛', '⅜', '⅝', '⅞', '℅'
];

const emoticonList = [
    '^_^', '^︵^', '^*^', '^-^', '~.~', '-‿-', '｡◕‿ ◕｡', '*^_^*', '^◕‿◕^', '(◕^^◕)', '🧊', '▣', '▧', '▨', '▤', '▥', '▦', '▩', '▆', '▇', '▀', '₪', '■', '□', '▢', '▪', '▫'
];

let configInput, onlinePlayersInput, maxPlayersInput, generateBtn, previewContainer, emojiContainer, symbolContainer, emoticonContainer, toastElement;
let sampleBtn; // Added sampleBtn

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Get elements
    configInput = document.getElementById('config-input');
    onlinePlayersInput = document.getElementById('online-players');
    maxPlayersInput = document.getElementById('max-players');
    generateBtn = document.getElementById('generate-btn');
    previewContainer = document.getElementById('preview-container');
    symbolContainer = document.getElementById('symbols-content');
    emojiContainer = document.getElementById('emojis-content');
    emoticonContainer = document.getElementById('emoticons-content');
    toastElement = document.getElementById('toast-notification');
    sampleBtn = document.getElementById('sample-btn'); // Get sampleBtn

    // Set default config
    configInput.value = defaultConfig.trim();

    // Populate symbol libraries
    populateSymbolLibrary(symbolContainer, symbolList);
    populateSymbolLibrary(emojiContainer, emojiList);
    populateSymbolLibrary(emoticonContainer, emoticonList, 'emoticon');

    // Add event listeners
    generateBtn.addEventListener('click', handleGeneratePreview);
    sampleBtn.addEventListener('click', handleGenerateSample); // Add listener for sampleBtn
    
    // Add global listener for copy buttons (event delegation)
    previewContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('copy-raw-btn')) {
            const btn = e.target;
            const textToCopy = btn.dataset.copytext;
            copyToClipboard(textToCopy);
            // Brief button feedback
            const original = btn.textContent;
            btn.textContent = 'Copied!';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.textContent = original;
                btn.classList.remove('copied');
            }, 1500);
        }
    });


    // Tab functionality
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + '-content').classList.add('active');
        });
    });


    // Initial generation
    handleGeneratePreview();
});

// --- Event Handlers & Core Logic ---

/**
 * Main function to parse config and generate all previews
 */
function handleGeneratePreview() {
    if (!previewContainer) return; // Guard against script running before DOM is ready
    previewContainer.innerHTML = ''; // Clear previous previews
    const config = parseConfig(configInput.value);
    
    if (!config.motds || config.motds.length === 0) {
        previewContainer.innerHTML = `<p class="text-red-400">No valid 'motds' found in configuration.</p>`;
        return;
    }

    const online = onlinePlayersInput.value || '0';
    const max = maxPlayersInput.value || '0';

    config.motds.forEach(motd => {
        const motdElement = createMOTDElement(motd, online, max);
        previewContainer.appendChild(motdElement);
    });
}

/**
 * Generates a random sample MOTD and updates the config
 */
function handleGenerateSample() {
    const colors = Object.keys(minecraftColorMap);
    const formats = ['<bold>', '<italic>', '<underlined>', '<strikethrough>'];
    
    const line1 = generateRandomLine(colors, formats);
    const line2 = generateRandomLine(colors, formats);

    const newConfig = `
# A randomly generated sample MOTD
motds=[
    {
        line1="${line1.replace(/"/g, '\\"')}"
        line2="${line2.replace(/"/g, '\\"')}"
        icon=random
    }
]
`.trim();
    configInput.value = newConfig;
    handleGeneratePreview(); // Show the new sample
}

/**
 * Generates a single random line of MOTD text
 */
function generateRandomLine(colors, formats) {
    const lineType = Math.random();
    
    if (lineType < 0.25) { // Full rainbow line
        return `<rainbow>${getRandomGreeting()}! - ${getRandomNoun()} ${getRandomElement(emojiList)}</rainbow>`;
    } else if (lineType < 0.5) { // Full gradient line
        const c1 = getRandomElement(colors);
        const c2 = getRandomElement(colors);
        const c3 = Math.random() > 0.5 ? `:${getRandomElement(colors)}` : ''; // Sometimes add a 3rd color
        return `<gradient:${c1}:${c2}${c3}>${getRandomGreeting()} | ${getRandomNoun()}</gradient>`;
    }
    
    // Piece-by-piece line
    const lineParts = [];
    const numParts = 1 + Math.floor(Math.random() * 3); // 1-3 parts
    
    for (let i = 0; i < numParts; i++) {
        let part = '';
        // Add format?
        if (Math.random() > 0.4) {
            part += getRandomElement(formats);
        }
        // Add color
        part += `<${getRandomElement(colors)}>`;
        
        // Add text
        part += (i === 0) ? getRandomGreeting() : getRandomNoun();
        
        lineParts.push(part);
    }
    
    return lineParts.join(' ');
}

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomGreeting() {
    const greetings = ["Welcome", "Hello", "Howdy", "Greetings", "Join Us", "Explore", "Discover", "Adventure Awaits"];
    return getRandomElement(greetings);
}

function getRandomNoun() {
    const nouns = ["Minecraft", "Adventures", "Fun", "Blocks", "Mining", "Crafting", "Friends", "Survival", "Creativity"];
    return getRandomElement(nouns);
}

/**
 * Populates a container with clickable symbol buttons
 */
function populateSymbolLibrary(container, list, type = 'symbol') {
    if (!container) return;
    container.innerHTML = '';
    list.forEach(item => {
        const btn = document.createElement('button');
        btn.className = type === 'emoticon' ? 'symbol-btn emoticon' : 'symbol-btn';
        btn.textContent = item;
        btn.title = `Copy: ${item}`;
        btn.addEventListener('click', () => copyToClipboard(item));
        container.appendChild(btn);
    });
}

/**
 * Copies text to clipboard and shows toast
 */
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
    try {
        document.execCommand('copy');
        showToast('Copied to clipboard!');
    } catch (err) {
        showToast('Failed to copy.', true);
    }
    document.body.removeChild(ta);
}

/**
 * Displays the toast notification
 */
let toastTimer;
function showToast(message, isError = false) {
    if (!toastElement) return;
    toastElement.textContent = message;
    toastElement.className = `toast${isError ? ' error' : ''} show`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastElement.classList.remove('show');
    }, 2200);
}

// --- Config Parsing ---

/**
 * Basic parser for the .conf file format
 */
function parseConfig(configStr) {
    const config = {
        motds: []
    };
    
    // Find the motds=[ ... ] block
    const motdBlockMatch = /motds=\[\s*([\s\S]*?)\s*\]/m.exec(configStr);
    if (!motdBlockMatch) {
        return config;
    }

    const motdBlock = motdBlockMatch[1];
    
    // Regex to find each { ... } object
    const motdEntryRegex = /\{\s*([\s\S]*?)\s*\}/g;
    let entryMatch;
    
    while ((entryMatch = motdEntryRegex.exec(motdBlock)) !== null) {
        const entryContent = entryMatch[1];
        const motd = {};
        
        // Regex to find key="value" pairs
        const pairRegex = /(line1|line2|icon)\s*=\s*"([\s\S]*?)"/g;
        let pairMatch;
        
        while ((pairMatch = pairRegex.exec(entryContent)) !== null) {
            motd[pairMatch[1]] = pairMatch[2].replace(/\\"/g, '"'); // Handle escaped quotes
        }
        
        if (motd.line1 || motd.line2) {
            config.motds.push(motd);
        }
    }
    
    return config;
}

// --- MOTD Rendering ---

/**
 * Creates a single server list item element
 */
function createMOTDElement(motd, online, max) {
    const rawLine1 = (motd.line1 || '');
    const rawLine2 = (motd.line2 || '');

    const line1 = rawLine1.replace(/<online_players>/g, online).replace(/<max_players>/g, max);
    const line2 = rawLine2.replace(/<online_players>/g, online).replace(/<max_players>/g, max);

    const wrapper = document.createElement('div');
    wrapper.className = 'server-list-wrapper';

    // Escape for safe HTML attribute values (data-copytext)
    const escapeAttr = (str) => {
        if (!str) return '';
        return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };
    // Escape for safe HTML inner text display
    const escapeHTML = (str) => {
        if (!str) return '';
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };

    wrapper.innerHTML = `
        <div class="server-list-item">
            <div class="server-icon">⛏️</div>
            <div class="server-info">
                <div class="motd-lines minecraft-font">
                    ${renderMOTDLine(line1)}
                    ${renderMOTDLine(line2)}
                </div>
            </div>
            <div class="server-side-info">
                <div class="ping-bars">
                    <div class="ping-bar" style="height:4px"></div>
                    <div class="ping-bar" style="height:7px"></div>
                    <div class="ping-bar" style="height:10px"></div>
                    <div class="ping-bar" style="height:13px"></div>
                    <div class="ping-bar" style="height:16px"></div>
                </div>
                <div class="player-count minecraft-font">
                    <span style="color:#AAAAAA">${online}</span><span style="color:#555555">/</span><span style="color:#AAAAAA">${max}</span>
                </div>
            </div>
        </div>
        <div class="motd-raw-text-container">
            <div class="motd-raw-text-line">
                <span>${escapeHTML(rawLine1)}</span>
                <button class="copy-raw-btn" data-copytext="${escapeAttr(rawLine1)}">Copy</button>
            </div>
            <div class="motd-raw-text-line">
                <span>${escapeHTML(rawLine2)}</span>
                <button class="copy-raw-btn" data-copytext="${escapeAttr(rawLine2)}">Copy</button>
            </div>
        </div>
    `;

    return wrapper;
}

/**
 * Renders a single line of MOTD text with character counting
 */
function renderMOTDLine(text) {
    if (text === '') {
        return `<div class="motd-line"><div class="motd-line-content"></div><span class="motd-char-count">(0/59)</span></div>`;
    }
    
    const segments = parseMiniMessage(text); 
    
    let htmlOutput = '';
    let totalCharCount = 0;
    const MAX_CHARS_PER_LINE = 59;

    const lines = [];
    let currentLineSegments = [];

    segments.forEach(segment => {
        const parts = segment.text.split('\n');
        parts.forEach((part, index) => {
            if (part.length > 0) {
                currentLineSegments.push({ ...segment, text: part });
            }
            if (index < parts.length - 1) {
                // This was a newline, so push the current line and start a new one
                lines.push(currentLineSegments);
                currentLineSegments = [];
            }
        });
    });
    lines.push(currentLineSegments); // Push the last line

    
    const lineHtml = lines.map(lineSegments => {
        let lineContentHtml = '';
        let lineCharCount = 0;
        
        let lineBuilder = []; // { char: 'c', style: {...} }
        
        for (const segment of lineSegments) {
            for (const char of segment.text) {
                // The 'if' statement that was truncating the text has been removed.
                lineBuilder.push({ char: char, style: segment.style });
                lineCharCount++;
            }
        }
        totalCharCount += lineCharCount; // Add to total count

        if (lineBuilder.length === 0) {
             return `<div class="motd-line"><div class="motd-line-content"></div><span class="motd-char-count">(0/59)</span></div>`;
        }

        let currentSegment = { text: '', style: { ...lineBuilder[0].style } };
        for (const { char, style } of lineBuilder) {
            if (JSON.stringify(style) === JSON.stringify(currentSegment.style)) {
                currentSegment.text += char;
            } else {
                // Style changed, render previous segment and start new one
                lineContentHtml += renderTextSegment(currentSegment.text, currentSegment.style);
                currentSegment = { text: char, style: { ...style } };
            }
        }
        // Render the last segment
        lineContentHtml += renderTextSegment(currentSegment.text, currentSegment.style);

        const countClass = lineCharCount > MAX_CHARS_PER_LINE ? 'over-limit' : '';
        return `<div class="motd-line">
                    <div class="motd-line-content">${lineContentHtml}</div>
                    <span class="motd-char-count ${countClass}">(${lineCharCount}/${MAX_CHARS_PER_LINE})</span>
                </div>`;
    }).join('');

    return lineHtml;
}


/**
 * Renders a single text segment into an HTML string
 */
function renderTextSegment(text, style) {
    const styleProps = {};
    let cssClass = '';
    let styleString = '';

    // 1. Handle Colors
    if (style.color) {
        styleString += ` color: ${style.color};`;
    }
    
    if (style.gradient) {
        const colors = style.gradient
            .map(c => minecraftColorMap[c] || c) // Allow named colors or pass-through
            .join(', ');
        
        if (colors.length > 0) {
            styleString += ` background: linear-gradient(to right, ${colors}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; text-fill-color: transparent;`;
        }
    } else if (style.rainbow) {
        // Render a static rainbow gradient, not an animation
        const rainbowColors = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'].join(', ');
        styleString += ` background: linear-gradient(to right, ${rainbowColors}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; text-fill-color: transparent;`;
    }
    
    // 2. Handle Formatting
    if (style.bold) styleString += ' font-weight: bold;';
    if (style.italic) styleString += ' font-style: italic;';
    if (style.underlined) styleString += ' text-decoration: underline;';
    if (style.strikethrough) styleString += ' text-decoration: line-through;';
    
    // Replace spaces with non-breaking spaces to prevent layout collapse
    const safeText = text.replace(/ /g, '\u00A0').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    return `<span style="${styleString}" class="${cssClass}">${safeText}</span>`;
}

/**
 * Parses a MiniMessage string into an array of styled segments
 */
function parseMiniMessage(text) {
    const segments = [];
    const tagStack = [];
    let currentStyle = {};
    let currentText = '';

    // Regex to find tags and text
    const regex = /(<[^>]+>)|([^<]+)/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
        const [fullMatch, tag, textContent] = match;

        if (tag) {
            // It's a tag
            if (currentText.length > 0) {
                segments.push({ text: currentText, style: { ...currentStyle } });
                currentText = '';
            }
            
            if (tag.startsWith('</')) {
                // Closing tag
                const tagName = tag.substring(2, tag.length - 1).split(':')[0]; // Get base tag name
                
                // Find the *last* matching opening tag on the stack
                let foundIndex = -1;
                for (let i = tagStack.length - 1; i >= 0; i--) {
                    if (tagStack[i].tag === tagName) {
                        foundIndex = i;
                        break;
                    }
                }

                if (foundIndex !== -1) {
                    // Remove this tag and all tags opened after it
                    tagStack.splice(foundIndex);
                    // Re-apply styles from the (now) last item on the stack
                    currentStyle = tagStack.length > 0 ? { ...tagStack[tagStack.length - 1].newStyle } : {};
                }
                
            } else {
                // Opening tag
                const tagName = tag.substring(1, tag.length - 1);
                const parts = tagName.split(':');
                const tagType = parts[0];
                
                // Apply new style based on the current top of the stack
                currentStyle = { ...currentStyle };
                
                switch (tagType) {
                    case 'bold': currentStyle.bold = true; break;
                    case 'italic': currentStyle.italic = true; break;
                    case 'underlined': currentStyle.underlined = true; break;
                    case 'strikethrough': currentStyle.strikethrough = true; break;
                    case 'rainbow': 
                        currentStyle.rainbow = true; 
                        currentStyle.gradient = null; 
                        currentStyle.color = null; 
                        break;
                    case 'gradient':
                        currentStyle.gradient = parts.slice(1).filter(c => minecraftColorMap[c]); // Only allow named colors
                        currentStyle.rainbow = null;
                        currentStyle.color = null;
                        break;
                    default:
                        // Check if it's a named color
                        if (minecraftColorMap[tagType]) {
                            currentStyle.color = minecraftColorMap[tagType];
                            currentStyle.gradient = null;
                            currentStyle.rainbow = null;
                        }
                        break;
                }

                // Push the *new* style state onto the stack
                tagStack.push({ tag: tagType, newStyle: { ...currentStyle } });
            }
        } else if (textContent) {
            // It's text content
            currentText += textContent;
        }
    }
    
    // Add any remaining text
    if (currentText.length > 0) {
        segments.push({ text: currentText, style: { ...currentStyle } });
    }

    return segments;
}