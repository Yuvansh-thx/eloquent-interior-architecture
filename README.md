# ELOQUENT — Interior Architecture & Spatial Design

<p align="center">
  <img src="docs/demo/walkthrough.gif" alt="Eloquent Architectural Walkthrough Preview" width="100%" style="border-radius: 8px; box-shadow: 0 12px 30px rgba(0,0,0,0.5);">
</p>

<p align="center">
  <strong>A luxury architectural residence unfolding in one continuous cinematic take.</strong><br>
  Discover contemporary living spaces, bespoke materiality, atmospheric lighting transitions, and timeless spatial design.
</p>

<p align="center">
  <a href="https://eloquent-interior-architecture.vercel.app"><strong>🌐 Experience Live Website (Vercel)</strong></a>
</p>

<p align="center">
  <a href="https://eloquent-interior-architecture.vercel.app">Live Demo</a> •
  <a href="#-live-walkthrough-video">Watch Video</a> •
  <a href="#-visual-tour--screenshots">Screenshots</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-keyboard-shortcuts">Shortcuts</a> •
  <a href="#-architecture--tech-stack">Tech Stack</a>
</p>

---

## 📽 Live Walkthrough Video

Experience the full interactive residence walkthrough with atmospheric lighting shifts, room teleportation, and spatial blueprint navigation:

> [!TIP]
> 🎬 **Download or view the HD walkthrough video:**  
> **[▶ Download / Watch High-Definition Video (docs/demo/walkthrough.mp4)](docs/demo/walkthrough.mp4)**  
> _(Also available in [assets/walkthrough_live.mp4](assets/walkthrough_live.mp4))_

<p align="center">
  <video src="docs/demo/walkthrough.mp4" controls width="100%" poster="docs/screenshots/01_hero_entrance.jpg" style="border-radius: 8px; max-width: 900px;">
    Your browser does not support the video tag. <a href="docs/demo/walkthrough.mp4">Click here to download and view the walkthrough video</a>.
  </video>
</p>

---

## 📸 Visual Tour & Screenshots

### 1. The Entrance & Primary Living Areas

|                                             **00 — Hero Entrance**                                             |                                            **01 — The Living Space**                                             |
| :------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/01_hero_entrance.jpg" alt="Hero Entrance" width="100%" style="border-radius: 6px;"> | <img src="docs/screenshots/02_living_space.jpg" alt="The Living Space" width="100%" style="border-radius: 6px;"> |
|                            _Monolithic architectural typography and coordinate HUD_                            |                          _Wassily armchairs, honed Roman travertine, and alpaca bouclé_                          |

|                                            **02 — The Dining Room**                                            |                                             **04 — Primary Suite**                                             |
| :------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/03_dining_room.jpg" alt="The Dining Room" width="100%" style="border-radius: 6px;"> | <img src="docs/screenshots/04_primary_suite.jpg" alt="Primary Suite" width="100%" style="border-radius: 6px;"> |
|                      _French white oak trestle table & suspended linear brass luminaire_                       |                      _Low-slung Japanese Hinoki cypress bed with concealed ambient glow_                       |

---

### 2. Private Sanctuaries & Panoramic Vista

|                                            **05 — The Garden Room**                                            |                                          **06 — The Bath**                                           |
| :------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/05_garden_room.jpg" alt="The Garden Room" width="100%" style="border-radius: 6px;"> | <img src="docs/screenshots/06_the_bath.jpg" alt="The Bath" width="100%" style="border-radius: 6px;"> |
|                      _Floor-to-ceiling glass portal, Japanese maple, & fractured basalt_                       |                  _Hand-carved limestone vanity & freestanding composite resin tub_                   |

|                                           **07 — The Grand View**                                            |                                                  **Spatial Directory & Blueprint Drawer**                                                  |
| :----------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/07_grand_view.jpg" alt="The Grand View" width="100%" style="border-radius: 6px;"> | <img src="docs/screenshots/10_spatial_directory_blueprint.jpg" alt="Spatial Directory Blueprint" width="100%" style="border-radius: 6px;"> |
|                     _180° curved glass facade framing coastal pine headlands and ocean_                      |                                 _Architectural blueprint schematic with live room beacons & teleportation_                                 |

---

### 3. Atmospheric Lighting Modulation (Day • Dusk • Night)

|                                            **Dusk Atmosphere (Golden Hour)**                                            |                                           **Night Atmosphere (Nocturnal Mood)**                                           |
| :---------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/08_dusk_ambiance.jpg" alt="Dusk Lighting Ambiance" width="100%" style="border-radius: 6px;"> | <img src="docs/screenshots/09_night_ambiance.jpg" alt="Night Lighting Ambiance" width="100%" style="border-radius: 6px;"> |
|                                 _Warm 2400K ambient glow and lengthened window shadows_                                 |                        _Circadian low-lux illumination with focused architectural accent lighting_                        |

---

### 4. Interactive Dialogs & Curated Archives

|                                                **Commission & Studio Inquiries**                                                |                                      **Curated Architectural Project Archive**                                       |
| :-----------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/11_commission_inquiry.jpg" alt="Commission Inquiry Dialog" width="100%" style="border-radius: 6px;"> | <img src="docs/screenshots/12_projects_archive.jpg" alt="Projects Archive" width="100%" style="border-radius: 6px;"> |
|                             _Bespoke project intake modal with spatial requirements & budget tier_                              |                    _Filterable folio spanning Coastal Residences, Alpine Retreats, & Penthouses_                     |

---

## ✨ Key Features

- **Continuous Dynamic Walkthrough**: Smooth linear interpolation (`lerp`) across 8 distinctive living spaces with zero page blank spots or unrendered scroll gaps.
- **Atmospheric Lighting Engine**: Seamless transitions across **Day**, **Dusk**, and **Night** states via CSS variables and hardware-accelerated overlay blending.
- **Architectural Floor Plan Blueprint**: Interactive vector schematic with real-time room radar markers, square-metre metrics, and direct teleportation triggers.
- **Materiality & Furniture Hotspots**: Precision pulsing pins revealing fabrication provenance, designer references (Marcel Breuer, Knoll, Living Divani, Agape), and millwork specs.
- **Procedural Web Audio Engine**: Custom Web Audio API synthesizer generating a low-frequency architectural breeze (filtered pink noise) and harmonic resonance chimes upon room entry.
- **Editorial Folio & Commission Desk**: Complete project index featuring responsive category filtering, rich typographic hierarchies, and client intake modal.
- **Dual Presentation Modes**: Toggle between interactive 3D spatial tour and cinematic video scrubbing.

---

## ⌨️ Keyboard Shortcuts

|             Key             | Action                                                        |
| :-------------------------: | :------------------------------------------------------------ |
|        <kbd>I</kbd>         | Open / Close Spatial Directory & Architectural Blueprint      |
|        <kbd>H</kbd>         | Toggle furniture materiality hotspots on / off                |
|      <kbd>Space</kbd>       | Play / Pause cinematic automated walkthrough                  |
| <kbd>0</kbd> – <kbd>7</kbd> | Teleport directly to room index (00 Entrance → 07 Grand View) |
|       <kbd>Esc</kbd>        | Dismiss any open modal dialog or drawer                       |

---

## 🚀 Quick Start

Because this project is built with standard web technologies, it requires **zero build steps** or package dependencies.

### Option 1: Python HTTP Server (Recommended)

```bash
# Clone the repository
git clone https://github.com/Yuvansh-thx/eloquent-interior-architecture.git
cd eloquent-interior-architecture

# Start a local static server
python3 -m http.server 8081
```

Open **[http://localhost:8081](http://localhost:8081)** in your browser.

### Option 2: Node.js / NPX

```bash
npx serve .
```

### Option 3: Direct File Launch

Simply double-click `index.html` to open it in Chrome, Brave, Safari, or Firefox.

---

## 🏛 Architecture & Tech Stack

```
eloquent-interior-architecture/
├── app.js                   # Master gesture, Web Audio, and spatial LERP orchestrator
├── index.html               # Semantic HTML5 residence markup & SVG blueprint
├── style.css                # Luxury typography, CSS variables, & responsive grid
├── assets/
│   ├── images/              # Ultra-high-resolution spatial photography & assets
│   ├── videos/              # Cinematic walkthrough background footage
│   └── walkthrough_live.mp4 # Full resolution MP4 recording of live website
├── docs/
│   ├── demo/
│   │   ├── walkthrough.gif  # High-frame-rate animated preview for README
│   │   └── walkthrough.mp4  # HD video demonstration
│   └── screenshots/         # High-resolution screenshots of all rooms & modes
└── scripts/
    ├── capture_screenshots.js # Automated Chromium screenshot generator
    ├── record_walkthrough.js  # CDP 60fps screencast frame recorder
    └── encode_media.py        # OpenCV & Pillow video/gif compilation
```

- **Languages:** Semantic HTML5, Modular Vanilla ES6+ JavaScript, Responsive CSS3
- **Audio:** Web Audio API (`AudioContext`, `BiquadFilterNode`, `OscillatorNode`, `GainNode`)
- **Typography:** Italiana, Plus Jakarta Sans, Syne
- **Design Philosophy:** Warm brutalism, modern minimalism, tactile materiality

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

---

<p align="center">
  Crafted for modern residential design and architectural storytelling.
</p>
