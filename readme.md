# Ⓜ️ MiniMOTD Generator

A modern, responsive web application for generating and previewing **Minecraft MiniMessage MOTDs** — live, in your browser.

Built for **server administrators** who want to design and test their MOTDs instantly before deploying them. No server restarts. No guesswork. Just paste, preview, and copy.

---

## ✨ Features

### 🖥️ Live Server List Preview
See your MOTD render instantly in a **realistic Minecraft server list** simulation, complete with:
- Ping bars and player count display
- Accurate MiniMessage color and formatting rendering
- Side-by-side layout so you can edit and preview at the same time

---

### 🎨 MiniMessage Parsing
The renderer supports the full MiniMessage syntax used by the MiniMOTD plugin:

| Tag | Example | Result |
|-----|---------|--------|
| Named Colors | `<blue>`, `<dark_red>`, `<gold>` | Colored text |
| Formatting | `<bold>`, `<italic>`, `<underlined>`, `<strikethrough>` | Styled text |
| Gradient | `<gradient:blue:red>text</gradient>` | Smooth color transition |
| Rainbow | `<rainbow>text</rainbow>` | Full-spectrum cycling |

---

### 🔢 59-Character Counter
Each MOTD line includes a **live character counter** that:
- Counts only visible characters (MiniMessage tags excluded)
- Highlights the counter in red when the 59-character limit is exceeded
- Prevents ugly text wrapping in the Minecraft client

---

### ⚙️ Smart Config Parser
Paste your entire `minimotd.conf` directly — the tool:
- Automatically locates and parses the `motds=[ ... ]` block
- Ignores comments and unrelated config keys
- Extracts every valid MOTD entry for preview

---

### 🎲 Random Sample Generator
Click **"Generate Sample"** for a randomized MOTD using colors, gradients, rainbows, and formatting tags — great for inspiration or quick testing.

---

### 📋 Symbol & Emoji Library
A tabbed library of **Minecraft-compatible symbols, emojis, and emoticons**.  
Click any entry to copy it to your clipboard instantly.

---

### 📄 Raw Text & Copy
Every preview includes:
- The raw MiniMessage string for `line1` and `line2`
- Dedicated **Copy** buttons with visual confirmation feedback
- Ready-to-paste output for your config file

---

### 🛂 Placeholder Simulation
Detects and replaces `<online_players>` and `<max_players>` placeholders with values from the input fields, so you can see exactly how dynamic MOTDs will look in-game.

---

### ⚡ Lightweight & Framework-Free
Built with **vanilla HTML, Tailwind CSS (CDN), and JavaScript**:
- Zero dependencies
- No `npm install`
- No build step
- Works offline

---

## 🗂️ Project Structure

```
MiniMOTD Generator/
├── index.html               # Main application entry point
├── assets/
│   ├── styles/
│   │   └── main.css         # Custom component styles
│   └── scripts/
│       └── main.js          # All application logic
├── LICENSE
└── README.md
```

---

## ⚙️ How to Use

1. **Get the files**  
   Clone the repo or download the ZIP:
   ```
   git clone https://github.com/APonder-Dev/MiniMOTD-Generator.git
   ```

2. **Open**  
   Open `index.html` in any modern browser (Chrome, Firefox, Edge).  
   No web server required — runs entirely in the browser.

3. **Edit**  
   Paste your `minimotd.conf` into the **Configuration** panel, or write MOTDs manually. The parser finds the `motds=[ ... ]` block automatically.

4. **Preview**  
   Click **Generate Preview**. All parsed MOTDs render instantly in the server list simulation on the right.

5. **Copy**  
   Click the **Copy** button beneath any preview to grab the raw MiniMessage string and paste it straight into your config.

---

## 🧱 Technical Details

### MiniMessage Parser
The core of the tool — a **stack-based parser** that:
- Handles nested and inherited tags (`<blue><bold>text</bold></blue>`)
- Manages style unwinding on closing tags
- Generates HTML spans for accurate in-browser rendering
- Counts only visible characters for the per-line limit

### Config Parser
A **regex-based parser** that extracts `motds=[ ... ]` blocks from raw `.conf` files, supporting escaped quotes and multi-entry configs.

### Clipboard API
Uses the modern `navigator.clipboard` API with a `document.execCommand` fallback for non-HTTPS or older browser environments.

---

## ❤️ Support

If **MiniMOTD Generator** saves you time, drop a ⭐ on the repo, report any bugs 🪲, or suggest improvements 💡!

---

## 📜 License

Released under the **MIT License**. See [LICENSE](./LICENSE) for details.

---

© 2025 — **MiniMOTD Generator** | Built by [APonder.dev](https://aponder.dev)
