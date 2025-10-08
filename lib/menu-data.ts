export interface MenuItem {
  id: string
  name: string
  price: number
  description?: string
  categoryId: string
}

export interface Category {
  id: string
  name: string
  icon: string
}

export const defaultCategories: Category[] = [
  { id: "omlette", name: "Omlette", icon: "🍳" },
  { id: "panini", name: "Panini", icon: "🥪" },
  { id: "chicha", name: "Chicha", icon: "💨" },
  { id: "chocolat-chaud", name: "Chocolat Chaud", icon: "☕" },
  { id: "the", name: "Thé", icon: "🍵" },
  { id: "jus", name: "Jus", icon: "🥤" },
  { id: "gauffre-sucre", name: "Gauffre Sucré", icon: "🧇" },
  { id: "crepe-sucre", name: "Crêpe Sucré", icon: "🥞" },
  { id: "crepe-sale", name: "Crêpe Salé", icon: "🥞" },
  { id: "petit-dej", name: "Petit Déj", icon: "🍞" },
  { id: "expresso", name: "Expresso", icon: "☕" },
  { id: "cafe", name: "Café", icon: "☕" },
  { id: "milk-shake", name: "Milk Shake", icon: "🥤" },
  { id: "mojito", name: "Mojito", icon: "🍹" },
]

export const defaultMenuItems: MenuItem[] = [
  // Omlette
  { id: "1", name: "Omlette Fromage", price: 5000, categoryId: "omlette" },
  { id: "2", name: "Omlette Jambo", price: 6000, categoryId: "omlette" },
  { id: "3", name: "Omlette Thon", price: 6500, categoryId: "omlette" },

  // Panini
  { id: "4", name: "Panini Fromage", price: 5000, categoryId: "panini" },
  { id: "5", name: "Panini Jambon", price: 6000, categoryId: "panini" },
  { id: "6", name: "Panini Thon", price: 6500, categoryId: "panini" },

  // Chicha
  { id: "7", name: "Love", price: 7000, categoryId: "chicha" },
  { id: "8", name: "Pomme", price: 6000, categoryId: "chicha" },
  { id: "9", name: "Menthe", price: 6000, categoryId: "chicha" },
  { id: "10", name: "Chikh Money", price: 7000, categoryId: "chicha" },

  // Chocolat Chaud
  { id: "11", name: "Chocolat chaud", price: 4500, categoryId: "chocolat-chaud" },
  { id: "12", name: "Chocolat chaud spécial", price: 6500, categoryId: "chocolat-chaud" },

  // Thé
  { id: "13", name: "Thé vert", price: 1800, categoryId: "the" },
  { id: "14", name: "Thé infusion", price: 2500, categoryId: "the" },
  { id: "15", name: "Thé Amande", price: 3000, categoryId: "the" },
  { id: "16", name: "Thé Pignons", price: 4500, categoryId: "the" },
  { id: "17", name: "Thé Glacé", price: 2500, categoryId: "the" },
  { id: "18", name: "Thé Glacé Aromatisé", price: 3500, categoryId: "the" },
  { id: "19", name: "Thé Balawa", price: 6500, categoryId: "the" },

  // Jus
  { id: "20", name: "Jus De Fraise", price: 4500, categoryId: "jus" },
  { id: "21", name: "Jus De orange", price: 3500, categoryId: "jus" },
  { id: "22", name: "Lait De Poule", price: 5000, categoryId: "jus" },
  { id: "23", name: "Citronade", price: 3500, categoryId: "jus" },
  { id: "24", name: "Citronade aux amandes", price: 5000, categoryId: "jus" },

  // Gauffre Sucré
  { id: "25", name: "Gauffre Chocolat", price: 5500, categoryId: "gauffre-sucre" },
  { id: "26", name: "Gauffre Nutella", price: 7500, categoryId: "gauffre-sucre" },
  { id: "27", name: "Gauffre Fruit Sec", price: 9500, categoryId: "gauffre-sucre" },
  { id: "28", name: "Gauffre Mordjene", price: 9000, categoryId: "gauffre-sucre" },
  { id: "29", name: "Gauffre Chocolat Bannane", price: 7500, categoryId: "gauffre-sucre" },

  // Crêpe Sucré
  { id: "30", name: "Crêpe Chocolat", price: 5500, categoryId: "crepe-sucre" },
  { id: "31", name: "Crêpe Nutella", price: 7500, categoryId: "crepe-sucre" },
  { id: "32", name: "Crêpe Mordjene", price: 9000, categoryId: "crepe-sucre" },
  { id: "33", name: "Crêpe Nutella Bannane", price: 9500, categoryId: "crepe-sucre" },
  { id: "34", name: "Crêpe Chocolat Bannane", price: 7500, categoryId: "crepe-sucre" },
  { id: "35", name: "Crêpe Chocolat Fruit Sec", price: 9500, categoryId: "crepe-sucre" },

  // Crêpe Salé
  { id: "36", name: "Crêpe Fromage", price: 6000, categoryId: "crepe-sale" },
  { id: "37", name: "Crêpe Hollywood", price: 9000, categoryId: "crepe-sale" },
  { id: "38", name: "Crêpe Thon Fromage", price: 7000, categoryId: "crepe-sale" },
  { id: "39", name: "Crêpe Jambon Fromage", price: 6500, categoryId: "crepe-sale" },

  // Petit Déj
  { id: "40", name: "Petit Déj San Francisco", price: 5500, categoryId: "petit-dej" },
  { id: "41", name: "Petit Déj Beverly Hills", price: 8500, categoryId: "petit-dej" },
  { id: "42", name: "Petit Déj Dos Angeles", price: 13000, categoryId: "petit-dej" },

  // Expresso
  { id: "43", name: "Expresso", price: 2000, categoryId: "expresso" },
  { id: "44", name: "Cappucino", price: 3000, categoryId: "expresso" },
  { id: "45", name: "Café Liegois", price: 6500, categoryId: "expresso" },
  { id: "46", name: "Affogato", price: 6000, categoryId: "expresso" },
  { id: "47", name: "Nescafé", price: 3000, categoryId: "expresso" },

  // Café
  { id: "48", name: "Café Glacé", price: 3500, categoryId: "cafe" },
  { id: "49", name: "Café Glacé Aromatisé", price: 4500, categoryId: "cafe" },
  { id: "50", name: "Nescafé Glacé", price: 3500, categoryId: "cafe" },
  { id: "51", name: "Chocolat à la Lait", price: 4000, categoryId: "cafe" },
  { id: "52", name: "Lavazza", price: 1500, categoryId: "cafe" },

  // Milk Shake
  { id: "53", name: "Milk Shake Vanille", price: 7500, categoryId: "milk-shake" },
  { id: "54", name: "Milk Shake Chocolat", price: 8500, categoryId: "milk-shake" },
  { id: "55", name: "Milk Shake Nutella", price: 11000, categoryId: "milk-shake" },
  { id: "56", name: "Milk Shake Oreo", price: 10000, categoryId: "milk-shake" },

  // Mojito
  { id: "57", name: "Mojito Virgin", price: 6000, categoryId: "mojito" },
  { id: "58", name: "Mojito Bleu", price: 7000, categoryId: "mojito" },
  { id: "59", name: "Mojito Red", price: 7000, categoryId: "mojito" },
  { id: "60", name: "Mojito Énérgetique", price: 10000, categoryId: "mojito" },
]
