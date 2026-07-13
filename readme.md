# MiniMOTD Generator

A Minecraft-native web tool for designing and previewing server MOTDs using **MiniMessage syntax** — live, in your browser. Built for server admins who want instant visual feedback without touching the config file until they're ready.

---

## Features

### Direct MOTD Editor
Type your MOTD line by line — no need to write raw `.conf` syntax. Each slot has a **Line 1** and **Line 2** input that feed the live preview as you type. Add multiple MOTD slots (for rotation) with the **+ Add MOTD Slot** button.

### Tag Builder
A full sidebar of one-click tag tools:

| Section | What it does |
|---|---|
| **Colors** | 16 Minecraft named-color swatches — click to insert or wrap selected text |
| **Hex Color** | Native color picker + manual hex input for custom `<#RRGGBB>` tags |
| **Formatting** | Bold, Italic, Underline, Strikethrough, Obfuscated, Rainbow, Reset |
| **Gradient** | Pick start/end colors from dropdowns, preview the gradient bar, wrap selected text |
| **Layout** | Center the active line within the 59-char limit; insert 1/3/5/10 spaces at cursor |

### Keyboard Shortcuts
Inside any line input:
- `Ctrl+B` — Bold
- `Ctrl+I` — Italic
- `Ctrl+U` — Underline

### Live Preview
The server list preview updates **automatically as you type** — no Generate button. The preview is styled to match the Java Edition multiplayer screen, with a server icon, player count, and ping bars.

### Animated Effects
- `<rainbow>` text animates with a scrolling color cycle
- `<obfuscated>` text scrambles in real time, matching in-game magic text

### Templates
Eight pre-built MOTDs to load with one click:

| Template | Style |
|---|---|
| Rainbow | Animated full-spectrum welcome banner |
| Gold Gradient | Gold-to-yellow bold title |
| PvP Arena | Red gradient, combat theme |
| Creative | Aqua-to-blue gradient |
| Survival | Green gradient, seasonal |
| SkyBlock | Aqua-to-white gradient |
| Minigames | Purple-to-blue, lists game modes |
| Live Count | Uses `<online_players>` / `<max_players>` placeholders |

### Import Existing Config
Click **↓ Import** to paste a raw `.conf` file — the parser extracts every `motds=[...]` entry and populates the editor slots automatically.

### Export
- **↔ Show Raw Config** reveals the generated `.conf` block with a Copy button
- Each preview entry has **Copy** buttons for the raw MiniMessage strings on Line 1 and Line 2

### 59-Character Counter
Every rendered line shows a live `(n/59)` counter. Exceeding the limit turns it red — Minecraft wraps MOTD lines at 59 visible characters.

### Symbol & Emoji Library
A tabbed library of Minecraft-compatible symbols, emoji, and emoticons. Click any entry to copy it to the clipboard.

---

## MiniMessage Syntax Reference

```
<red>text</red>              Named color (16 available)
<#FF5500>text</#FF5500>      Custom hex color
<bold>text</bold>            Bold
<italic>text</italic>        Italic
<underlined>text</underlined>
<strikethrough>text</strikethrough>
<obfuscated>text</obfuscated>  Magic / scrambled text
<rainbow>text</rainbow>      Animated rainbow
<gradient:blue:green>text</gradient>
<reset>                      Clear all active formatting
<online_players>             Replaced with current online count
<max_players>                Replaced with max player count
```

---

## Project Structure

```
MiniMOTD-Generator/
├── index.html          # App shell and layout
├── assets/
│   ├── styles/
│   │   └── main.css    # Minecraft-native design system
│   └── scripts/
│       └── main.js     # Parser, renderer, tag builder, editor logic
├── .github/
│   └── workflows/
│       └── static.yml  # GitHub Pages deployment
├── LICENSE
└── README.md
```

---

## Running Locally

```bash
git clone https://github.com/APonder-Dev/MiniMOTD-Generator.git
cd MiniMOTD-Generator
```

Open `index.html` in any modern browser. No build step, no dependencies, no web server required.

---

## Technical Notes

- **MiniMessage parser** — stack-based; handles nested tags, style inheritance, and closing-tag unwinding. Counts only visible characters for the per-line limit.
- **Config parser** — regex-based; extracts the `motds=[...]` block from raw `.conf` text, supporting escaped quotes and multi-entry configs.
- **Pure vanilla stack** — HTML, CSS, and JavaScript only. No frameworks, no `npm install`.
- **Clipboard** — uses `navigator.clipboard` with a `document.execCommand` fallback for non-HTTPS environments.

---

## License

Released under the **MIT License** — see [LICENSE](./LICENSE) for details.

---

© 2025 [APonder.dev](https://aponder.dev)
