# Owner Review Gap Audit — KVN Interiors

**Source Evidence:** Full-page Homepage screenshot, full-page Interiors screenshot, uPVC interactive 3D section screenshot, and explicit owner feedback reporting:
1. Only uPVC autoplay was previously noticeable.
2. Interior 3D animation is missing on `/interiors`.
3. Sound controls exist, but no audible sound plays.
4. Internal/artificial phrasing (`"Illustrative planning guide — select numbered points"`) is exposed to visitors.

## Diagnosed Defects & Root Causes

| ID | Route / Component | Defect Observed | Exact Source Root Cause | Customer Impact | Priority | Acceptance Criteria |
|---|---|---|---|---|---|---|
| **GAP-01** | Global Header & Mobile Drawer (`AmbientAudioControl.tsx`) | Toggle changes label to `Sound On`, yet output is functionally silent | Effective signal amplitude clamped to `0.055 * (0.25 * 0.08) = 0.0011` (`-59 dBFS`) through a `420 Hz` heavy lowpass filter; two uncoordinated `useState` instances between desktop/drawer; zero KVN tactile cues or visibility auto-mute | Users click Sound expecting warm studio ambience / physical interaction cues and hear silence | **P0** | Shared `StudioAudioEngine` with comfortable audible output (`~-20 dBFS`), immediate gesture resume, synced UI across routes/drawer, `document.hidden` auto-silence, and restrained cabinet/uPVC acoustic cues when unmuted |
| **GAP-02** | `/interiors` (`InteriorHotspotExplorer.tsx`) | Displays 2D photographs with pins instead of an interactive 3D architectural scene | No Three.js 3D interior room model built for modular kitchens or living/kitchen layout transitions | Fails owner mandate for genuine interactive Interior 3D animation | **P1** | Lazy-loaded interactive Three.js 3D **Modular Kitchen & Living Island Model** with smooth `OrbitControls` damping, selectable architectural zones, animated opening cabinets/drawers & uPVC window, Daylight vs Evening lighting toggle, optional `Tour` camera flow, and fallback |
| **GAP-03** | `InteriorHotspotExplorer.tsx`, `UpvcProfileViewer.tsx` | Exposes artificial/internal labels (`"Illustrative planning guide — select numbered points"`, `"Play Demo"`, `"Illustrative 3D Window Assembly"`) | Developer-facing disclaimer text rendered verbatim inside UI chrome | Feels synthetic rather than polished human-crafted copy | **P0** | Zero occurrences of `"planning guide"`, `"numbered points"`, `"Demo"`, `"Placeholder"`, or `"Illustrative 3D"` in visible copy; replaced by calm customer phrasing |
| **GAP-04** | `/upvc-windows-doors` (`UpvcProfileViewer.tsx`) | Mechanism education can be sharpened beyond autoplay | Locking cam hardware absent on sash edge; opening toggle uses `"Play Demo"`; lacks optional tactile opening audio cues | Visitors benefit from clearer locking engagement & authentic sensory reinforcement | **P1** | Multi-point locking cams animate cleanly with handle rotation; `"Animate Opening"` / `"Pause"` wording; genuine quiet mechanism audio when Sound is on |
