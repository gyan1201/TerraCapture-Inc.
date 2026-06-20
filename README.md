# TerraCapture Inc. 🌍🚀

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Deployment-emerald?style=for-the-badge&logo=vercel)](https://terracapture-inc100.vercel.app/)

TerraCapture Inc. is a cutting-edge prototype for an autonomous "Fleet-as-a-Service" (FaaS) company. It showcases an immersive web interface designed to let users deploy and manage a synchronized fleet of autonomous drones, satellites, rovers, and marine gliders to harvest ultra-high-resolution data from anywhere on the planet.

## 🔗 Live Deployment
**Experience the live prototype here:** [https://terracapture-inc100.vercel.app/](https://terracapture-inc100.vercel.app/)

## ✨ Key Features
- **Dynamic Mission Planner Simulation**: Users can select geographic target zones, equip custom sensor payloads (LiDAR, SAR, Thermal, etc.), and calculate estimated costs. Features a simulated real-time fleet dispatch terminal.
- **Global Telemetry Feed**: A mock real-time dashboard displaying active automated missions, encrypted data pipelines, and target vehicle statistics.
- **Interactive Sensor Visualizer**: Toggle between optical, thermal, and LiDAR sensor views to see how the autonomous fleet captures the exact same target through different technological lenses.
- **Fleet Architecture Showcase**: 3D-styled interactive component highlighting the various vehicles in the autonomous fleet (AeroScout Drones, EchoSat Satellites, RoverX Crawlers).
- **Interactive UI & Micro-animations**: Built with fluid glassmorphism, dynamic glowing gradients, and responsive interactive button states via a custom global toast notification system.

## 🛠️ Technology Stack
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Languages**: TypeScript, HTML, standard CSS

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/gyan1201/TerraCapture-Inc..git
   cd "TerraCapture Inc"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```
   *Note: This project utilizes `vite-plugin-singlefile` to bundle the entire application into a single, highly optimized `index.html` file inside the `dist` folder.*
