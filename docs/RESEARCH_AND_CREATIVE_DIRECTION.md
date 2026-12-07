# Research and Creative Direction — KVN Interiors

## 1. Researched Technical & Architectural Patterns

### 1.1 Architectural Interior 3D (`Three.js` + `OrbitControls`)
- **Sources:** Three.js `OrbitControls` official documentation & architectural visualization best practices (`threejs.org` / `threejsresources.com`).
- **Observed Principles:**
  - Smooth inertial damping (`enableDamping = true`, `dampingFactor = 0.05–0.07`) eliminates stiff robotic camera jumps and gives interior spaces weight.
  - Camera constraints (`minPolarAngle` above zenith, `maxPolarAngle = Math.PI / 2 - 0.06` above floor level, bounded `minDistance` / `maxDistance`, `FOV = 42–52`) prevent visitors from clipping through floor slabs or walls.
  - Purposeful guided zone waypoints smoothly transition both `camera.position` and `controls.target` while surrendering control immediately on user drag.
- **Adapted for KVN:** Applied cleanly to `/interiors` modular kitchen + island + uPVC daylight bay so visitors inspect upper cabinetry, drawer extension, and daylight vs task lighting directly.

### 1.2 Tactile Web Audio & Architectural Soundscapes
- **Sources:** Web Audio API browser autoplay policies & Material Sound / architectural UI sound design guidelines (`web.dev` / `material.io` / Web Audio architectural patterns).
- **Observed Principles:**
  - Modern Chromium/WebKit browsers require an explicit user gesture (`click` -> `await audioContext.resume()`) to unlock sound cleanly.
  - Background studio atmosphere works best using layered warm room acoustics (soft low-frequency filtered warm noise + subtle harmonic pad at an actually audible `-20 dBFS`, NOT `-59 dBFS`), paired with brief (`35–120ms`) physical material cues (soft timber slide, mechanical latch click) triggered ONLY upon active user selection.
  - Must immediately silence on mute toggle and `document.hidden`, keeping visual UI synchronized across global/mobile header surfaces.
- **Adapted for KVN:** Replaced silent `AmbientAudioControl` math with a shared `StudioAudioEngine` (`src/lib/studio-audio.ts`) driving muted-by-default ambience + subtle cabinet glide & uPVC mechanism cues.

### 1.3 Customer-First Editorial Flow
- **Trajectory:** Imagine the space -> Understand the possibilities -> Explore the details -> See the work -> Feel confident -> Contact KVN (`+91 76039 22493` / WhatsApp / Consultation form).
- Clean customer-facing language throughout—zero internal production notes.
