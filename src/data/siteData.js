export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Enquiry", href: "#enquiry" },
];

export const PRODUCTS = [
  {
    id: "puffs",
    number: "01",
    name: "Puffs",
    tagline: "Air-Light Crunch. Bold Savory Seasoning.",
    description:
      "Precision-extruded corn and grain puffs engineered for an effortless melt-in-mouth crunch, coated evenly with vibrant masala, cheese, and tangy spice blends.",
    image: "/images/prod-puffs.jpg",
    accentColor: "#FF7518",
    bgTint: "rgba(255, 117, 24, 0.16)",
    badge: "Extruded & Baked",
    highlights: ["Uniform airy crispness", "Even spice adhesion", "Rich savory & masala profiles"],
    formats: ["Classic Masala Puffs", "Cheddar Cheese Puffs", "Tangy Tomato Puffs", "Pudina & Herb Puffs"],
  },
  {
    id: "namkeen",
    number: "02",
    name: "Namkeen",
    tagline: "Timeless Indian Heritage in Every Strand.",
    description:
      "Authentic besan sev, crispy aloo bhujia, spiced boondi, and roasted lentil classics crafted with balanced spice tempering and consistent crispness across batches.",
    image: "/images/prod-namkeen.jpg",
    accentColor: "#FFC928",
    bgTint: "rgba(255, 201, 40, 0.15)",
    badge: "Traditional Craft",
    highlights: ["Signature gram-flour crisp", "Aromatic roasted whole spices", "Balanced savory finish"],
    formats: ["Aloo Bhujia", "Ratlami & Fine Sev", "Masala Boondi", "Moong Dal & Chana"],
  },
  {
    id: "mixture",
    number: "03",
    name: "Mixture",
    tagline: "A Symphony of Textures & Layered Spices.",
    description:
      "Carefully proportioned medleys combining crunchy sev, crisp flattened rice, roasted peanuts, split pulses, and fragrant curry leaves for complex regional flavors.",
    image: "/images/prod-mixture.jpg",
    accentColor: "#A81717",
    bgTint: "rgba(168, 23, 23, 0.22)",
    badge: "Multi-Texture Blend",
    highlights: ["Harmonized ingredient ratios", "Hand-picked spice notes", "Distinctive regional profiles"],
    formats: ["Khatta Meetha Mixture", "All-in-One Navratan", "Teekha Madrasi Mix", "Cornflakes Chivda"],
  },
  {
    id: "extruded",
    number: "04",
    name: "Kurkure-Style Extruded Snacks",
    tagline: "High-Impact Ridge Crunch. Fiery Masala Zest.",
    description:
      "Textured, irregularly twisted corn collets produced via high-shear extrusion for an unmistakable crackle and bold chili-lime, tangy masala, and smoky seasoning impact.",
    image: "/images/prod-extruded.jpg",
    accentColor: "#FF7518",
    bgTint: "rgba(255, 117, 24, 0.18)",
    badge: "High-Shear Crunch",
    highlights: ["Intense audible crunch", "Deep flavor-locking ridges", "Zesty masala & chili variants"],
    formats: ["Masala Munch Twists", "Chilli Chatka Sticks", "Tangy Tomato Curls", "Green Chutney Twists"],
  },
  {
    id: "ready-to-eat",
    number: "05",
    name: "Other Ready-to-Eat Snacks",
    tagline: "Everyday Companions. Ready Anytime.",
    description:
      "A versatile portfolio of crispy rings, spiced pellets, crunchy wafers, and savory bites formulated for reliable shelf stability and crowd-pleasing snacking.",
    image: "/images/prod-rte.jpg",
    accentColor: "#FFC928",
    bgTint: "rgba(255, 201, 40, 0.14)",
    badge: "Versatile Portfolio",
    highlights: ["Broad consumer appeal", "Consistent bite & texture", "Hygienic sealed freshness"],
    formats: ["Crispy Masala Rings", "3D Fryums & Pellets", "Spiced Corn Chips", "Savory Tea-Time Bites"],
  },
];

export const MANUFACTURING_STAGES = [
  {
    step: "01",
    title: "Raw Material Selection",
    subtitle: "Foundation of Pure Flavor",
    description:
      "Every batch begins with careful sourcing and visual screening of golden pulses, select corn grits, edible oils, and aromatic whole spices before entering production.",
    image: "/images/mfg-raw.jpg",
    accent: "#FFC928",
    bgColor: "#1D1914",
    iconName: "Wheat",
  },
  {
    step: "02",
    title: "Processing",
    subtitle: "Precision Blending & Tempering",
    description:
      "Grains, flours, and spice formulations are milled, conditioned, and blended with controlled moisture and temperature to establish uniform texture.",
    image: "/images/mfg-process.jpg",
    accent: "#FF7518",
    bgColor: "#211813",
    iconName: "Sliders",
  },
  {
    step: "03",
    title: "Manufacturing",
    subtitle: "Controlled Extrusion & Frying",
    description:
      "Modern extrusion lines, continuous fryers, and rotary seasoning tumblers shape, puff, and coat every snack for signature crunch and rich seasoning distribution.",
    image: "/images/mfg-process.jpg",
    accent: "#A81717",
    bgColor: "#241313",
    iconName: "Flame",
  },
  {
    step: "04",
    title: "Quality Inspection",
    subtitle: "Consistency at Every Checkpoint",
    description:
      "Dedicated quality checks monitor crispness, seasoning balance, visual uniformity, and hygiene standards so every batch matches brand expectations.",
    image: "/images/mfg-quality.jpg",
    accent: "#FFC928",
    bgColor: "#1C1A16",
    iconName: "ShieldCheck",
  },
  {
    step: "05",
    title: "Packaging & Dispatch",
    subtitle: "Sealed Freshness for Distribution",
    description:
      "Automated form-fill-seal packaging protects crunch and aroma inside barrier laminates, readying cartons smoothly for regional and national dispatch.",
    image: "/images/mfg-raw.jpg",
    accent: "#FF7518",
    bgColor: "#171717",
    iconName: "PackageCheck",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Quality-Focused Production",
    description:
      "Disciplined ingredient selection and monitored production workflows ensure dependable standards across every snack line.",
    iconName: "Award",
    accent: "#FFC928",
  },
  {
    title: "Product Variety",
    description:
      "From airy extruded puffs and twisted collets to classic namkeen and layered mixtures, a unified range built for diverse palates.",
    iconName: "Layers",
    accent: "#FF7518",
  },
  {
    title: "Consistent Taste",
    description:
      "Calibrated spice blending and controlled tumbling deliver the exact flavor harmony and crunch consumers expect in every pack.",
    iconName: "Sparkles",
    accent: "#A81717",
  },
  {
    title: "Hygiene Practices",
    description:
      "Clean stainless-steel processing zones, food-grade handling protocols, and routine sanitation keep safety central to our operations.",
    iconName: "ShieldCheck",
    accent: "#FFC928",
  },
  {
    title: "Packaging Excellence",
    description:
      "Protective multi-layer barrier sealing preserves crispness, aroma, and shelf appeal from our facility to retail shelves.",
    iconName: "Package",
    accent: "#FF7518",
  },
  {
    title: "Customer Satisfaction",
    description:
      "Responsive B2B partnerships, transparent communication, and reliable fulfillment tailored for distributors and trade partners.",
    iconName: "HeartHandshake",
    accent: "#A81717",
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Golden Cheese & Masala Puffs",
    category: "Puffs",
    image: "/images/prod-puffs.jpg",
    aspect: "tall",
  },
  {
    id: 2,
    title: "Fiery Spice Macro Crunch",
    category: "Extruded",
    image: "/images/gallery-masala-macro.jpg",
    aspect: "tall",
  },
  {
    id: 3,
    title: "Classic Sev & Bhujia Heritage",
    category: "Namkeen",
    image: "/images/prod-namkeen.jpg",
    aspect: "wide",
  },
  {
    id: 4,
    title: "Artisanal Spice & Grain Craft",
    category: "Namkeen",
    image: "/images/about-craft.jpg",
    aspect: "tall",
  },
  {
    id: 5,
    title: "Khatta Meetha & Peanut Mixture",
    category: "Mixture",
    image: "/images/prod-mixture.jpg",
    aspect: "square",
  },
  {
    id: 6,
    title: "Twisted Kurkure-Style Collets",
    category: "Extruded",
    image: "/images/prod-extruded.jpg",
    aspect: "wide",
  },
  {
    id: 7,
    title: "Automated Processing & Seasoning",
    category: "Manufacturing",
    image: "/images/mfg-process.jpg",
    aspect: "wide",
  },
  {
    id: 8,
    title: "Ready-to-Eat Savory Assortment",
    category: "Ready-to-Eat",
    image: "/images/prod-rte.jpg",
    aspect: "square",
  },
  {
    id: 9,
    title: "Quality Inspection Line",
    category: "Manufacturing",
    image: "/images/mfg-quality.jpg",
    aspect: "wide",
  },
  {
    id: 10,
    title: "Raw Grain & Spice Selection",
    category: "Manufacturing",
    image: "/images/mfg-raw.jpg",
    aspect: "square",
  },
];
