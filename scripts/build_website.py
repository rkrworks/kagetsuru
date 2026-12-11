#!/usr/bin/env python3
"""
Builds all 14 static pages for the KAGETSURU: Oath of the Last Sun website.
Every image uses authentic live-captured screenshots or sprites from game/assets.
"""
import os
import shutil

PUB = "website/public"
os.makedirs(f"{PUB}/media", exist_ok=True)
shutil.copyfile("game/assets/portraits/portraits.png", f"{PUB}/media/portraits.png")


def page_shell(slug, title, body_html):
    nav = [
        ("/", "Home"),
        ("/play", "Play Online"),
        ("/overview", "Overview"),
        ("/story", "Story"),
        ("/world", "World"),
        ("/characters", "Characters"),
        ("/gameplay", "Gameplay"),
        ("/media", "Media"),
        ("/saves", "Saves"),
        ("/controls", "Controls"),
        ("/download", "Download"),
    ]
    nav_html = "\n".join(
        f'<a href="{href}" class="{"nav-cta" if href=="/download" else ("active" if href==slug else "")}">{lbl}</a>'
        for href, lbl in nav
    )
    footer_links = [
        ("/requirements", "System Requirements"),
        ("/updates", "Updates"),
        ("/credits", "Credits"),
        ("/support", "Support"),
        ("/saves", "Save Export/Import"),
        ("/controls", "Controls"),
        ("/download", "Downloads"),
    ]
    fl_html = "\n".join(f'<a href="{h}">{l}</a>' for h, l in footer_links)

    return f"""<!DOCTYPE html>
<html lang="en" data-type="software">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="page-type" content="software" />
  <meta name="site-kind" content="gaming" />
  <title>{title} — KAGETSURU: Oath of the Last Sun</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <a href="/" class="brand">KAGE<span>TSURU</span></a>
      <button class="menu-toggle" aria-label="Toggle Navigation">Menu</button>
      <nav class="nav-links">
        {nav_html}
      </nav>
    </div>
  </header>
  <main>
    {body_html}
  </main>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand">KAGE<span>TSURU</span>: OATH OF THE LAST SUN</div>
          <p class="footer-note">Original 2D Samurai Dark-Fantasy Action RPG. All artwork, music, and screenshots generated in-engine.</p>
        </div>
        <div class="footer-links">
          {fl_html}
        </div>
      </div>
    </div>
  </footer>
  <script src="/app.js"></script>
</body>
</html>
"""


PAGES = {}

PAGES["index.html"] = ("/", "Home", """
<section class="hero">
  <img src="/media/shot_title.png" alt="Kagetsuru Title Key Art" class="hero-bg" />
  <div class="hero-scrim"></div>
  <div class="container hero-content" data-enter>
    <div class="eyebrow">2D Samurai Dark-Fantasy Action RPG</div>
    <h1>KAGETSURU</h1>
    <p class="tagline">When the sun forgets the living, the dead remember every oath.</p>
    <p class="hero-lead">Step into the shattered Kurogane Shogunate as Kagenori, a masked ash-samurai carrying the cursed katana Hoshikiri across nine interconnected regions, six multi-phase bosses, and twelve voiced-pace 2D cinematics.</p>
    <div class="btn-row">
      <a href="/play" class="btn btn-primary">Play in Browser</a>
      <a href="/download" class="btn btn-secondary">Download Native</a>
      <a href="/world" class="btn btn-secondary">Explore Nine Realms</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="sec-head">
      <h2>Three Pillars of the Pilgrimage</h2>
      <p>Built on precision 2D swordsmanship, reactive Japanese dark-fantasy atmosphere, and portable player-owned saves.</p>
    </div>
    <div class="grid-3">
      <div class="card">
        <h3>Steel &amp; Deflection</h3>
        <p>Chain 3-hit katana combos, charge Crimson Draw finishers, pogo off spikes and blades, and deflect enemy strikes with sparks and stagger.</p>
      </div>
      <div class="card">
        <h3>Nine Interconnected Regions</h3>
        <p>Traverse The Ashen Village, Crimson Bamboo Expanse, Sunken Shrine, Snowbound Pass, Thousand Lantern City, and Palace of the Last Sun.</p>
      </div>
      <div class="card">
        <h3>Fair Difficulty &amp; Portable Saves</h3>
        <p>Play in Story, Normal, or Veteran mode with accessibility sliders, Boss Practice, and offline JSON save export/import across installations.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="sec-head">
      <h2>Live Engine Captures</h2>
      <p>Captured directly from the native C++17 SDL2 renderer with 4K-width parallax backdrops and dynamic lighting.</p>
    </div>
    <div class="grid-2">
      <a href="/media" class="media-frame"><img src="/media/shot_boss1.png" alt="The Ashen Village Gameplay" /></a>
      <a href="/media" class="media-frame"><img src="/media/shot_lanterns.png" alt="Crimson Bamboo Expanse Arena" /></a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="sec-head">
      <h2>Cast &amp; Target Hardware</h2>
      <p>Engineered for smooth 30–60 FPS performance on integrated Intel Iris Xe-class graphics with 8 GB RAM.</p>
    </div>
    <div class="grid-3">
      <div class="card">
        <h3>Kagenori &amp; Hotaru</h3>
        <p>An amnesiac ash-samurai and a blind lantern-bearer whose cold-blue flame preserves the forgotten names of the fallen.</p>
      </div>
      <div class="card">
        <h3>Tadashi &amp; Miko Ren</h3>
        <p>A disgraced Crane samurai and a haunted shrine keeper whose side quests uncover the truth of the Night of the Severed Eclipse.</p>
      </div>
      <div class="card">
        <h3>Lightweight C++17 Engine</h3>
        <p>Zero 3D overhead, frustum-culled tilemaps, 720p/1080p/1440p/4K scaling, and configurable graphics presets.</p>
      </div>
    </div>
  </div>
</section>
""")

PAGES["overview.html"] = ("/overview", "Game Overview", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Game Overview</div>
  <h1>A 14-Hour Samurai Dark-Fantasy Odyssey</h1>
  <p>10–11 hours of main campaign across nine regions plus 3–4 hours of side quests, secret chambers, lore archives, and boss duels.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>Complete 2D Action RPG</h3><p>Explore seamlessly connected regions with hidden breakable walls, Hokora shrine checkpoints, reflective pools, and optional shortcuts.</p></div>
  <div class="card"><h3>Twelve Major Cinematics</h3><p>Framed 2D letterbox sequences featuring animated portraits, silence beats, weather shifts, and a permanent Story Archive for replaying scenes.</p></div>
  <div class="card"><h3>Six Distinct Bosses</h3><p>Face Oni-Kabuto Warden, Kitsune-no-Kage, Iron Shogunate Golem, Yuki-no-Kenshi, Lord Akatsuki, and Kurogane Munetaka—plus Boss Practice mode.</p></div>
  <div class="card"><h3>Meaningful Progression</h3><p>Reforge Hoshikiri at ancient forges, equip 6 Talismans, unlock Air Dash, Spirit Wave, and Veil Dive, and complete 6 character quests.</p></div>
</div></section>
""")

PAGES["story.html"] = ("/story", "Story", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Spoiler-Free Introduction</div>
  <h1>The Night of the Severed Eclipse</h1>
  <p>Twelve winters ago, the First Shogun struck the Solar Bell out of season to halt a fatal plague. Death ceased—and with it, release.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>A Kingdom Between Life and Memory</h3><p>The fallen linger at forgotten shrines as hollow echoes while the living lose every memory of the names they once loved.</p></div>
  <div class="card"><h3>The Burden of the Ash Mask</h3><p>Kagenori wakes amid the ashes of his village with six Solar Seals missing and a single oath: return the seals to restore the Shogunate.</p></div>
  <div class="card"><h3>Themes Without Easy Answers</h3><p>Every region forces you to weigh honor against truth, loyalty against justice, and whether preserving peace justifies preserving a lie.</p></div>
  <div class="card"><h3>Six Character Arcs &amp; Secrets</h3><p>Discover 12 carved stone steles and uncover 3 deep world secrets that reshape everything you thought you knew before the final duel.</p></div>
</div></section>
""")

PAGES["world.html"] = ("/world", "World & Regions", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Interconnected World</div>
  <h1>Nine Regions of Aokigahara</h1>
  <p>Each region pairs custom 4K-width parallax architecture with unique hazards, music, NPCs, secret passages, and Hokora shrines.</p>
</div></section>
<section class="section"><div class="container grid-3">
  <div class="card"><h3>1. The Ashen Village</h3><p>Charred torii gates, drifting embers, reflective pools, and Hotaru's starting camp.</p></div>
  <div class="card"><h3>2. Crimson Bamboo Expanse</h3><p>Mist-veiled scarlet bamboo stalks patrolled by archers, masked assassins, and Oni-Kabuto Warden.</p></div>
  <div class="card"><h3>3. The Sunken Shrine</h3><p>Submerged jade masonry, spirit lotuses, Miko Ren's sanctum, and Kitsune-no-Kage.</p></div>
  <div class="card"><h3>4. The Shattered Shogunate</h3><p>Vertical wall-jump towers, hidden armory vault, katana forge, and Iron Shogunate Golem.</p></div>
  <div class="card"><h3>5. The Snowbound Pass</h3><p>Moonlit alpine ridges, drifting snow, the Mountain Hermit, and Yuki-no-Kenshi.</p></div>
  <div class="card"><h3>6. Thousand Lantern City</h3><p>Warm orange lanterns suspended over dark canals, corrupted rooftops, and Lord Akatsuki.</p></div>
  <div class="card"><h3>7. Blood-Moon Battlefield</h3><p>A thousand rusted blades planted beneath a crimson moon—site of Tadashi's last stand.</p></div>
  <div class="card"><h3>8. Realm Beneath the Veil</h3><p>Inverted spirit gates, cold-blue wisps, and the hidden vault of the Seventh Seal.</p></div>
  <div class="card"><h3>9. Palace of the Last Sun</h3><p>Gold-and-obsidian ceremonial hall beneath a fractured eclipse, housing Kurogane Munetaka.</p></div>
</div></section>
""")

PAGES["characters.html"] = ("/characters", "Characters", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Dramatis Personae</div>
  <h1>Souls Bound by the Eclipse</h1>
  <p>Companions, disgraced warriors, shrine keepers, and rivals whose motives evolve as buried truths surface.</p>
</div></section>
<section class="section"><div class="container grid-3">
  <div class="card">
    <div class="portrait-box"><img src="/media/portraits.png" alt="Kagenori" class="portrait-strip" style="transform:translateX(0px)" /></div>
    <h3>Kagenori</h3><p>Masked ash-samurai wielding Hoshikiri. Drawn by oath toward the Palace of the Last Sun.</p>
  </div>
  <div class="card">
    <div class="portrait-box"><img src="/media/portraits.png" alt="Hotaru" class="portrait-strip" style="transform:translateX(-96px)" /></div>
    <h3>Hotaru</h3><p>Blind lantern-bearer whose cold-blue flame holds the names forgotten by the living.</p>
  </div>
  <div class="card">
    <div class="portrait-box"><img src="/media/portraits.png" alt="Tadashi" class="portrait-strip" style="transform:translateX(-192px)" /></div>
    <h3>Tadashi</h3><p>Disgraced former samurai of the Iron Crane seeking atonement for abandoning his post.</p>
  </div>
  <div class="card">
    <div class="portrait-box"><img src="/media/portraits.png" alt="Miko Ren" class="portrait-strip" style="transform:translateX(-288px)" /></div>
    <h3>Miko Ren</h3><p>Keeper of the Sunken Shrine carrying a secret tied to the night the Bell shattered.</p>
  </div>
  <div class="card">
    <div class="portrait-box"><img src="/media/portraits.png" alt="Lord Akatsuki" class="portrait-strip" style="transform:translateX(-384px)" /></div>
    <h3>Lord Akatsuki</h3><p>Commander of the Crimson Bamboo Clan who fights to stop the Solar Seals from burning the city.</p>
  </div>
  <div class="card">
    <div class="portrait-box"><img src="/media/portraits.png" alt="Kurogane Munetaka" class="portrait-strip" style="transform:translateX(-480px)" /></div>
    <h3>Kurogane Munetaka</h3><p>The Undying Shogun guarding an eternal peace built upon a kingdom-wide lie.</p>
  </div>
</div></section>
""")

PAGES["gameplay.html"] = ("/gameplay", "Gameplay", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Combat &amp; Difficulty</div>
  <h1>Precision Swordsmanship Without Unfair Friction</h1>
  <p>Responsive 60 Hz physics, input buffering, deflection sparks, stagger executions, and three balanced difficulty modes.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>Katana Mastery</h3><ul><li>3-hit combo chain with escalating arcs &amp; hit-stop</li><li>Hold Attack to unleash Charged Crimson Draw</li><li>Up-slash &amp; aerial Down-slash pogo off spikes and foes</li><li>Perfect Deflection (L) parries strikes and builds stagger</li></ul></div>
  <div class="card"><h3>Spirit &amp; Movement</h3><ul><li>Coyote time, jump buffering &amp; wall-slide kick</li><li>Flash-step Dash &amp; unlockable Air Dash</li><li>Spirit Wave, Veil Dive &amp; Quick Gale Whirlwind</li><li>Flask &amp; Spirit Healing with 6 equippable Talismans</li></ul></div>
  <div class="card"><h3>Story, Normal &amp; Veteran</h3><ul><li><strong>Story Mode:</strong> 50% incoming damage, extra flasks, calm AI, widened parry window</li><li><strong>Normal Mode:</strong> Balanced default combat &amp; fair boss windows</li><li><strong>Veteran Mode:</strong> Faster boss cadence &amp; sharper recovery</li></ul></div>
  <div class="card"><h3>Boss Practice &amp; Accessibility</h3><ul><li>Practice any boss directly from the Main Menu</li><li>Independent sliders for damage %, aggression, flash intensity &amp; screen shake</li><li>Combat Timing Assist widens deflection windows</li></ul></div>
</div></section>
""")

PAGES["media.html"] = ("/media", "Screenshots & Media", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Authentic Captures</div>
  <h1>Screenshots from the Live Engine</h1>
  <p>Every frame below was captured directly from the running C++17 SDL2 build.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="media-frame"><img src="/media/shot_title.png" alt="Kagetsuru Title Screen" /></div>
  <div class="media-frame"><img src="/media/shot_boss1.png" alt="The Ashen Village Exploration" /></div>
  <div class="media-frame"><img src="/media/shot_lanterns.png" alt="Oni-Kabuto Warden Boss Encounter" /></div>
  <div class="media-frame"><img src="/media/shot_palace.png" alt="Thousand Lantern City Cinematic" /></div>
</div></section>
""")

PAGES["download.html"] = ("/download", "Download", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Release v2.0.0</div>
  <h1>Download KAGETSURU</h1>
  <p>Native Linux x86_64 binary and complete reproducible C++17 source archive.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card">
    <h3>Linux x86_64 Binary (7.3 MB)</h3>
    <p>Includes the compiled <code>kagetsuru</code> binary, all sprite sheets, 4K backgrounds, and 27 WAV audio files.</p>
    <br /><a href="/downloads/kagetsuru-linux-x86_64.tar.gz" class="btn btn-primary" download>Download .tar.gz</a>
    <ul><li>Extract: <code>tar -xzf kagetsuru-linux-x86_64.tar.gz</code></li><li>Run: <code>./run.sh</code> (requires <code>libSDL2-2.0.so.0</code> &amp; <code>libSDL2_image-2.0.so.0</code>)</li></ul>
  </div>
  <div class="card">
    <h3>Full Source &amp; Build Kit (7.2 MB)</h3>
    <p>Complete C++17 source code, PyCairo/NumPy asset generators, tests, documentation, and Makefile for Linux or Windows (MSYS2/MinGW).</p>
    <br /><a href="/downloads/kagetsuru-source-v2.0.0.zip" class="btn btn-secondary" download>Download Source .zip</a>
    <ul><li>Linux build: <code>./scripts/build.sh &amp;&amp; ./build/kagetsuru</code></li><li>Tests: <code>make test</code></li></ul>
  </div>
  <div class="card">
    <h3>Browser Edition &amp; Windows Status</h3>
    <p>You can now <a href="/play">play KAGETSURU directly in your browser</a> via the HTML5 Canvas 2D + Web Audio edition (reusing the game's sprite sheets, 4K backgrounds, WAV audio, and portable FNV-1a JSON save format). Emscripten (<code>emcc</code>) is not installed on the build host to compile the <code>dlopen</code>-based C++ SDL2 binary directly to WebAssembly, and MinGW is not installed for a precompiled <code>.exe</code>.</p>
  </div>
  <div class="card">
    <h3>Verify Your Save Anytime</h3>
    <p>Your progress belongs to you locally. Use the <a href="/saves" style="color:var(--gold);text-decoration:underline;">Save Inspector</a> to validate portable JSON saves without uploading them.</p>
  </div>
</div></section>
""")

PAGES["saves.html"] = ("/saves", "Portable Save System", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Player-Owned Progress</div>
  <h1>Portable JSON Save Export &amp; Import</h1>
  <p>Export versioned JSON saves with FNV-1a corruption protection, automatic <code>.bak</code> backups, and schema migration.</p>
</div></section>
<section class="section"><div class="container">
  <div class="grid-2">
    <div class="card">
      <h3>How Export &amp; Import Works</h3>
      <ul>
        <li>In-game, open <strong>Save Management</strong> and press <kbd>E</kbd> to export <code>kagetsuru_slotN.json</code> to your local user-data directory (<code>~/.local/share/kagetsuru/exports/</code>).</li>
        <li>Copy that JSON file to any machine, place it at <code>~/.local/share/kagetsuru/kagetsuru_import.json</code>, and press <kbd>I</kbd>.</li>
        <li>The engine validates the schema &amp; checksum, previews your progress, backs up the existing slot to <code>.bak</code>, and asks for confirmation.</li>
      </ul>
    </div>
    <div class="card">
      <h3>Corruption &amp; Migration Protection</h3>
      <ul>
        <li>Every save stores <code>schemaVersion</code>, <code>gameVersion</code>, <code>timestamp</code>, and an FNV-1a payload checksum.</li>
        <li>Corrupted or tampered files are rejected automatically; primary writes fall back to <code>.bak</code> if damaged.</li>
        <li>Private saves are never uploaded automatically to any server.</li>
      </ul>
    </div>
  </div>
  <div class="validator-box">
    <h3>Client-Side Portable Save Inspector</h3>
    <p style="color:var(--muted);margin:8px 0 14px;">Select an exported <code>.json</code> save file from your device to verify its checksum and preview progress locally in your browser.</p>
    <input type="file" id="save-file-input" accept=".json" />
    <div id="save-validator-output" class="validator-out">Waiting for a KAGETSURU JSON save file...</div>
  </div>
</div></section>
""")

PAGES["controls.html"] = ("/controls", "Controls", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Input Configuration</div>
  <h1>Default Keyboard Controls</h1>
  <p>Every action is fully remappable in-game with conflict detection, input buffering, and persistent saving.</p>
</div></section>
<section class="section"><div class="container table-wrap">
  <table>
    <thead><tr><th>Action</th><th>Default Key</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Move Left / Right</td><td><kbd>A</kbd> / <kbd>D</kbd> or <kbd>Left</kbd> / <kbd>Right</kbd></td><td>Responsive acceleration &amp; air control</td></tr>
      <tr><td>Look Up / Down</td><td><kbd>W</kbd> / <kbd>S</kbd> or <kbd>Up</kbd> / <kbd>Down</kbd></td><td>Aim Up-slash, Down-pogo, or Veil Dive</td></tr>
      <tr><td>Jump / Wall-Kick</td><td><kbd>Space</kbd></td><td>Variable height &amp; coyote time</td></tr>
      <tr><td>Katana Attack</td><td><kbd>J</kbd></td><td>Tap for 3-hit combo; hold for Charged Draw</td></tr>
      <tr><td>Dash / Air Dash</td><td><kbd>K</kbd> or <kbd>Shift</kbd></td><td>Invulnerable flash-step</td></tr>
      <tr><td>Deflect / Parry</td><td><kbd>L</kbd></td><td>Parry strikes for golden sparks &amp; stagger</td></tr>
      <tr><td>Spirit Technique</td><td><kbd>U</kbd></td><td>Spirit Wave or Down+U Veil Dive</td></tr>
      <tr><td>Quick Technique</td><td><kbd>Q</kbd></td><td>Gale Whirlwind burst</td></tr>
      <tr><td>Heal / Focus</td><td><kbd>H</kbd></td><td>Consume flask or Spirit to restore health</td></tr>
      <tr><td>Interact</td><td><kbd>E</kbd></td><td>Hokora shrines, NPCs, lore steles, forges</td></tr>
      <tr><td>Inventory / Map / Pause</td><td><kbd>Tab</kbd> / <kbd>M</kbd> / <kbd>Esc</kbd></td><td>Pause opens full sub-menus &amp; settings</td></tr>
    </tbody>
  </table>
</div></section>
""")

PAGES["requirements.html"] = ("/requirements", "System Requirements", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Hardware &amp; Optimization</div>
  <h1>Intel Iris Xe Performance Targets</h1>
  <p>Engineered to run smoothly on integrated graphics without dedicated VRAM or 3D rendering pipelines.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>Minimum (720p Low/Med — 30+ FPS)</h3><ul><li>OS: Linux x86_64 (X11/Wayland) or Windows via source build</li><li>CPU: Dual-Core 2.0 GHz+</li><li>GPU: Intel Iris Xe / UHD Integrated Graphics</li><li>RAM: 8 GB System RAM</li><li>Storage: 40 MB free disk space</li></ul></div>
  <div class="card"><h3>Recommended (1080p High — 60 FPS)</h3><ul><li>CPU: Quad-Core 2.4 GHz+</li><li>GPU: Intel Iris Xe or any OpenGL/SDL2 2D accelerator</li><li>RAM: 8 GB System RAM</li><li>Audio: Standard PCM output device</li><li>Press <kbd>O</kbd> in Settings for instant Auto-Optimize</li></ul></div>
</div></section>
""")

PAGES["updates.html"] = ("/updates", "Updates & Changelog", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Release Notes</div>
  <h1>Version 2.0.0 — Oath of the Last Sun</h1>
  <p>Complete transformation from prototype to a full 9-region Japanese dark-fantasy 2D action RPG.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>v2.0.0 Highlights</h3><ul><li>New Japanese dark-fantasy universe, 9 regions, 12 cutscenes, 6 side quests, 12 lore entries</li><li>6 multi-phase bosses + Boss Practice mode + Deflect/Parry &amp; Charged Draw combat</li><li>Portable JSON Save Export/Import with FNV-1a checksum &amp; .bak recovery</li><li>Full Settings, Accessibility, Difficulty modes, and Keyboard Remapping</li></ul></div>
  <div class="card"><h3>Automated Verification</h3><ul><li>Compiled with <code>-std=c++17 -O2 -Wall -Wextra -Werror</code></li><li>5/5 automated C++ engine &amp; save tests passing</li><li>20 PNG texture atlases &amp; 27 WAV audio tracks verified at runtime</li></ul></div>
</div></section>
""")

PAGES["credits.html"] = ("/credits", "Credits", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Studio &amp; Licenses</div>
  <h1>Credits &amp; Asset Attribution</h1>
  <p>Original creative work produced specifically for KAGETSURU: Oath of the Last Sun.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>Production</h3><p>Engine Architecture, Narrative Bible, 2D Vector Sprite Sheets, 4K Biome Backdrops, Hirajoshi/Taiko Audio Suite, and Official Website created as an integrated studio release.</p></div>
  <div class="card"><h3>Technology &amp; Licenses</h3><ul><li>Runtime Windowing/2D/Audio: SDL2 &amp; SDL2_image (zlib license, dynamically loaded)</li><li>Asset Generation: Python PyCairo &amp; NumPy pipelines</li><li>All game code, artwork, writing, and audio are original IP</li></ul></div>
</div></section>
""")

PAGES["support.html"] = ("/support", "Support", """
<section class="page-hero"><div class="container" data-enter>
  <div class="eyebrow">Troubleshooting</div>
  <h1>Support &amp; FAQ</h1>
  <p>Solutions for common runtime library, display, audio, and save recovery questions.</p>
</div></section>
<section class="section"><div class="container grid-2">
  <div class="card"><h3>SDL2 Runtime Libraries</h3><p>If Linux reports missing <code>libSDL2-2.0.so.0</code> or <code>libSDL2_image-2.0.so.0</code>, install <code>SDL2</code> and <code>SDL2_image</code> from your distro package manager (no <code>-devel</code> headers needed to run).</p></div>
  <div class="card"><h3>Low FPS on Integrated Graphics</h3><p>Open <strong>Settings</strong> and press <kbd>O</kbd> to Auto-Optimize, or switch Preset to <strong>Low</strong>/<strong>Medium</strong> at 1280×720.</p></div>
  <div class="card"><h3>Corrupted Save Recovery</h3><p>Every slot automatically keeps a <code>.bak</code> copy. If a primary save fails checksum validation, the engine transparently loads the <code>.bak</code> file.</p></div>
  <div class="card"><h3>Reset Controls</h3><p>Inside <strong>Settings → Keyboard Remapping</strong>, press <kbd>R</kbd> to restore default bindings immediately.</p></div>
</div></section>
""")

for fname, (slug, title, body) in PAGES.items():
    with open(f"{PUB}/{fname}", "w", encoding="utf-8") as f:
        f.write(page_shell(slug, title, body))

print(f"Built {len(PAGES)} website pages in {PUB}/")
