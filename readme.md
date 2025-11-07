# Ⓜ️ MiniMOTD Generator

A modern, responsive web application for generating and previewing **Minecraft MiniMessage MOTDs**.

Built for **server administrators** who want to design and test their MOTDs in a live, in-browser preview before deploying them to their server.

This tool provides a crucial **“what you see is what you get” (WYSIWYG)** editor that dramatically speeds up the MOTD design process. It eliminates the guesswork and the need for constant server restarts to test minor visual changes. By getting instant, accurate visual feedback, you can craft the perfect, professional-looking MOTD for your server.

---

## ✨ Features

### 🖥️ Live Server List Preview
See your MOTD render instantly in a **realistic, dark-mode Minecraft server list**.  
The preview accurately mimics the in-game server browser, complete with:
- Default server icon  
- Live-updating player count  
- Dynamic rendering as you type

---

### 🎨 Advanced MiniMessage Parsing
The renderer supports and accurately parses MiniMessage syntax, including:

- **Named Colors:** All standard Minecraft colors (e.g., `<blue>`, `<dark_red>`, `<gold>`)  
- **Formatting:** Styles like `<bold>`, `<italic>`, `<underlined>`, and `<strikethrough>`  
- **Gradients:** Smooth multi-color transitions via `<gradient:blue:red>`  
- **Rainbows:** Full-spectrum dynamic color cycling with `<rainbow>`

---

### 🔢 59-Character Counter
Each MOTD line features a **live character counter (xx/59)** that:
- Accurately counts only visible characters, ignoring MiniMessage tags  
- Warns you with a red counter when a line exceeds 59 visible characters  
- Prevents ugly text wrapping or truncation in the Minecraft client

---

### ⚙️ Smart Config File Parsing
Paste your entire `minimotd.conf` file directly — the tool automatically:
- Locates and parses the `motds=[ ... ]` block  
- Ignores all comments and unrelated configuration settings  
- Extracts only valid MOTDs for previewing

---

### 🎲 Random Sample Generator
Stuck for inspiration?  
Click **“Generate Sample”** to load a new randomized MOTD config!  
Useful for:
- Exploring tag combinations  
- Testing color and gradient effects  
- Quickly prototyping new ideas

---

### 📋 Click-to-Copy Library
A tabbed library of **Minecraft-compatible symbols, emojis, and emoticons** lets you:
- Browse commonly used symbols  
- Click any entry to instantly copy it to your clipboard  
- Speed up your creative workflow

---

### 📄 Raw Text View & Copy
Each rendered MOTD preview includes:
- A **raw MiniMessage string** for both `line1` and `line2`  
- Dedicated **“Copy” buttons** to instantly grab your finalized text  
- Ready-to-paste output for your config file

---

### ⚡ Lightweight & Framework-Free
Built with **vanilla HTML, Tailwind CSS (via CDN), and JavaScript**, meaning:
- No dependencies  
- No `npm install`  
- No build step  
- Instant load and offline functionality

---

### 📱 Fully Responsive
The UI is **mobile-first and adaptive**, so you can:
- Edit and test MOTDs on desktop, tablet, or mobile  
- Enjoy a consistent, accessible design everywhere

---

### 🛂 Placeholder Simulation
Automatically detects and replaces placeholders:
- `<online_players>` and `<max_players>`  
- Values are pulled from user-provided input fields  
- Perfect for testing dynamic MOTDs in real time

---

## 🗂️ Folder Structure

The project is intentionally simple and self-contained.

```
modern-portfolio-template-pro/
├── index.html               # Public demo build (safe for GitHub Pages)
│   └── assets/
│       ├── styles/main.css
│       └── scripts/main.js
├── LICENSE.txt               # Proprietary commercial license
└── README.md                 # This file
```

---

## ⚙️ How to Use

1. **Download**  
   - Clone the repository or download the ZIP containing all files:
     - `index.html`
     - `README.md`
     - `LICENSE`
     - `assets/` folder

2. **Check Structure**  
   Ensure your directory layout matches the example above.  
   The `index.html` file **must** be in the same root directory as the `assets/` folder.

3. **Open**  
   Open `index.html` in any modern web browser (Chrome, Firefox, Edge, etc.).  
   _No web server required_ — the app runs entirely in your browser.

4. **Edit**  
   - Paste your full `minimotd.conf` file into the **Configuration** text area.  
   - The parser automatically finds the `motds=[ ... ]` block.  
   - Or write new MOTDs manually and use the **Generate Sample** feature.

5. **Preview**  
   Click **Generate Preview**.  
   The right-hand preview panel instantly updates, showing all parsed MOTDs exactly as they’ll appear in Minecraft.

6. **Copy**  
   When you’re happy with a design, click the **Copy** button below each preview.  
   Paste the MiniMessage string directly into your server’s configuration file.

---

## 🧱 Technical Details

### 🪶 Tailwind CSS (CDN)
All styling uses Tailwind’s **utility-first classes** directly in `index.html`.  
Loaded from the **official Tailwind CDN**, keeping the project minimal and dependency-free.

### 🧩 Vanilla JavaScript
All logic lives in `assets/scripts/main.js`, written in **plain ES6+ JavaScript**:
- Fast performance  
- No libraries or frameworks  
- Easy to read, edit, and extend

### 🧠 Config Parser
A lightweight **regex-based parser**:
- Extracts only the `motds=[ ... ]` block  
- Ignores comments (`# ...`) and unrelated keys  
- Robust enough for full `minimotd.conf` pastes

### 💡 MiniMessage Parser
The project’s core: a custom **stack-based MiniMessage parser** that:
- Handles nested tags like `<blue><bold>text</bold></blue>`  
- Manages style inheritance and closing  
- Generates HTML render trees for live previews  
- Accurately counts visible characters for per-line limits

---

## ❤️ Support This Project

If you find **MiniMOTD Generator** helpful, please consider supporting its continued development and sharing it with other Minecraft server owners.
Star the repo ⭐, report bugs 🪲, or contribute ideas 💡!

---

## 📜 License

This project is open-source and released under the **MIT License**.  
See the [LICENSE](./LICENSE) file for details.

---

© 2025 — **MiniMOTD Generator**  
Crafted with ❤️ for Minecraft server admins.