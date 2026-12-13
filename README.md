# NITHIN.DEV — An Interactive Engineering Universe

An interactive 3D portfolio built to showcase my skills, internship experience, engineering projects, achievements, and certifications.

Instead of presenting everything through a traditional static layout, this portfolio invites visitors to explore different stages of my engineering journey through interactive 3D environments alongside accessible HTML views.

## Features

- **Home — Intelligent Core:** A rotating 3D processor assembly with an illuminated cyan core, metallic pins, circuit pathways, and an introductory assembly sequence.
- **About Me — Developer Room:** An interactive miniature developer workspace featuring a toggleable hanging ceiling light, an indoor floor plant, a wall chalkboard, and clickable objects covering my background and interests.
- **Technical Skills — RGB Computer Architecture:** An interactive exploded/assembled gaming computer setup with animated RGB lighting presets (Rainbow, Ice Blue, Cyber Purple, Fire, and RGB Off), where each hardware component maps to a verified skill category.
- **Experience — Career Staircase:** An ascending 3D architectural staircase representing my academic foundation, internships, and future career direction with milestone-by-milestone camera focus.
- **Projects — Interactive Simulations:** Three browser-based miniature 3D simulations demonstrating the concepts behind my projects:
  - **Blind Navigation System:** An urban environment illustrating obstacle detection and assistive navigation alerts using computer vision and sensors.
  - **Ocean Hazard Reporting & Social Media Analytics:** A coastal environment illustrating citizen hazard reporting and authority monitoring workflows.
  - **IoT Hand Gesture Control:** A smart home cutaway illustrating gesture-based control of appliances through an ESP32 and a four-channel relay module.
- **Achievements — Trophy Museum:** A virtual exhibition hall with illuminated display cabinets and details for each verified award.
- **Certifications — Wall of Credentials:** An interactive gallery of framed credentials with a keyboard-accessible credential viewer.
- **Contact — Communication Station:** A 3D satellite communication station providing direct links to my GitHub, LinkedIn, Recruiter Quick-View, and resume availability notice.
- **Customization & Accessibility:** Top-bar appearance controls for font style (Professional, Modern, Classic), text size (100%, 115%, 130%), graphics quality, reduced-motion support, and **Recruiter Mode** (an HTML-first view that does not require WebGL).

## Technologies Used

| Technology | Purpose |
| --- | --- |
| Next.js (App Router) | Web application framework |
| React | User interface components |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive layouts |
| Three.js | 3D graphics |
| React Three Fiber | React renderer for Three.js |
| React Three Drei | 3D scene helpers and controls |
| GSAP | Scroll-based and scene reveal animations |
| Motion | UI transitions |
| Lucide React | Interface icons |

## Running the Project Locally

Make sure Node.js and npm are installed on your machine.

1. Clone the repository:

   ```bash
   git clone https://github.com/rangala-nithin15/nithin-portfolio.git
   ```

2. Open the project directory:

   ```bash
   cd nithin-portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

## Production Build

To check code quality, build for production, and start the production server:

```bash
npx eslint .
npm run build
npm run start
```

## Notes

- All 3D scenes, hardware components, rooms, and textures are generated procedurally in code.
- The interactive project demos and trophy models are browser-based visual simulations rather than live hardware connections or physical replicas.
- Private contact details and the raw resume PDF are intentionally omitted from the public repository; verified details are available directly inside **Recruiter Quick-View** and **Recruiter Mode**.

## Author

**Rangala Nithin**  
Computer Science and Engineering Student  
St. Joseph's Institute of Technology, Chennai

- [GitHub](https://github.com/rangala-nithin15)
- [LinkedIn](https://linkedin.com/in/rangala-nithin)
