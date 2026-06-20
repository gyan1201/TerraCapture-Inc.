# TerraCapture Inc. 🌍🚀

[![Open Source Initiative](https://img.shields.io/badge/Open_Source-Initiative-emerald?style=for-the-badge&logo=opensourceinitiative)](https://terracapture-inc100.vercel.app/)
[![Live Deployment](https://img.shields.io/badge/Live_Deployment-Access_Portal-cyan?style=for-the-badge&logo=vercel)](https://terracapture-inc100.vercel.app/)

**TerraCapture Inc.** is an open-source company pioneering the "Fleet-as-a-Service" (FaaS) industry. We provide businesses, researchers, and defense organizations with a synchronized, open-source platform to deploy and manage autonomous fleets of drones, satellites, rovers, and marine gliders. 

Our mission is to democratize access to ultra-high-resolution physical world data—anywhere on the planet, on demand.

## 🔗 Live Operations Portal
**Access the official open-source fleet deployment portal here:** [https://terracapture-inc100.vercel.app/](https://terracapture-inc100.vercel.app/)

## ✨ Our Core Services
As an open-source company, we believe that the infrastructure for global data collection should be transparent, accessible, and community-driven. Our platform provides the following core services:

- **Automated Mission Planning**: An interactive interface to select geographic target zones, equip custom sensor payloads (LiDAR, SAR, Hyperspectral, Thermal), and generate instant cost estimations for autonomous fleet deployment.
- **Global Telemetry Integration**: A real-time dashboard displaying active automated missions, encrypted data pipelines, and target vehicle telemetry metrics.
- **Multi-Layer Sensor Arrays**: Switch seamlessly between optical, thermal, and LiDAR sensor views to analyze target topographies through different technological lenses.
- **Open Fleet Architecture**: A transparent, robust hardware ecosystem featuring AeroScout Drones, EchoSat Micro-Satellites, and RoverX Crawlers, all managed through a unified software mesh.

## 🤝 Open Source Commitment
At TerraCapture, we build in the open. Our entire frontend command-and-control portal is available for developers to audit, extend, and deploy. Whether you are running a localized agricultural survey swarm or a global maritime defense tracking grid, our open-source tools provide the flexible foundation you need.

## 🛠️ Technology Stack
Our portal is built using high-performance, modern open-source technologies:
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Languages**: TypeScript, HTML, standard CSS

## 🚀 Run the Portal Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/gyan1201/TerraCapture-Inc..git
   cd "TerraCapture Inc"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Initialize the local dispatch server:**
   ```bash
   npm run dev
   ```
   The portal will be accessible locally at `http://localhost:5173`.

4. **Build for production deployment:**
   ```bash
   npm run build
   ```
   *Our build process utilizes `vite-plugin-singlefile` to bundle the entire command center into a single, highly optimized `index.html` payload for instantaneous edge deployment.*
