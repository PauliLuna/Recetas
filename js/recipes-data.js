/* Recetas de ejemplo. El contenido agregado desde la app se guarda en localStorage. */
window.RECIPE_STARTERS = [
  {
    id: "tarta-cebolla",
    title: "Tarta de cebolla caramelizada",
    category: "Almuerzo",
    time: 55,
    servings: 4,
    ingredients: [
      { amount: "1", unit: "", name: "tapa de masa para tarta" },
      { amount: "3", unit: "", name: "cebollas grandes" },
      { amount: "2", unit: "", name: "huevos" },
      { amount: "200", unit: "ml", name: "crema de leche" },
      { amount: "100", unit: "g", name: "queso rallado" },
      { amount: "", unit: "", name: "aceite de oliva, sal y pimienta" }
    ],
    steps: [
      "Cortá las cebollas en pluma y cocinalas a fuego bajo con un chorrito de aceite y una pizca de sal, hasta que estén bien tiernas y doradas.",
      "Mezclá los huevos con la crema, el queso rallado y pimienta. Incorporá las cebollas tibias.",
      "Forrá una tartera con la masa, volcá el relleno y horneá a 180 °C durante 30 a 35 minutos, hasta que esté firme y dorada."
    ]
  },
  {
    id: "budin-limon",
    title: "Budín de limón y amapolas",
    category: "Dulce",
    time: 60,
    servings: 8,
    ingredients: [
      { amount: "200", unit: "g", name: "manteca pomada" },
      { amount: "200", unit: "g", name: "azúcar" },
      { amount: "3", unit: "", name: "huevos" },
      { amount: "250", unit: "g", name: "harina leudante" },
      { amount: "2", unit: "", name: "limones (ralladura y jugo)" },
      { amount: "1", unit: "cda.", name: "semillas de amapola" }
    ],
    steps: [
      "Batí la manteca con el azúcar hasta que la mezcla esté pálida y aireada. Sumá los huevos de a uno.",
      "Agregá la ralladura, el jugo de limón, la harina y las semillas de amapola. Mezclá solo hasta integrar.",
      "Pasá la preparación a una budinera enmantecada y horneá a 170 °C durante 40 a 45 minutos. Dejá enfriar antes de desmoldar."
    ]
  },
  {
    id: "guiso-lentejas",
    title: "Guiso de lentejas de domingo",
    category: "Almuerzo",
    time: 75,
    servings: 6,
    ingredients: [
      { amount: "400", unit: "g", name: "lentejas" },
      { amount: "1", unit: "", name: "cebolla" },
      { amount: "1", unit: "", name: "morrón rojo" },
      { amount: "2", unit: "", name: "zanahorias" },
      { amount: "400", unit: "g", name: "tomate triturado" },
      { amount: "1", unit: "", name: "hoja de laurel" },
      { amount: "", unit: "", name: "pimentón, aceite, sal y pimienta" }
    ],
    steps: [
      "Si las lentejas son secas, dejalas en remojo la noche anterior y enjuagalas antes de cocinar.",
      "Rehogá la cebolla, el morrón y la zanahoria picados con aceite. Condimentá con pimentón y pimienta.",
      "Sumá el tomate, las lentejas, el laurel y agua hasta cubrir. Cociná a fuego bajo entre 40 y 50 minutos, agregando agua si hace falta. Salá al final."
    ]
  }
];
