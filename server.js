require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock Product Database representing internal ERP/PIM data
const productDatabase = [
  {
    id: "prod-x200-a",
    name: "Industrial Motor X200-A",
    modelNumber: "X200-A",
    category: "Motors & Drives",
    power: "2 HP",
    voltage: "230V",
    phase: "Single Phase",
    speed: "1725 RPM",
    frame: "56C",
    enclosure: "TEFC",
    status: "Active",
    reliabilityScore: 96,
    manufacturer: "IndusCorp",
    shaftDiameter: "1/2 inch",
    weight: "28 lbs",
    currentRating: "9.2 A",
    description: "Premium single-phase capacitor-start industrial duty motor for pumps, compressors, and general machinery."
  },
  {
    id: "prod-x200-b",
    name: "Industrial Motor X200-B",
    modelNumber: "X200-B",
    category: "Motors & Drives",
    power: "2 HP",
    voltage: "460V",
    phase: "Three Phase",
    speed: "3450 RPM",
    frame: "56C",
    enclosure: "TEFC",
    status: "Active",
    reliabilityScore: 98,
    manufacturer: "IndusCorp",
    shaftDiameter: "5/8 inch",
    weight: "26 lbs",
    currentRating: "4.8 A",
    description: "High-speed three-phase energy-efficient motor tailored for automated high-volume fluid pumps."
  },
  {
    id: "prod-x150",
    name: "Compact Industrial Motor X150",
    modelNumber: "X150-M",
    category: "Motors & Drives",
    power: "1.5 HP",
    voltage: "230V",
    phase: "Single Phase",
    speed: "1725 RPM",
    frame: "56",
    enclosure: "ODP",
    status: "Active",
    reliabilityScore: 89,
    manufacturer: "IndusCorp",
    shaftDiameter: "1/2 inch",
    weight: "22 lbs",
    currentRating: "7.1 A",
    description: "Open drip-proof general-purpose motor for indoor applications with mild load requirements."
  },
  {
    id: "prod-p300",
    name: "Heavy-Duty Centrifugal Water Pump P300",
    modelNumber: "P300-X",
    category: "Pumps & Fluids",
    power: "2 HP required",
    voltage: "230V / 460V Dual",
    phase: "Three Phase / Single Phase compatible",
    frame: "56C Flange",
    flowRate: "120 GPM",
    maxHead: "90 ft",
    status: "Active",
    manufacturer: "AquaFlow",
    shaftDiameter: "5/8 inch (Input)",
    inletSize: "2 inch NPT",
    outletSize: "1.5 inch NPT",
    weight: "34 lbs",
    description: "High-performance cast iron centrifugal pump. Standardized coupling compatible with 56C NEMA face motors."
  },
  {
    id: "prod-abc100",
    name: "Vintage Industrial Motor ABC-100",
    modelNumber: "ABC-100",
    category: "Motors & Drives",
    power: "2 HP",
    voltage: "230V",
    phase: "Single Phase",
    speed: "1725 RPM",
    frame: "56 (Footed)",
    enclosure: "ODP",
    status: "Discontinued",
    reliabilityScore: 68,
    manufacturer: "LegacyParts",
    shaftDiameter: "1/2 inch",
    weight: "35 lbs",
    description: "Standard efficiency single phase motor released in 1998. Discontinued in 2018. Parts obsolete."
  },
  {
    id: "prod-xyz200",
    name: "Modern Industrial Motor XYZ-200",
    modelNumber: "XYZ-200",
    category: "Motors & Drives",
    power: "2 HP",
    voltage: "230V",
    phase: "Single Phase",
    speed: "1725 RPM",
    frame: "56C (C-Face & Footed Combined)",
    enclosure: "TEFC",
    status: "Active",
    reliabilityScore: 97,
    manufacturer: "IndusCorp",
    shaftDiameter: "5/8 inch",
    weight: "29 lbs",
    description: "Premium efficiency TEFC single-phase motor. Direct mounting successor to older 56 NEMA configurations."
  },
  {
    id: "prod-vfd900",
    name: "Variable Frequency Drive VFD-900",
    modelNumber: "VFD-900",
    category: "Motors & Drives",
    power: "Up to 5 HP",
    voltage: "230V / 460V Input",
    phase: "Three Phase Output",
    controlType: "Sensorless Vector Control",
    status: "Active",
    reliabilityScore: 99,
    manufacturer: "IndusCorp",
    weight: "6 lbs",
    description: "Advanced dynamic motor controller with built-in MODBUS communication and dual-rating safety filters."
  }
];

// Mock API endpoints to simulate Agent work

// 1. DASHBOARD GENERAL STATS
app.get('/api/dashboard', (req, res) => {
  res.json({
    stats: {
      analyzedProducts: 148,
      duplicatesFound: 32,
      conflictsDetected: 14,
      compatibleMatches: 84,
      obsoleteProducts: 19,
      replacementsRecommended: 17
    },
    intelligenceScore: 86,
    scoreBreakdown: {
      completeness: 92,
      consistency: 78,
      confidence: 94,
      reliability: 88
    },
    categoryDistribution: [
      { name: "Motors & Drives", count: 68 },
      { name: "Pumps & Fluids", count: 42 },
      { name: "Sensors & Controllers", count: 24 },
      { name: "Valves & Actuators", count: 14 }
    ],
    conflictSeverity: [
      { severity: "High (Voltage/Power)", count: 3 },
      { severity: "Medium (Dimensions/Mounting)", count: 7 },
      { severity: "Low (Model Names/Labels)", count: 4 }
    ],
    compatibilityDistribution: [
      { scoreRange: "90-100% (Direct)", count: 52 },
      { scoreRange: "70-89% (Adapter Required)", count: 22 },
      { scoreRange: "Below 70% (Incompatible)", count: 10 }
    ]
  });
});

// 2. ANALYZE & EXTRACT ENGINE (Covers Extraction, Identity, and Validation Agents)
app.post('/api/analyze', (req, res) => {
  const { inputType, inputText, modelNumber } = req.body;
  
  // Default parsing logic
  let targetModel = (modelNumber || inputText || "X200-A").trim().toUpperCase();
  
  // Simulate extraction console steps
  const extractionLogs = [
    "Initializing Extraction Agent: Locating source streams...",
    "Scanning product documents and parsing metadata...",
    "Extracting NEMA frame, power (HP), and input voltage vectors...",
    "Contacting Identity Agent: Cross-referencing database repository...",
    "Contacting Validation Agent: Performing structural integrity check...",
    "Checking specifications against known supplier feeds...",
    "Assembling unified Product Intelligence Profile..."
  ];

  // Logic to mock different products based on input
  if (targetModel.includes("ABC-100") || targetModel.includes("ABC100")) {
    // Obsolete Scenario
    return res.json({
      logs: extractionLogs,
      profile: {
        name: "Vintage Industrial Motor ABC-100",
        modelNumber: "ABC-100",
        category: "Motors & Drives",
        power: "2 HP",
        voltage: "230V",
        status: "Discontinued",
        confidence: 98,
        description: "Standard efficiency single phase motor released in 1998. Discontinued in 2018."
      },
      matches: [
        { name: "Vintage Industrial Motor ABC-100 (DB Record)", score: 100, status: "Same Product", why: "Exact model number matching legacy production lines." },
        { name: "Modern Motor XYZ-200", score: 94, status: "Newer Replacement", why: "Identical electrical load specs, updated TEFC chassis and standard mounting compatibility." }
      ],
      conflicts: [],
      explainWhyMatch: [
        "Model number match (ABC-100 vs ABC-100 catalog entries).",
        "Legacy catalog specs map perfectly with recorded inventory dimensions.",
        "Verified as obsolete index catalog item of LegacyParts."
      ]
    });
  }
  
  // Default to X200-A Motor (The standard incomplete/conflict scenario)
  const websitePower = "2 HP";
  const catalogPower = "1.5 HP";
  const distributorPower = "2 HP";

  res.json({
    logs: extractionLogs,
    profile: {
      name: "Industrial Motor X200-A",
      modelNumber: "X200-A",
      category: "Motors & Drives",
      power: "2 HP",
      voltage: "230V",
      status: "Active",
      confidence: 94,
      description: "Premium single-phase capacitor-start industrial duty motor."
    },
    matches: [
      { name: "X200 Industrial Motor", score: 94, status: "Same Product", why: "Model number sequence matches X200 series, same footprint, power, and voltage." },
      { name: "X200-B Motor", score: 82, status: "Possible Variant", why: "Different operating speed (3450 RPM vs 1725 RPM) and three-phase connection layout." },
      { name: "X150 Motor", score: 61, status: "Different Product", why: "Lower horsepower (1.5 HP) and Open Drip Proof (ODP) structural rating." }
    ],
    explainWhyMatch: [
      "High match score for X200 Industrial Motor based on 94% confidence.",
      "Model number prefix match ('X200' match group).",
      "Identical physical mounting footprints (NEMA 56C).",
      "Unified performance metrics (230V, 1725 RPM, TEFC housing)."
    ],
    conflicts: [
      {
        attribute: "Power (HP)",
        websiteValue: websitePower,
        catalogValue: catalogPower,
        distributorValue: distributorPower,
        severity: "Medium",
        status: "CONFLICT DETECTED",
        aiRecommendation: websitePower,
        confidence: 92,
        reasoning: "The 1.5 HP specification in the 'Old Catalog' belongs to the legacy V1 design docs. Physical test data and product shipments after Q1 2024 conform to the updated 2 HP specification found on the website and distributor sheets."
      }
    ]
  });
});

// 3. COMPATIBILITY ANALYZER (Covers Compatibility and Explainability Agents)
app.post('/api/compare', (req, res) => {
  const { productAId, productBId } = req.body;
  
  const prodA = productDatabase.find(p => p.id === productAId) || productDatabase[0];
  const prodB = productDatabase.find(p => p.id === productBId) || productDatabase[3];

  let score = 50;
  let matches = [];
  let attentions = [];
  let recommendation = "";
  let connectionData = {};

  // Compatibility logic based on selected pairs
  if (prodA.modelNumber === "X200-A" && prodB.modelNumber === "P300-X") {
    // Motor X200-A and Pump P300-X
    score = 87;
    matches = [
      { spec: "Voltage Match", detail: "Motor (230V Single Phase) maps with Pump's dual support framework." },
      { spec: "Power Match", detail: "Motor produces 2 HP, which matches the required pump input load (2 HP)." },
      { spec: "Flange Standard", detail: "Both follow NEMA 56C standard configuration." }
    ];
    attentions = [
      { spec: "Shaft Diameter Adapter Needed", detail: "Motor shaft is 1/2 inch, while Pump input requires 5/8 inch coupling size." }
    ];
    recommendation = "Products are fully compatible but require a 5/8-inch to 1/2-inch mechanical shaft coupling adapter to connect correctly.";
    connectionData = {
      sourceNode: "Motor X200-A [1/2\" Shaft]",
      targetNode: "Pump P300-X [5/8\" Input]",
      connectorType: "Shaft Coupling Adapter (5/8\" to 1/2\")",
      voltageLink: "230V AC Grid",
      flangeMount: "NEMA 56C Direct Bolt"
    };
  } else if (prodA.modelNumber === "X200-B" && prodB.modelNumber === "P300-X") {
    // Motor X200-B (Three Phase) and Pump P300-X
    score = 95;
    matches = [
      { spec: "Voltage Match", detail: "Motor operates at 460V (Three Phase) matching Pump maximum efficiency configuration." },
      { spec: "Power Suitability", detail: "Motor capacity (2 HP) meets target requirements." },
      { spec: "Mechanical Shaft Match", detail: "Both share a 5/8 inch shaft configuration. Direct fit." },
      { spec: "Mounting Face Alignment", detail: "NEMA 56C alignment matches exactly." }
    ];
    attentions = [];
    recommendation = "Excellent pairing. Direct physical and electrical connection possible. No mechanical modifications required.";
    connectionData = {
      sourceNode: "Motor X200-B [5/8\" Shaft]",
      targetNode: "Pump P300-X [5/8\" Input]",
      connectorType: "Direct Keyed Coupling",
      voltageLink: "460V 3-Phase Grid",
      flangeMount: "NEMA 56C Face-to-Face Bolt"
    };
  } else if (prodA.modelNumber === "ABC-100" && prodB.modelNumber === "P300-X") {
    // Obsolete Motor ABC-100 and Pump P300-X
    score = 72;
    matches = [
      { spec: "Power Match", detail: "Legacy motor (2 HP) provides equivalent load ratings." },
      { spec: "Voltage Match", detail: "230V single-phase aligns with pump voltage threshold." }
    ];
    attentions = [
      { spec: "Mounting Face Conflict", detail: "ABC-100 is Footed-only (NEMA 56); P300-X requires a C-Face flange mount." },
      { spec: "Shaft Mismatch", detail: "Legacy motor shaft is 1/2 inch; pump requires 5/8 inch." }
    ];
    recommendation = "Conversion required. You will need a NEMA 56-to-56C frame adapter plate and a 1/2\" to 5/8\" shaft coupling.";
    connectionData = {
      sourceNode: "Vintage ABC-100 [Footed Only]",
      targetNode: "Pump P300-X [Flange Input]",
      connectorType: "Foot-to-Face Adapter Plate + Coupling",
      voltageLink: "230V AC Line",
      flangeMount: "Custom Adaptor Plate Required"
    };
  } else {
    // Default compatibility
    score = 65;
    matches = [
      { spec: "Standard Power Check", detail: "Power levels are in close threshold range." }
    ];
    attentions = [
      { spec: "System Check Requested", detail: "General specification pairing has manual inspection recommendations." }
    ];
    recommendation = "Verify operating speeds, flange offsets, and electrical specifications with our engineering manuals.";
    connectionData = {
      sourceNode: `${prodA.name}`,
      targetNode: `${prodB.name}`,
      connectorType: "Standard Interface Link",
      voltageLink: "Check Manual Voltages",
      flangeMount: "Align Frame Layouts"
    };
  }

  res.json({
    score,
    matches,
    attentions,
    recommendation,
    connectionData,
    productA: prodA,
    productB: prodB
  });
});

// 4. OBSOLETE PRODUCT REPLACEMENT ENGINE (Covers Replacement and Explainability Agents)
app.post('/api/replacement', (req, res) => {
  const { obsoleteModel } = req.body;
  
  let target = (obsoleteModel || "").trim().toUpperCase();
  
  // Default lookup to simulate replacement engine
  if (target.includes("ABC") || target.includes("100")) {
    res.json({
      obsoleteProduct: {
        name: "Vintage Industrial Motor ABC-100",
        modelNumber: "ABC-100",
        status: "Discontinued / Obsolete",
        specs: { power: "2 HP", voltage: "230V", speed: "1725 RPM", frame: "56 (Footed)", efficiency: "Standard (78%)", shaft: "1/2 inch" }
      },
      replacementProduct: {
        name: "Modern Industrial Motor XYZ-200",
        modelNumber: "XYZ-200",
        status: "Active",
        specs: { power: "2 HP", voltage: "230V", speed: "1725 RPM", frame: "56C (C-Face + Footed)", efficiency: "Premium (89.5%)", shaft: "5/8 inch" }
      },
      matchScore: 94,
      specsComparison: [
        { spec: "Power", oldVal: "2 HP", newVal: "2 HP", match: true, note: "Perfect electrical load replacement." },
        { spec: "Voltage", oldVal: "230V", newVal: "230V", match: true, note: "Identical grid connection requirements." },
        { spec: "Operating Speed", oldVal: "1725 RPM", newVal: "1725 RPM", match: true, note: "Matches mechanical gear ratio." },
        { spec: "Frame size", oldVal: "NEMA 56", newVal: "NEMA 56C (Combo)", match: true, note: "XYZ-200 includes mounting feet matching the older ABC-100 pattern, plus a C-Face flange." },
        { spec: "Efficiency Rating", oldVal: "Standard (78%)", newVal: "Premium (89.5%)", match: true, note: "Upgraded. Lower heat emission, reduces power draw." },
        { spec: "Shaft Diameter", oldVal: "1/2 inch", newVal: "5/8 inch", match: false, note: "Warning: Shaft is slightly larger. Requires coupling adapter or pump hub modification." }
      ],
      warnings: [
        "Minor connector modification required: The replacement motor features a 5/8 inch output shaft compared to the original 1/2 inch shaft on the ABC-100. A standard replacement coupler is required."
      ],
      aiExplanation: "The XYZ-200 is selected as the optimal replacement because it provides matching electrical specs (2 HP, 230V, Single-Phase) and a combo mounting system (NEMA 56C with base feet) that aligns directly with the older ABC-100 footprint. The modern motor upgrades the enclosure rating to TEFC (Totally Enclosed Fan Cooled) for longer operating life compared to the legacy ODP layout."
    });
  } else if (target.includes("VFD") || target.includes("500")) {
    res.json({
      obsoleteProduct: {
        name: "Analog Variable Frequency Drive VFD-500",
        modelNumber: "VFD-500",
        status: "Discontinued",
        specs: { power: "Up to 3 HP", voltage: "230V", control: "V/Hz Control", comms: "Analog Dial Only", efficiency: "Standard" }
      },
      replacementProduct: {
        name: "Variable Frequency Drive VFD-900",
        modelNumber: "VFD-900",
        status: "Active",
        specs: { power: "Up to 5 HP", voltage: "230V / 460V", control: "Sensorless Vector Control", comms: "MODBUS / Analog / Ethernet", efficiency: "Improved" }
      },
      matchScore: 91,
      specsComparison: [
        { spec: "Power Output", oldVal: "Up to 3 HP", newVal: "Up to 5 HP", match: true, note: "Exceeds legacy load capabilities; fully back-compatible." },
        { spec: "Voltage Input", oldVal: "230V", newVal: "230V / 460V Dual", match: true, note: "Supports existing 230V input feeds." },
        { spec: "Control Type", oldVal: "V/Hz Control", newVal: "Sensorless Vector Control", match: true, note: "Provides significantly better torque response." },
        { spec: "Dimensions", oldVal: "7.2\" x 4.1\" x 5.5\"", newVal: "5.8\" x 3.5\" x 4.8\"", match: true, note: "Slightly smaller footprint. Easily fits in existing enclosures." }
      ],
      warnings: [
        "Parameter Mapping required: Analog dial signals on VFD-500 will need to be mapped to the digital terminals on the VFD-900 controller."
      ],
      aiExplanation: "VFD-900 is the recommended upgrade. It supports the same 230V input phase, handles 3 HP loads with ease, and sits inside a smaller physical chassis. It introduces digital modbus tracking which allows connection to the factory SCADA grid."
    });
  } else {
    // General fallback
    res.json({
      obsoleteProduct: {
        name: `Obsolete Product Catalog Target`,
        modelNumber: target,
        status: "Legacy / Discontinued",
        specs: { power: "N/A", voltage: "N/A", status: "Outdated" }
      },
      replacementProduct: {
        name: "Industrial Motor X200-A",
        modelNumber: "X200-A",
        status: "Active",
        specs: { power: "2 HP", voltage: "230V", frame: "56C", status: "Active" }
      },
      matchScore: 78,
      specsComparison: [
        { spec: "Check specs manually", oldVal: "Legacy Standard", newVal: "Modern Standard", match: true, note: "Select specific models to view direct matching details." }
      ],
      warnings: [
        "Please inspect structural drawings and electrical interfaces for custom retrofitting."
      ],
      aiExplanation: "No exact legacy mapping found for this model code. Based on NEMA standard defaults, the Industrial Motor X200-A has been selected as the standard generic reference."
    });
  }
});

// 5. DEMO SCENARIO DATA
app.get('/api/demo-data', (req, res) => {
  res.json({
    steps: [
      {
        id: "step-1",
        title: "Scan Incomplete Product",
        description: "Upload dynamic specifications sheet containing corrupted and missing model definitions.",
        actionName: "Analyze Incomplete Motor",
        input: { modelNumber: "X200-A" }
      },
      {
        id: "step-2",
        title: "Identify Product & Detect Duplicates",
        description: "AI cross-references ERP database to isolate model variance and calculate confidence scores.",
        actionName: "View Duplicate Check",
        highlightTab: "identity"
      },
      {
        id: "step-3",
        title: "Isolate Specification Conflicts",
        description: "Compare website specs against obsolete warehouse database records. Expose conflict, evaluate and auto-resolve discrepancy.",
        actionName: "Review Conflict Details",
        highlightTab: "conflicts"
      },
      {
        id: "step-4",
        title: "Evaluate System Compatibility",
        description: "Test compatibility between the extracted motor and an active industrial Water Pump P300. Check fit metrics.",
        actionName: "Test Pump Compatibility",
        input: { prodA: "prod-x200-a", prodB: "prod-p300" }
      },
      {
        id: "step-5",
        title: "Obsolete Part Replacement Match",
        description: "Identify that a legacy motor (ABC-100) is obsolete, locate its successor (XYZ-200), and display modification advice.",
        actionName: "Find Modern Replacement",
        input: { obsoleteModel: "ABC-100" }
      },
      {
        id: "step-6",
        title: "Update Product Intelligence Center",
        description: "Dashboard updates to display aggregate health scores, conflict counts, and performance metrics.",
        actionName: "Review Dashboard Status",
        highlightTab: "dashboard"
      }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`IndusMatch AI Server successfully running on http://localhost:${PORT}`);
});
