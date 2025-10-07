// data/recipes.ts
export interface Recipe {
  id: string;
  name: string;
  image: any;
  ingredients: string[];
  steps: string[];
}

export const recipes: Recipe[] = [
  {
    id: "1",
    name: "Paneer Butter Masala",
    image: require("../assets/images/paneer-butter-masala.jpg"),
    ingredients: ["200g paneer", "2 tomatoes", "1 onion", "2 tbsp butter", "1 tsp garam masala"],
    steps: [
      "Fry onions and tomatoes with spices.",
      "Blend into smooth gravy.",
      "Add butter and paneer cubes.",
      "Cook for 10 minutes.",
      "Serve with naan or rice."
    ]
  },
  {
    id: "2",
    name: "Masala Dosa",
    image: require("../assets/images/masala-dosa.jpg"),
    ingredients: ["2 cups rice", "1 cup urad dal", "1 tsp fenugreek seeds", "Salt", "Oil for cooking"],
    steps: [
      "Soak rice, dal, and fenugreek for 6 hours.",
      "Grind to smooth batter and ferment overnight.",
      "Heat a tawa, spread batter thinly.",
      "Add masala filling and fold.",
      "Serve with chutney and sambar."
    ]
  },
  {
    id: "3",
    name: "Chicken Biryani",
    image: require("../assets/images/chicken-biryani.jpg"),
    ingredients: ["500g chicken", "2 cups basmati rice", "Whole spices", "Onions, tomatoes", "Biryani masala"],
    steps: [
      "Marinate chicken with yogurt and spices.",
      "Fry onions, add chicken and cook.",
      "Half-cook basmati rice separately.",
      "Layer rice and chicken, cook on dum.",
      "Serve hot with raita."
    ]
  },
  {
    id: "4",
    name: "Samosa",
    image: require("../assets/images/samosa.jpg"),
    ingredients: ["2 cups maida", "3 potatoes", "1 tsp cumin", "1 tsp garam masala", "Oil for frying"],
    steps: [
      "Make dough with maida and oil.",
      "Boil potatoes, mash with spices.",
      "Roll dough, fill with stuffing.",
      "Fold into triangles.",
      "Deep fry till golden brown."
    ]
  },
  {
    id: "5",
    name: "Butter Naan",
    image: require("../assets/images/butter-naan.jpg"),
    ingredients: ["2 cups maida", "1/2 cup curd", "1 tsp baking powder", "Salt", "Butter"],
    steps: [
      "Make soft dough with curd and flour.",
      "Rest dough for 2 hours.",
      "Roll into flat circles.",
      "Cook on tawa or tandoor.",
      "Apply butter and serve hot."
    ]
  },
  {
    id: "6",
    name: "Idli",
    image: require("../assets/images/idli.jpg"),
    ingredients: ["2 cups rice", "1 cup urad dal", "Salt", "Oil for greasing"],
    steps: [
      "Soak rice and dal, grind to smooth batter.",
      "Ferment overnight.",
      "Grease idli molds and pour batter.",
      "Steam for 10 minutes.",
      "Serve with chutney and sambar."
    ]
  },
  {
    id: "7",
    name: "Vada Pav",
    image: require("../assets/images/vada-pav.jpg"),
    ingredients: ["4 pav buns", "2 potatoes", "1 tsp mustard seeds", "Besan batter", "Oil for frying"],
    steps: [
      "Mash potatoes with spices.",
      "Make small balls and dip in besan batter.",
      "Deep fry till golden.",
      "Serve inside pav with chutneys.",
      "Enjoy with fried green chili."
    ]
  },
  {
    id: "8",
    name: "Chole Bhature",
    image: require("../assets/images/chole-bhature.jpg"),
    ingredients: ["2 cups maida", "1 cup boiled chickpeas", "Onion, tomato, spices", "Oil for frying"],
    steps: [
      "Make dough for bhature and rest.",
      "Cook chickpeas with onion, tomato, and spices.",
      "Roll bhature and deep fry.",
      "Serve hot with spicy chole.",
      "Garnish with onions."
    ]
  },
  {
    id: "9",
    name: "Palak Paneer",
    image: require("../assets/images/palak-paneer.jpg"),
    ingredients: ["200g paneer", "2 cups spinach", "Onion, tomato", "Ginger garlic paste", "Spices"],
    steps: [
      "Blanch spinach and blend.",
      "Fry onion and tomato with spices.",
      "Add spinach puree and paneer.",
      "Cook for 10 minutes.",
      "Serve with chapati."
    ]
  },
  {
    id: "10",
    name: "Gulab Jamun",
    image: require("../assets/images/gulab-jamun.jpg"),
    ingredients: ["1 cup khoya", "1/4 cup maida", "Sugar syrup with cardamom", "Oil for frying"],
    steps: [
      "Mix khoya and maida into dough.",
      "Make small balls.",
      "Deep fry till golden.",
      "Soak in sugar syrup.",
      "Serve warm."
    ]
  },
];
