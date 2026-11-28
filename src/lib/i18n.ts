// TheMealDB devuelve los datos en inglés. Traducimos las etiquetas visibles
// más comunes (categorías y regiones) para que la interfaz se sienta en español.

const CATEGORY_ES: Record<string, string> = {
  Beef: "Res",
  Breakfast: "Desayuno",
  Chicken: "Pollo",
  Dessert: "Postres",
  Goat: "Cabra",
  Lamb: "Cordero",
  Miscellaneous: "Variados",
  Pasta: "Pasta",
  Pork: "Cerdo",
  Seafood: "Mariscos",
  Side: "Acompañamientos",
  Starter: "Entradas",
  Vegan: "Vegano",
  Vegetarian: "Vegetariano",
};

const AREA_ES: Record<string, string> = {
  American: "Estadounidense",
  British: "Británica",
  Canadian: "Canadiense",
  Chinese: "China",
  Croatian: "Croata",
  Dutch: "Neerlandesa",
  Egyptian: "Egipcia",
  Filipino: "Filipina",
  French: "Francesa",
  Greek: "Griega",
  Indian: "India",
  Irish: "Irlandesa",
  Italian: "Italiana",
  Jamaican: "Jamaiquina",
  Japanese: "Japonesa",
  Kenyan: "Keniana",
  Malaysian: "Malaya",
  Mexican: "Mexicana",
  Moroccan: "Marroquí",
  Polish: "Polaca",
  Portuguese: "Portuguesa",
  Russian: "Rusa",
  Spanish: "Española",
  Thai: "Tailandesa",
  Tunisian: "Tunecina",
  Turkish: "Turca",
  Ukrainian: "Ucraniana",
  Vietnamese: "Vietnamita",
};

export const categoryEs = (name?: string) => (name ? CATEGORY_ES[name] ?? name : "");
export const areaEs = (name?: string) => (name ? AREA_ES[name] ?? name : "");
