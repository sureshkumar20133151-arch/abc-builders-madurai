export interface Project360Room {
  id: string;
  name: string;
  tag: string;
  panoramaUrl: string;
  specs: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  img: string;
  beforeImg: string;
  location: string;
  type: "residential" | "commercial" | "renovation";
  badge: string;
  area: string;
  year: string;
  duration: string;
  budget: string;
  desc: string;
  quote: string;
  author: string;
  glbModel: string;
  modelAuthor: string;
  cameraOrbit?: string;
  cameraTarget?: string;
  fieldOfView?: string;
  rooms360: Project360Room[];
  civilSpecs: {
    structure: string;
    steel: string;
    concrete: string;
    vastu: string;
    ceiling: string;
    flooring: string;
    handoverTime: string;
  };
  highlights: string[];
}

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: "hero-residence",
    title: "The Hero Residence",
    img: "/assets/video2/ezgif-frame-192.jpg",
    beforeImg: "/assets/video1/ezgif-frame-120.jpg",
    location: "KK Nagar, Madurai",
    type: "residential",
    badge: "Residential Villa",
    area: "3,800 Sq.Ft (G+1)",
    year: "2025",
    duration: "10 Months",
    budget: "₹1.8 Crore",
    desc: "A signature contemporary multi-level residence featuring warm teak wood louvers, high-strength RCC columns, custom steel balcony rails, and a textured charcoal plaster wing balanced by a smooth off-white wing.",
    quote: "ABC Builders delivered exactly what the 3D interactive model promised. The materials and finishing are top-notch.",
    author: "Ramesh Krishnan, Homeowner",
    glbModel: "/models/modern_villa_g1.glb",
    modelAuthor: "ABC Builders Architectural Studio",
    cameraOrbit: "0deg 75deg 105%",
    cameraTarget: "auto auto auto",
    rooms360: [
      { id: "living-hall", name: "Double-Height Living Hall", tag: "Ground Floor", panoramaUrl: "/panoramas/living-room.jpg", specs: "12'0\" Clear Height · Italian Marble" },
      { id: "master-suite", name: "Master Bedroom Suite", tag: "First Floor", panoramaUrl: "/panoramas/master-bedroom.jpg", specs: "Burma Teak · Acoustic UPVC" },
      { id: "modular-kitchen", name: "Vastu Modular Kitchen", tag: "South-East", panoramaUrl: "/panoramas/modular-kitchen.jpg", specs: "Quartz Counters · Concealed Chimney" },
      { id: "terrace-deck", name: "Rooftop Sky Terrace", tag: "Open Deck", panoramaUrl: "/panoramas/sky-terrace.jpg", specs: "Cool-Roof Reflective Coating · Pergola" }
    ],
    civilSpecs: {
      structure: "Seismic Zone-III Earthquake Resistant RCC Frame (IS-456)",
      steel: "TATA Tiscon Fe550D High-Ductility TMT Rebars",
      concrete: "Ultratech M25 Ready-Mix Concrete Matrix",
      vastu: "100% Vastu Compliant Orientation",
      ceiling: "11'6\" Structural Clear Height",
      flooring: "Italian Statuario & Vitrified Slabs",
      handoverTime: "10 Months Guaranteed Handover"
    },
    highlights: [
      "Full 3D visualization and interactive walkthrough prior to construction",
      "Cantilevered balconies with toughened laminated glass railings",
      "Passive cooling vertical architectural louvers reducing direct sun glare",
      "Transparent milestone-based BOQ billing with zero escalation"
    ]
  },
  {
    id: "hms-contemporary-bungalow",
    title: "HMS Contemporary Bungalow",
    img: "/assets/project_villa.png",
    beforeImg: "/assets/video1/ezgif-frame-180.jpg",
    location: "Thillai Nagar, Trichy",
    type: "residential",
    badge: "Luxury Bungalow",
    area: "4,200 Sq.Ft (G+1)",
    year: "2025",
    duration: "11 Months",
    budget: "₹2.2 Crore",
    desc: "South Indian contemporary bungalow incorporating strict Vastu compliance across the master bedroom (South-West) and kitchen (South-East), featuring a custom Burma teak main door and interlocking granite driveway.",
    quote: "Structural inspection verified M25 concrete curing was perfectly done. Quality is visible in every corner.",
    author: "Senthil Kumar, Professor",
    glbModel: "/models/modern_villa_g1.glb",
    modelAuthor: "ABC Builders Architectural Studio",
    cameraOrbit: "0deg 75deg 105%",
    cameraTarget: "auto auto auto",
    rooms360: [
      { id: "living-hall", name: "Double-Height Living Hall", tag: "Ground Floor", panoramaUrl: "/panoramas/living-room.jpg", specs: "12'0\" Clear Height · Italian Marble" },
      { id: "master-suite", name: "Master Bedroom Suite", tag: "First Floor", panoramaUrl: "/panoramas/master-bedroom.jpg", specs: "Burma Teak · Acoustic UPVC" },
      { id: "modular-kitchen", name: "Vastu Modular Kitchen", tag: "South-East", panoramaUrl: "/panoramas/modular-kitchen.jpg", specs: "Quartz Counters · Concealed Chimney" },
      { id: "terrace-deck", name: "Rooftop Sky Terrace", tag: "Open Deck", panoramaUrl: "/panoramas/sky-terrace.jpg", specs: "Cool-Roof Reflective Coating · Pergola" }
    ],
    civilSpecs: {
      structure: "Reinforced Column-Beam RCC Frame (IS-456)",
      steel: "Fe550D High-Ductility TMT Rebars",
      concrete: "Ultratech M25 Grade Ready-Mix Concrete",
      vastu: "East-Facing Entrance & Agni Kitchen Alignment",
      ceiling: "12'0\" Clear Ceiling Height",
      flooring: "Bookmatched Italian Marble & Anti-Skid Granite",
      handoverTime: "11 Months Turnkey Guaranteed Handover"
    },
    highlights: [
      "Thermal-break double-glazed windows reducing ambient noise by 35dB",
      "Rainwater harvesting pit & solar water heater pre-plumbing",
      "Concealed electrical conduits with Legrand modular switches",
      "10-year structural waterproofing warranty on all wet areas"
    ]
  },
  {
    id: "madurai-tech-park-plaza",
    title: "Tallakulam Commercial Plaza",
    img: "/assets/project_office.png",
    beforeImg: "/assets/services_construction.png",
    location: "Tallakulam, Madurai",
    type: "commercial",
    badge: "Commercial & Retail",
    area: "6,500 Sq.Ft (G+2)",
    year: "2024",
    duration: "12 Months",
    budget: "₹3.1 Crore",
    desc: "Modern multi-storey commercial office and retail plaza featuring column-free floor plates, structural glazing facade, motorized shutters, and dedicated basement parking.",
    quote: "Zero downtime and crystal-clear engineering execution. Our showroom opened right on the promised date.",
    author: "Arun Alagappan, Managing Director",
    glbModel: "/models/modern_villa_g1.glb",
    modelAuthor: "ABC Builders Commercial Division",
    cameraOrbit: "0deg 75deg 105%",
    cameraTarget: "auto auto auto",
    rooms360: [
      { id: "living-hall", name: "Double-Height Living Hall", tag: "Ground Floor", panoramaUrl: "/panoramas/living-room.jpg", specs: "12'0\" Clear Height · Italian Marble" },
      { id: "master-suite", name: "Master Bedroom Suite", tag: "First Floor", panoramaUrl: "/panoramas/master-bedroom.jpg", specs: "Burma Teak · Acoustic UPVC" },
      { id: "modular-kitchen", name: "Vastu Modular Kitchen", tag: "South-East", panoramaUrl: "/panoramas/modular-kitchen.jpg", specs: "Quartz Counters · Concealed Chimney" },
      { id: "terrace-deck", name: "Rooftop Sky Terrace", tag: "Open Deck", panoramaUrl: "/panoramas/sky-terrace.jpg", specs: "Cool-Roof Reflective Coating · Pergola" }
    ],
    civilSpecs: {
      structure: "Heavy-Duty Commercial RCC Frame (IS-456)",
      steel: "Fe550D Seismic Grade TMT Steel",
      concrete: "M30 Grade Ready-Mix Concrete",
      vastu: "North-East Commercial Entry Alignment",
      ceiling: "12'6\" Structural Clear Height",
      flooring: "Heavy-Duty Commercial Vitrified Tiles",
      handoverTime: "12 Months Turnkey Handover"
    },
    highlights: [
      "Column-free span design maximizing retail display area",
      "Saint-Gobain solar-control glass curtain wall",
      "Fire-fighting riser & emergency exit staircase compliance",
      "Full TNRERA & municipal building plan approval support"
    ]
  },
  {
    id: "kaveri-sky-apartments",
    title: "Kaveri Boutique Residences",
    img: "/assets/project_apartment.png",
    beforeImg: "/assets/services_design.png",
    location: "RS Puram, Coimbatore",
    type: "residential",
    badge: "Boutique Apartments",
    area: "8,400 Sq.Ft (Stilt+3)",
    year: "2024",
    duration: "14 Months",
    budget: "₹4.2 Crore",
    desc: "Low-density boutique residential apartments designed with cross-ventilated floor plans, stilt car parking, lift shaft, and landscaped terrace garden.",
    quote: "From soil testing to final key handover, ABC Builders maintained complete transparency in billing and quality.",
    author: "Dr. Kavitha Sundaram, Homeowner",
    glbModel: "/models/modern_villa_g1.glb",
    modelAuthor: "ABC Builders Residential Division",
    cameraOrbit: "0deg 75deg 105%",
    cameraTarget: "auto auto auto",
    rooms360: [
      { id: "living-hall", name: "Double-Height Living Hall", tag: "Ground Floor", panoramaUrl: "/panoramas/living-room.jpg", specs: "12'0\" Clear Height · Italian Marble" },
      { id: "master-suite", name: "Master Bedroom Suite", tag: "First Floor", panoramaUrl: "/panoramas/master-bedroom.jpg", specs: "Burma Teak · Acoustic UPVC" },
      { id: "modular-kitchen", name: "Vastu Modular Kitchen", tag: "South-East", panoramaUrl: "/panoramas/modular-kitchen.jpg", specs: "Quartz Counters · Concealed Chimney" },
      { id: "terrace-deck", name: "Rooftop Sky Terrace", tag: "Open Deck", panoramaUrl: "/panoramas/sky-terrace.jpg", specs: "Cool-Roof Reflective Coating · Pergola" }
    ],
    civilSpecs: {
      structure: "Stilt+3 Seismic Zone-III RCC Frame (IS-456)",
      steel: "TATA Tiscon Fe550D TMT Bars",
      concrete: "M25 Grade Ready-Mix Concrete",
      vastu: "100% Vastu Compliant Units",
      ceiling: "10'6\" Clear Height",
      flooring: "4x2 GVT Vitrified Slabs & Granite Staircase",
      handoverTime: "14 Months Guaranteed Handover"
    },
    highlights: [
      "6-passenger Kone/Johnson automatic elevator shaft & backup DG",
      "Covered stilt parking with EV charging conduit provision",
      "28-day cube strength testing & anti-termite soil treatment",
      "Zero hidden charges with itemized milestone schedule"
    ]
  }
];
