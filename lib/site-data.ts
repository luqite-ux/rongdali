import {
  BadgeCheck,
  Factory,
  Fan,
  Flame,
  Gauge,
  Globe2,
  Handshake,
  Layers3,
  Settings2,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";

export const defaultLocale = "en" as const;
export const supportedLocales = ["en"] as const;

export const company = {
  brand: "Rongdali",
  name: "Jiangsu Rongdali Machinery Co., Ltd.",
  adminDisplayName: "江苏荣达利机械有限公司",
  address: "No. 11 Zefu South Road, Qinnan Industrial Park, Yancheng, Jiangsu, China",
  phones: ["+86 139 2181 7777"],
  email: "info@rongdalimachinery.com",
  domain: "www.rongdalimachinery.com",
  tagline: "Custom environmental equipment and industrial heating systems for demanding production sites."
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Applications", href: "/applications" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Quality", href: "/quality" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export const metrics = [
  { value: "30 mu", label: "Factory footprint" },
  { value: "7", label: "Production workshops" },
  { value: "10+", label: "Industrial sectors served" },
  { value: "35 days", label: "Reference lead time" },
  { value: "OEM", label: "Custom equipment support" },
  { value: "RDL", label: "Main equipment series" }
];

export const productFamilies = [
  {
    slug: "drying-equipment",
    title: "Drying Equipment",
    eyebrow: "RDL Dryer Series",
    image: "/assets/drying-equipment.jpg",
    summary: "Single-cylinder and three-cylinder drying equipment for mineral, aggregate, building material, and process production lines.",
    models: ["RDL Single-cylinder Dryer", "RDL Three-cylinder Dryer"],
    applications: ["Manufactured sand", "Aggregate yards", "Cement and building materials", "Mineral processing"],
    advantages: ["Project-based sizing", "Stable heat transfer planning", "Heavy-duty rotary structure", "Line integration support"],
    icon: Workflow
  },
  {
    slug: "powder-separation-equipment",
    title: "Powder Separation Equipment",
    eyebrow: "RDL Separator Series",
    image: "/assets/powder-separator.jpg",
    summary: "High-efficiency powder separation systems for cement, mineral powder, manufactured sand, and building material production.",
    models: ["RDL High-efficiency Three-separation Powder Separator", "RDL Double-rotor Powder Separator", "RDL O-Sepa Powder Separator"],
    applications: ["Cement grinding", "Mineral powder", "Manufactured sand grading", "Building material plants"],
    advantages: ["Selection-focused configuration", "Process efficiency optimization", "Multiple separator structures", "Custom project matching"],
    icon: Gauge
  },
  {
    slug: "dust-collection-equipment",
    title: "Dust Collection Equipment",
    eyebrow: "RDL Filter Systems",
    image: "/assets/dust-collector.jpg",
    summary: "Baghouse and pulse dust collection equipment for industrial gas and dust treatment in production environments.",
    models: ["RDL Air-box Pulse Dust Collector", "RDL Low-pressure Long-bag Dust Collector", "RDL Standalone Bag Dust Collector"],
    applications: ["Industrial dust treatment", "Cement plants", "Steel and boiler facilities", "Workshop emission points"],
    advantages: ["Site-oriented structure", "Multiple filter formats", "Maintenance access planning", "System configuration support"],
    icon: Fan
  },
  {
    slug: "ceramic-heater-band",
    title: "Ceramic Heater Band",
    eyebrow: "Industrial Heating",
    image: "/assets/ceramic-heater-band.png",
    summary: "Stainless-steel shell heater bands with ceramic insulation and resistance wire, shaped for flexible installation on industrial equipment.",
    models: ["Custom ceramic heater band", "Non-standard ceramic heating ring"],
    applications: ["Plastic machinery", "Extrusion equipment", "Industrial heating sections", "Custom thermal equipment"],
    advantages: ["Flexible installation", "Fast heat transfer", "Good insulation", "Size and specification customization"],
    icon: Flame
  },
  {
    slug: "cast-aluminum-heater",
    title: "Cast Aluminum Heater",
    eyebrow: "Die-cast Heating Body",
    image: "/assets/cast-aluminum-heater.jpg",
    video: "/videos/cast-aluminum-heater.mp4",
    summary: "Tubular electric heating elements cast into aluminum alloy bodies for mold heads, plastic machinery, cable machinery, and process equipment.",
    models: ["Custom cast aluminum heater", "Mold-head cast heater"],
    applications: ["Plastic machinery", "Mold heads", "Cable machinery", "Chemical and rubber equipment"],
    advantages: ["Good thermal insulation", "Strong mechanical performance", "Die-cast forming", "150-450 C application range"],
    icon: Sparkles
  },
  {
    slug: "electric-heater",
    title: "Electric Heater",
    eyebrow: "Tubular Heating Elements",
    image: "/assets/electric-heater.jpg",
    summary: "Tubular electric heaters with high-temperature resistance wire and compacted magnesium oxide insulation for efficient industrial heating.",
    models: ["Tubular electric heater", "Custom industrial electric heater"],
    applications: ["Process equipment", "Air heating", "Liquid heating", "Thermal systems"],
    advantages: ["Advanced tube structure", "Efficient heat output", "Insulated heat conduction", "Custom configuration support"],
    icon: Flame
  },
  {
    slug: "air-duct-heater",
    title: "Air Duct Heater",
    eyebrow: "Duct Air Heating",
    image: "/assets/air-duct-heater.jpg",
    summary: "Air duct heaters built with multiple tubular electric elements, cylinder body, fan, and control system for uniform air heating.",
    models: ["Custom duct air heater", "Process air duct heater"],
    applications: ["Ventilation air heating", "Industrial drying air", "Process air channels", "Equipment pre-heating"],
    advantages: ["Uniform airflow heating", "Control system matching", "Multiple heating elements", "Project-specific structure"],
    icon: Fan
  },
  {
    slug: "pipeline-air-heater",
    title: "Pipeline Air Heater",
    eyebrow: "Gas Pre-heating",
    image: "/assets/pipeline-air-heater.jpg",
    summary: "Pipeline heaters installed before process equipment to pre-heat nitrogen, compressed air, hydrogen, and other industrial media.",
    models: ["Pipeline air heater", "Custom gas pre-heater"],
    applications: ["Nitrogen pre-heating", "Compressed air heating", "Hydrogen process heating", "Energy-saving process lines"],
    advantages: ["Direct pre-heating", "Energy-use optimization", "Circulating high-temperature operation", "Control system integration"],
    icon: Settings2
  },
  {
    slug: "thermal-oil-furnace-heater",
    title: "Thermal Oil Furnace Heater",
    eyebrow: "Heat Transfer Oil System",
    image: "/assets/thermal-oil-heater.jpg",
    video: "/videos/thermal-oil-heater.mp4",
    summary: "Thermal oil electric heating equipment for chemical, chemical fiber, food, aviation, and air-conditioning applications requiring high operating temperatures.",
    models: ["Thermal oil electric heater", "Heat transfer oil furnace heater"],
    applications: ["Chemical production", "Chemical fiber", "Food equipment", "Air-conditioning and aviation support"],
    advantages: ["High-temperature heating", "Lower working pressure", "Temperature control matching", "Safety detection configuration"],
    icon: Flame
  }
];

export const lineFlow = ["Requirement Review", "Model Selection", "Custom Engineering", "Fabrication", "Inspection", "Packing", "Technical Handover"];

export const capabilityCards = [
  {
    title: "Custom Equipment Engineering",
    body: "Rongdali focuses on non-standard equipment, matching product structure, material, heating method, and system layout to each project.",
    icon: Layers3
  },
  {
    title: "Environmental Equipment Manufacturing",
    body: "RDL dryer, separator, dust collection, and conveying systems support cement, steel, boiler, building material, and metallurgy projects.",
    icon: Factory
  },
  {
    title: "Industrial Heating Products",
    body: "Ceramic, cast aluminum, electric, duct, pipeline, and thermal oil heaters cover multiple process heating scenarios.",
    icon: Flame
  },
  {
    title: "B2B Technical Communication",
    body: "Inquiries are guided toward specifications, application conditions, quantity, destination, and technical document requirements.",
    icon: Handshake
  }
];

export const qualityItems = [
  { title: "Process Quality Control", icon: ShieldCheck },
  { title: "Outgoing Inspection Reports", icon: BadgeCheck },
  { title: "Technical Data On Request", icon: Layers3 },
  { title: "Third-Party Inspection Coordination", icon: Globe2 }
];

export const galleryImages = [
  { src: "/assets/factory-aerial.jpg", alt: "Rongdali factory aerial view", label: "Factory aerial view" },
  { src: "/assets/factory-campus.jpg", alt: "Rongdali factory campus", label: "Factory campus" },
  { src: "/assets/factory-gate.jpg", alt: "Rongdali factory gate", label: "Factory entrance" },
  { src: "/assets/workshop-1.jpg", alt: "Rongdali workshop equipment", label: "Workshop equipment" },
  { src: "/assets/workshop-2.jpg", alt: "Rongdali fabrication workshop", label: "Fabrication workshop" },
  { src: "/assets/honors.jpg", alt: "Rongdali honors display", label: "Honors display" },
  { src: "/assets/quality-certificate.jpg", alt: "Rongdali management certificate", label: "Certificate" },
  { src: "/assets/ceramic-heater-band.png", alt: "Rongdali ceramic heater bands", label: "Ceramic heater bands" }
];

export const faqItems = [
  {
    question: "Which product categories can Rongdali provide?",
    answer: "Rongdali provides RDL drying equipment, powder separators, dust collection systems, conveying-related environmental equipment, and industrial heating products including ceramic, cast aluminum, electric, duct, pipeline, and thermal oil heaters."
  },
  {
    question: "Can the equipment be customized?",
    answer: "Yes. The factory mainly supports customized and non-standard equipment. Buyers can share dimensions, materials, process conditions, operating temperature, airflow or medium details, and layout requirements."
  },
  {
    question: "What industries are suitable for Rongdali equipment?",
    answer: "The source materials reference power, cement, steel, boilers, building materials, non-ferrous metallurgy, chemical production, grain processing, mining, manufactured sand, and aggregate yards."
  },
  {
    question: "What is the minimum order quantity?",
    answer: "The reference MOQ is one set. Final configuration depends on product type, size, quantity, and project requirements."
  },
  {
    question: "What information should I provide for an inquiry?",
    answer: "Please provide the product category, model or target application, dimensions, material, working temperature, medium, quantity, destination country, and any drawings or technical documents."
  },
  {
    question: "Can inspection documents be discussed before shipment?",
    answer: "Yes. Available technical parameter sheets, equipment configuration sheets, outgoing inspection reports, and third-party inspection coordination can be discussed during project communication."
  },
  {
    question: "What is the reference production lead time?",
    answer: "For suitable custom orders, the source materials reference about 35 working days. Actual timing depends on specification complexity and production schedule."
  }
];
