export interface VehicleSpec {
    id: string;
    name: string;
    category: 'air' | 'orbit' | 'ground' | 'marine';
    title: string;
    desc: string;
    specs: {
        range: string;
        speed: string;
        endurance: string;
        deploymentTime: string;
    };
    sensors: string[];
    sampleUse: string;
    image: string;
    activeCount: number;
}

export const FLEET_DATA: VehicleSpec[] = [
    {
        id: 'aero-scout-v3',
        name: 'AeroScout V3',
        category: 'air',
        title: 'Long-Range Multi-Sensor Autonomous Quadrotor',
        desc: 'Equipped with military-grade dual-LiDAR and hyperspectral sensors. Optimized for dense forest penetration, power line inspection, and immediate search & rescue.',
        specs: {
            range: '450 km (Extendable via relay)',
            speed: '125 km/h max',
            endurance: '14 hours hybrid cell',
            deploymentTime: '< 15 mins regionally'
        },
        sensors: ['Dual-Beam LiDAR', 'Hyperspectral (400-1000nm)', 'Thermal FLIR HD', 'Gas Spectrometer'],
        sampleUse: 'Rapid deforestation auditing & automated wildfire parameter tracking.',
        image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=1000',
        activeCount: 12480
    },
    {
        id: 'echo-sat-9',
        name: 'EchoSat-9 MicroSAR',
        category: 'orbit',
        title: 'Low-Earth Orbit Synthetic Aperture Radar (SAR)',
        desc: 'Operating in a synchronized 850-satellite constellation. Captures ultra-high-resolution ground deformation and structural shifts through clouds, weather, and absolute darkness.',
        specs: {
            range: 'Global coverage',
            speed: '7.5 km/s (Orbital)',
            endurance: '5-year operational lifespan',
            deploymentTime: 'Real-time tasking pass'
        },
        sensors: ['Sub-meter X-Band SAR', 'Optical High-Res (25cm)', 'Infrared Radiometer', 'Space weather probe'],
        sampleUse: 'Monitoring open-pit mine wall stability and marine shipping lane traffic.',
        image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1000',
        activeCount: 852
    },
    {
        id: 'rover-x-alpha',
        name: 'RoverX Alpha',
        category: 'ground',
        title: 'Rugged All-Terrain Chemical & Topographical Crawler',
        desc: 'Heavy-duty terrestrial rover built for extreme heat, rocky inclines, and hazardous chemical spill zones. Fully autonomous pathfinding with localized AI sample analysis.',
        specs: {
            range: '120 km radius per charge',
            speed: '35 km/h all-terrain',
            endurance: '72 hours continuous scan',
            deploymentTime: '< 45 mins via dropship'
        },
        sensors: ['Multi-element soil spectrometer', 'Ground-Penetrating Radar (GPR)', 'High-Torque seismic thumper', 'Radiation dosimeter'],
        sampleUse: 'Deep soil analysis for rare earth mineral exploration and hazardous site mapping.',
        image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1000',
        activeCount: 45120
    },
    {
        id: 'hydro-glide-pro',
        name: 'HydroGlide Pro',
        category: 'marine',
        title: 'Autonomous Wave-Glider & Sub-Surface Sonar Probe',
        desc: 'Harvests wave and solar energy for infinite oceanic persistence. Swarms coordinate to generate real-time 3D bathymetric charts, acoustic profiles, and marine wildlife counts.',
        specs: {
            range: 'Unlimited (Wave/Solar powered)',
            speed: '8 knots cruising',
            endurance: 'Up to 12 months unassisted',
            deploymentTime: 'Active permanent loiter'
        },
        sensors: ['Multibeam Echo-Sounder', 'Acoustic Doppler Current Profiler', 'Water Quality Suite (pH, Salinity, Microplastic)', 'Hydrophone array'],
        sampleUse: 'Offshore wind farm subsea cable inspection and deep-sea thermal vent monitoring.',
        image: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&q=80&w=1000',
        activeCount: 8900
    }
];

export interface MissionPreset {
    id: string;
    name: string;
    coords: string;
    terrain: string;
    suggestedVehicles: string[];
    recommendedSensors: string[];
    baseCostPerSqKm: number;
    description: string;
    difficulty: string;
    eta: string;
    backgroundUrl: string;
}

export const MISSION_PRESETS: MissionPreset[] = [
    {
        id: 'amazon-rainforest',
        name: 'Amazon Rainforest Basin, Brazil',
        coords: '3.4653° S, 62.2159° W',
        terrain: 'Dense Canopy / High Humidity',
        suggestedVehicles: ['AeroScout V3 (Air)', 'EchoSat-9 MicroSAR (Orbit)'],
        recommendedSensors: ['Dual-Beam LiDAR', 'Hyperspectral (400-1000nm)', 'Thermal FLIR HD'],
        baseCostPerSqKm: 14.50,
        description: 'Track illegal logging, verify carbon offset preserves, and analyze biodiversity indices without stepping foot in the jungle.',
        difficulty: 'Moderate (Canopy occlusion)',
        eta: '18 Minutes to first data packet',
        backgroundUrl: 'https://images.unsplash.com/photo-1516026972015-c33580a65c9b?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'north-sea-grid',
        name: 'North Sea Offshore Wind Energy Grid',
        coords: '55.2000° N, 3.8000° E',
        terrain: 'Marine Surface & Subsea',
        suggestedVehicles: ['HydroGlide Pro (Marine)', 'AeroScout V3 (Air)'],
        recommendedSensors: ['Multibeam Echo-Sounder', 'Acoustic Doppler', 'Thermal FLIR HD'],
        baseCostPerSqKm: 22.00,
        description: 'Inspect subsea transmission cabling for scour, check turbine blade micro-cracking, and measure ocean swell stress.',
        difficulty: 'High (North Sea gale winds)',
        eta: 'Active loiter fleet ready (2 mins)',
        backgroundUrl: 'https://images.unsplash.com/photo-1509391365361-6f4521743a49?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'sahara-mining',
        name: 'Atacama Desert Mining Corridor, Chile',
        coords: '24.5000° S, 69.2500° W',
        terrain: 'Arid / Extreme Elevation',
        suggestedVehicles: ['RoverX Alpha (Ground)', 'EchoSat-9 MicroSAR (Orbit)'],
        recommendedSensors: ['Sub-meter X-Band SAR', 'Multi-element soil spectrometer', 'GPR'],
        baseCostPerSqKm: 12.00,
        description: 'Automated survey of unmapped lithium reserves, tailings dam leak detection, and structural slope stability monitoring.',
        difficulty: 'Low (Ideal visibility & radar reflection)',
        eta: '32 Minutes via closest autonomous hub',
        backgroundUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'arctic-permafrost',
        name: 'Svalbard Arctic Shelf & Permafrost',
        coords: '78.2232° N, 15.6267° E',
        terrain: 'Ice Cap / Low Temperature',
        suggestedVehicles: ['EchoSat-9 MicroSAR (Orbit)', 'HydroGlide Pro (Marine)', 'RoverX Alpha (Ground)'],
        recommendedSensors: ['Infrared Radiometer', 'Gas Spectrometer (Methane)', 'Sub-meter X-Band SAR'],
        baseCostPerSqKm: 28.50,
        description: 'Map sub-surface methane pocket releases, measure glacier calving volume loss, and establish baseline permafrost degradation.',
        difficulty: 'Severe (Sub-zero battery tax)',
        eta: '45 Minutes via high-latitude orbital pass',
        backgroundUrl: 'https://images.unsplash.com/photo-1518599904199-0ca897819ddb?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'metropolitan-corridor',
        name: 'Tokyo Bay Urban Port Congestion Area',
        coords: '35.5256° N, 139.7711° E',
        terrain: 'Dense Urban Structure / Port',
        suggestedVehicles: ['AeroScout V3 (Air)', 'EchoSat-9 MicroSAR (Orbit)'],
        recommendedSensors: ['Optical High-Res (25cm)', 'Thermal FLIR HD', 'Gas Spectrometer'],
        baseCostPerSqKm: 8.50,
        description: 'Real-time bottleneck analysis of container stacking, heat island thermal mapping, and air quality plume dispersion.',
        difficulty: 'Low (Urban airspace cleared via UTM)',
        eta: 'Instant (Shared urban fleet active)',
        backgroundUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800'
    }
];

export interface TelemetryEvent {
    id: string;
    vehicleId: string;
    type: 'air' | 'orbit' | 'ground' | 'marine';
    location: string;
    task: string;
    status: 'CAPTURING' | 'DEPLOYING' | 'MAINTENANCE' | 'CALIBRATING';
    signalStrength: number;
    lastTransmission: string;
    altitudeDepth: string;
}

export const TELEMETRY_FEED: TelemetryEvent[] = [
    {
        id: 'T-9081',
        vehicleId: 'TC-AIR-8812',
        type: 'air',
        location: 'Kalimantan Sector 4B, Indonesia',
        task: 'Multispectral canopy penetration scan',
        status: 'CAPTURING',
        signalStrength: 98,
        lastTransmission: '2s ago',
        altitudeDepth: '412m AGL'
    },
    {
        id: 'T-9082',
        vehicleId: 'TC-ORBIT-0442',
        type: 'orbit',
        location: 'High Pass over Ukraine Agricultural Strip',
        task: 'Sub-meter SAR topsoil moisture level scan',
        status: 'CAPTURING',
        signalStrength: 99,
        lastTransmission: '5s ago',
        altitudeDepth: '550km Orbit'
    },
    {
        id: 'T-9083',
        vehicleId: 'TC-MARINE-194',
        type: 'marine',
        location: 'Nord Stream Debris Field, Baltic Sea',
        task: 'Acoustic bottom contouring & sonar verification',
        status: 'CAPTURING',
        signalStrength: 92,
        lastTransmission: '11s ago',
        altitudeDepth: '-84m Depth'
    },
    {
        id: 'T-9084',
        vehicleId: 'TC-GROUND-661',
        type: 'ground',
        location: 'Pilbara Iron Ore Basins, Western Australia',
        task: 'Grid mineral spectrometer soil testing',
        status: 'CAPTURING',
        signalStrength: 95,
        lastTransmission: '14s ago',
        altitudeDepth: 'Surface level'
    },
    {
        id: 'T-9085',
        vehicleId: 'TC-AIR-3301',
        type: 'air',
        location: 'Yellowstone Thermal Basins, USA',
        task: 'Infrared geothermal heat flux verification',
        status: 'DEPLOYING',
        signalStrength: 88,
        lastTransmission: '21s ago',
        altitudeDepth: '1,250m AGL'
    },
    {
        id: 'T-9086',
        vehicleId: 'TC-ORBIT-0792',
        type: 'orbit',
        location: 'Strait of Malacca Congestion Zone',
        task: 'Real-time oil slick identification pass',
        status: 'CALIBRATING',
        signalStrength: 100,
        lastTransmission: '33s ago',
        altitudeDepth: '530km Orbit'
    }
];

export const CLIENT_LOGOS = [
    { name: 'AeroCrest Mining', sector: 'Resource Exploration' },
    { name: 'Global AgriCorp', sector: 'Precision Agriculture' },
    { name: 'Apex Continental Grid', sector: 'Infrastructure' },
    { name: 'Nordic Oceanic Authority', sector: 'Marine & Defense' },
    { name: 'Veritas Carbon Registry', sector: 'Climate Auditing' },
    { name: 'Pacific Catastrophe Shield', sector: 'Disaster Response' }
];

export const FAQ_DATA = [
    {
        q: 'How fast can a data collection vehicle arrive at my required location?',
        a: 'For urban and active regional zones (North America, Western Europe, East Asia, major shipping corridors), active autonomous swarms are already in loiter or stationed at fully automated charging hubs, allowing tasking within 2 to 15 minutes. For highly remote locations (polar regions, deep ocean, deep desert), orbital satellite tasking provides sub-meter optical/SAR data within 45 minutes, while physical dropship deployment of rovers or long-range drones averages 12 to 24 hours.'
    },
    {
        q: 'What kind of raw data formats and APIs are provided?',
        a: 'TerraCapture provides absolute raw data streaming as well as pre-rendered GIS overlays. We support Cloud-Optimized GeoTIFFs (COG), LAS/LAZ for 3D LiDAR point clouds, HDF5 for hyperspectral cubes, and standard GeoJSON/KML. Our GraphQL and REST APIs offer real-time webhooks for live telemetry and anomaly alerts.'
    },
    {
        q: 'Do I need to manage any flight permissions, pilots, or export compliance?',
        a: 'No. TerraCapture operates as a true FaaS (Fleet-as-a-Service). All airspace deconfliction, maritime legal navigation, automated air traffic control coordination (UTM), hardware maintenance, and global export licensing are handled 100% by our automated compliance engine and localized base stations.'
    },
    {
        q: 'What is the pricing model for continuous recurring scans versus one-off missions?',
        a: 'One-off missions are priced purely on-demand per square kilometer and sensor complexity. For recurring monitoring (e.g., inspecting a 500km pipeline weekly, or scanning a crop field every 72 hours), we offer enterprise subscriptions with up to 60% discounted volumetric rates and dedicated reserved vehicle allocation.'
    },
    {
        q: 'How do you guarantee sensor calibration and data integrity in extreme weather?',
        a: 'Every TerraCapture vehicle runs automated multi-sensor self-calibration cycles before data capture. Satellites use Synthetic Aperture Radar (SAR) which penetrates complete cloud cover, smoke, and nighttime. Our drones and rovers feature ruggedized heated optics and self-cleaning sensor housings with redundancy.'
    }
];

export const PRICING_TIERS = [
    {
        name: 'On-Demand Dispatch',
        desc: 'Best for single projects, emergency post-disaster audits, and urgent spot inspections.',
        price: 'Pay-Per-Sq-Km',
        subPrice: 'Starting at $12 / sq km',
        popular: false,
        features: [
            'Access to full global fleet (Air, Orbit, Ground, Marine)',
            'No subscription commitment required',
            'Standard dispatch queue (Est. 1-12 hours arrival)',
            'Export to GeoTIFF, LAS point cloud & CSV',
            'Standard dual-sensor payload selection',
            'Encrypted cloud data storage for 30 days'
        ],
        ctaText: 'Deploy Single Mission'
    },
    {
        name: 'Enterprise Fleet Pass',
        desc: 'Ideal for ongoing corporate operations, recurring infrastructure scans, and constant updates.',
        price: '$4,800',
        subPrice: 'per month / includes 500 sq km base allocation',
        popular: true,
        features: [
            'Priority tasking queue (Under 15 mins for active zones)',
            'Fixed weekly or daily automated scheduling',
            'Simultaneous Multi-Vehicle Swarm deployment',
            'Full hyperspectral, thermal, and sub-meter SAR access',
            'Real-time webhook telemetry & direct API pipeline',
            'Unlimited encrypted archive retention',
            'Dedicated Customer Success & AI Mission Specialist'
        ],
        ctaText: 'Start Enterprise Trial'
    },
    {
        name: 'Dedicated Sovereign Constellation',
        desc: 'Custom engineered deployment for governments, defense agencies, and tier-1 multi-continent enterprises.',
        price: 'Custom Matrix',
        subPrice: 'SLA-backed dedicated vehicle allocation',
        popular: false,
        features: [
            'Exclusive allocation of regional Drone/Rover fleet bases',
            'High-priority satellite tasking interrupt rights',
            'Custom proprietary sensor payload integration',
            'Advanced Edge AI autonomous threat & anomaly detection',
            'Full white-label portal & military-grade secure enclave',
            'On-site hardware charging hub construction options'
        ],
        ctaText: 'Contact Global Strategy'
    }
];

export const CAREER_POSITIONS = [
    {
        title: 'Lead Autonomous Navigation & Slam Engineer',
        dept: 'Core Robotics',
        location: 'Seattle, WA / Hybrid',
        type: 'Full-time',
        reqs: 'Experience with multi-vehicle SLAM in GPS-denied environments (underground mines, deep canopy).'
    },
    {
        title: 'Hyperspectral AI Perception Scientist',
        dept: 'Mission Software & AI',
        location: 'Remote (US/EU)',
        type: 'Full-time',
        reqs: 'Ph.D. or equivalent in Computer Vision/Remote Sensing. High proficiency in PyTorch & satellite imagery.'
    },
    {
        title: 'Orbital Constellation Flight Controller',
        dept: 'Satellite Operations',
        location: 'Denver, CO',
        type: 'Full-time',
        reqs: 'Background in spacecraft mission operations, orbital mechanics, and automated collision avoidance maneuvers.'
    },
    {
        title: 'Global Hardware Reliability Engineer (Rovers & Gliders)',
        dept: 'Hardware Engineering',
        location: 'Austin, TX',
        type: 'Full-time',
        reqs: 'Expertise in marine anti-fouling coatings, extreme thermal management, and high-shock mechanical design.'
    }
];
