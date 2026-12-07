# Sound Design and Audio Specification — KVN Interiors

## 1. Root-Cause Diagnosis of Previous Broken Audio
Inspection of `src/components/interactive/AmbientAudioControl.tsx` confirmed:
- Oscillator gain (`0.055`) multiplied by master gain (`0.25 * 0.08 = 0.02`) through a `420 Hz` heavy lowpass filter produced an effective signal level around **`0.0011` (`-59 dBFS`)**—physically inaudible on standard speakers.
- Two mounted controls (desktop bar vs mobile drawer) held uncoordinated local `useState(false)` values and lacked route-level state continuity, visibility auto-mute, or KVN business interaction cues.

## 2. KVN Studio Audio Architecture (`src/lib/studio-audio.ts`)
- **Strict Consent Rule:** Muted by default on every load (`enabled = false`); `AudioContext` initializes/resumes ONLY inside a direct user click gesture (`await ctx.resume()`).
- **Synchronized Global State:** Singleton controller notifies both desktop & mobile header controls simultaneously and respects user volume (`0.1` to `1.0`, default `0.65`, mapped to balanced `-20 dBFS` room acoustic ceiling).
- **Visibility & Teardown Safety:** Fades master gain to `0` when `document.hidden === true` and restores gently if returning while active; zero overlapping oscillator leaks.

## 3. Coherent KVN Sound Palette
1. **Studio Atmosphere (Ambient Layer):** Warm low-level filtered room breeze (soft pink-noise wash with gentle bandpass modulation) paired with a rich low-volume warm acoustic chord bed (`Fmaj7` warm voicings without sterile buzz) at an actually audible, comfortable listening level.
2. **Modular Cabinet / Storage Cue (`playCabinetGlide`):** Soft damped warm wooden glide envelope (`~140ms` filtered noise + soft low-end thud) triggered ONLY when a visitor actively opens/inspects cabinets or zones while sound is unmuted.
3. **uPVC Mechanism Cue (`playWindowAction`):**
   - `closed`: Crisp, subtle multi-point locking detent (`~45ms` low metallic damped click).
   - `casement`: Brief calm hinge swing air sweep (`~150ms` gentle airflow filter sweep).
   - `sliding`: Smooth low-friction track glide texture (`~190ms` soft brushed rail noise contour).
4. **Refined Selection Tick (`playUiDetent`):** Ultra-brief (`28ms`) low-amplitude wooden tap on lighting toggle or room selection (never on hover!).
