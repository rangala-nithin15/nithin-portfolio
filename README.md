# NITHIN.DEV — Interactive Engineering Universe

An interactive 3D engineering portfolio for **Rangala Nithin** built with Next.js App Router, TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP, and Motion.

---

## Technology Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **3D & Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation**: GSAP + ScrollTrigger, Motion
- **Icons**: Lucide React

---

## Portfolio Sections

1. **Home — Intelligent Core**: Procedural 3D processor assembly with skippable intro sequence, cursor parallax, and scroll-based camera interpolation.
2. **About Me — Developer Workspace**: Isometric miniature developer room with interactive hotspots (`Developer`, `Bookshelf`, `Monitors`, `Workbench`, `Laptop`) and HTML controls.
3. **Technical Skills — Engineering Architecture**: Exploded 3D computer hardware assembly (Motherboard, CPU, GPU, NVMe SSD, RAM, ESP32 Microcontroller, Network Module, Cooling) with Assemble/Explode controls and verified skill mapping.
4. **Experience — The Ascending Journey**: Ascending charcoal-concrete towers, instanced staircases, floating extruded emblems, and milestone inspection controls.
5. **Projects — Ideas Into Reality**: Three interactive miniature 3D worlds (one active at a time):
   - *Blind Navigation System* (Intelligent City obstacle simulation)
   - *Ocean Hazard Reporting & Social Media Analytics* (Coastal World reporting simulation)
   - *IoT Hand Gesture Control System* (Smart Home 4-channel relay simulation)
6. **Achievements — The Trophy Museum**: Illuminated glass display cabinets with procedural trophy representations and award inspector.
7. **Certifications — The Wall of Credentials**: Framed credential gallery with accessible `CredentialViewer` modal.
8. **Contact — Establish a Connection**: Futuristic satellite communication station with verified GitHub, LinkedIn, Recruiter Quick-View, and Resume Notice channels.

---

## Accessibility, Appearance & Performance Controls

- **Appearance Menu (`Aa` in top navigation)**:
  - **Font Style**: `Professional` (clean sans-serif default), `Modern` (geometric sans), `Classic` (Georgia serif)
  - **Text Size**: `100%`, `115%`, `130%` (scales HTML typography without scaling WebGL canvases)
  - **Viewing Mode**: `Immersive 3D` or `Recruiter Mode` (HTML-first view with zero 3D canvases mounted)
  - **Motion**: `System` (`prefers-reduced-motion`), `Full`, or `Reduced`
  - **3D Graphics Quality**: `Auto`, `High`, `Balanced`, or `Low`
  - Preferences persist in `localStorage` and can be reset to defaults at any time.
- **WebGL & GPU Management**:
  - Client-only `next/dynamic` (`ssr: false`) scene loading
  - Near-viewport lazy mounting and `frameloop="never"` offscreen pausing
  - `PerformanceMonitor` adaptive DPR, instanced geometry, and procedural `StudioEnvironment` (`frames={1}`)
  - Graceful `WebGLFallback` schematic when WebGL is unavailable

---

## Local Development & Production Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Lint codebase
npx eslint .

# Build for production
npm run build

# Start production server
npm run start
```

---

## Asset Sources & Licenses

All 3D models, hardware components, trophies, architectural scenes, and canvas textures are **100% procedurally generated** in-code using Three.js and HTML5 Canvas. No paid third-party assets, external 3D model downloads, or runtime Google Font network requests are used.

---

## Vercel Deployment Instructions

1. Push the approved branch to GitHub (ensuring `references/` remains excluded via `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com/new) using the default Next.js framework preset (`npm run build`).
3. *(Optional)* Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables if you want `metadataBase` / canonical metadata bound to a custom domain.
4. No paid backend, database, or secret API keys are required.

---

## Known Limitations

- Private contact details (phone number, personal email) and the raw resume PDF are intentionally withheld from public hosting; **View Resume** presents an availability notice and links to **Recruiter Quick-View**.
- Original certificate images and external credential verification URLs are not currently hosted.
- Project simulations and 3D trophies are illustrative visual representations rather than live hardware connections or exact physical replicas.
