/**
 * models.js — Extensible data source for all 3D models in AR ChemLab.
 *
 * To add a new model (molecule, organ, object, etc.):
 *   1. Add an entry to the `models` array below.
 *   2. Provide a GLB file URL (host on GitHub, CDN, or /public folder).
 *   3. Fill in the metadata fields.
 *   4. Optionally assign a `category` so the selector can group them.
 *
 * The app will automatically pick up any new entries — no other code changes needed.
 */

const models = [
  // ─── Molecules ───────────────────────────────────────────────
  {
    id: "h2o",
    name: "Water",
    formula: "H₂O",
    category: "molecule",
    geometry: "Bent",
    bondAngle: "104.5°",
    explanation:
      "Water's bent shape creates a polar molecule, which is why it's such a great solvent for salts and sugars.",
    // Free sample GLB from Google model-viewer (astronaut as placeholder)
    modelUrl:
      "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    poster: "",
    quiz: [
      {
        question: "What is the molecular geometry of water?",
        options: ["Linear", "Bent", "Tetrahedral", "Trigonal planar"],
        answer: 1,
      },
      {
        question: "What is the bond angle in a water molecule?",
        options: ["90°", "109.5°", "104.5°", "120°"],
        answer: 2,
      },
      {
        question: "Why is water a good solvent?",
        options: [
          "It is nonpolar",
          "Its bent shape makes it polar",
          "It has no bond angle",
          "It is a gas at room temperature",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "ch4",
    name: "Methane",
    formula: "CH₄",
    category: "molecule",
    geometry: "Tetrahedral",
    bondAngle: "109.5°",
    explanation:
      "Methane's symmetric tetrahedral shape makes it nonpolar, so it doesn't dissolve well in water.",
    modelUrl:
      "https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb",
    poster: "",
    quiz: [
      {
        question: "What is the bond angle in methane?",
        options: ["90°", "104.5°", "109.5°", "120°"],
        answer: 2,
      },
      {
        question: "How many hydrogen atoms does methane have?",
        options: ["2", "3", "4", "6"],
        answer: 2,
      },
      {
        question: "Is methane polar or nonpolar?",
        options: ["Polar", "Nonpolar", "Ionic", "Metallic"],
        answer: 1,
      },
    ],
  },
  {
    id: "nh3",
    name: "Ammonia",
    formula: "NH₃",
    category: "molecule",
    geometry: "Trigonal pyramidal",
    bondAngle: "107°",
    explanation:
      "Ammonia's lone pair pushes the hydrogens down into a pyramid, making it polar and a useful base in chemistry.",
    modelUrl:
      "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    poster: "",
    quiz: [
      {
        question: "What shape does ammonia have?",
        options: [
          "Tetrahedral",
          "Trigonal pyramidal",
          "Bent",
          "Linear",
        ],
        answer: 1,
      },
      {
        question: "What causes ammonia's pyramidal shape?",
        options: [
          "Double bonds",
          "A lone pair of electrons",
          "Ionic bonding",
          "Metallic bonding",
        ],
        answer: 1,
      },
      {
        question: "What is ammonia's bond angle?",
        options: ["104.5°", "107°", "109.5°", "120°"],
        answer: 1,
      },
    ],
  },
  {
    id: "c6h6",
    name: "Benzene",
    formula: "C₆H₆",
    category: "molecule",
    geometry: "Planar hexagonal",
    bondAngle: "120°",
    explanation:
      "Benzene's flat ring of delocalized electrons gives it extra stability, forming the backbone of aromatic chemistry.",
    modelUrl:
      "https://modelviewer.dev/shared-assets/models/Horse.glb",
    poster: "",
    quiz: [
      {
        question: "What is benzene's molecular geometry?",
        options: [
          "Tetrahedral",
          "Planar hexagonal",
          "Bent",
          "Linear",
        ],
        answer: 1,
      },
      {
        question: "What gives benzene extra stability?",
        options: [
          "Single bonds only",
          "Delocalized electrons",
          "Ionic bonds",
          "Lone pairs",
        ],
        answer: 1,
      },
      {
        question: "What is the bond angle in benzene?",
        options: ["90°", "104.5°", "109.5°", "120°"],
        answer: 3,
      },
    ],
  },

  // ─── Example: Adding a non-molecule model ───────────────────
  // Uncomment below to add a human heart or any other 3D model:
  //
  // {
  //   id: "human-heart",
  //   name: "Human Heart",
  //   formula: "—",              // Use "—" for non-molecules
  //   category: "anatomy",       // New category — the UI will adapt
  //   geometry: "Four-chambered organ",
  //   bondAngle: "—",
  //   explanation:
  //     "The heart pumps blood through the body via four chambers, ensuring oxygen-rich and oxygen-poor blood stay separated.",
  //   modelUrl: "/models/human_heart.glb",  // Put your GLB in /public/models/
  //   poster: "",
  //   quiz: [
  //     {
  //       question: "How many chambers does the human heart have?",
  //       options: ["2", "3", "4", "5"],
  //       answer: 2,
  //     },
  //     {
  //       question: "Which chamber pumps blood to the lungs?",
  //       options: [
  //         "Left atrium",
  //         "Right ventricle",
  //         "Left ventricle",
  //         "Right atrium",
  //       ],
  //       answer: 1,
  //     },
  //     {
  //       question: "What is the largest artery in the body?",
  //       options: ["Pulmonary artery", "Aorta", "Vena cava", "Carotid"],
  //       answer: 1,
  //     },
  //   ],
  // },
];

export default models;
