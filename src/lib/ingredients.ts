// High-precision grams per cup conversion factors
// Sources: USDA, King Arthur Baking, and common culinary references (2025)

export interface Ingredient {
	name: string;
	gramsPerCup: number;
	note?: string;
}

export const ingredients: Ingredient[] = [
	{
		name: "All-Purpose Flour",
		gramsPerCup: 125.00000,
		note: "Sifted"
	},
	{
		name: "All-Purpose Flour",
		gramsPerCup: 130.00000,
		note: "Spooned & leveled"
	},
	{
		name: "Bread Flour",
		gramsPerCup: 136.00000,
		note: "Spooned & leveled"
	},
	{
		name: "Cake Flour",
		gramsPerCup: 114.00000,
		note: "Sifted"
	},
	{
		name: "Whole Wheat Flour",
		gramsPerCup: 130.00000
	},
	{
		name: "Granulated Sugar",
		gramsPerCup: 200.00000
	},
	{
		name: "Brown Sugar (packed)",
		gramsPerCup: 220.00000
	},
	{
		name: "Powdered Sugar (unsifted)",
		gramsPerCup: 120.00000
	},
	{
		name: "Caster Sugar",
		gramsPerCup: 210.00000
	},
	{
		name: "Butter",
		gramsPerCup: 227.00000
	},
	{
		name: "Coconut Oil (solid)",
		gramsPerCup: 224.00000
	},
	{
		name: "Vegetable Oil",
		gramsPerCup: 218.00000
	},
	{
		name: "Olive Oil",
		gramsPerCup: 216.00000
	},
	{
		name: "Milk (whole)",
		gramsPerCup: 242.00000
	},
	{
		name: "Heavy Cream",
		gramsPerCup: 238.00000
	},
	{
		name: "Sour Cream",
		gramsPerCup: 230.00000
	},
	{
		name: "Greek Yogurt",
		gramsPerCup: 245.00000
	},
	{
		name: "Honey",
		gramsPerCup: 340.00000
	},
	{
		name: "Maple Syrup",
		gramsPerCup: 315.00000
	},
	{
		name: "Corn Syrup",
		gramsPerCup: 328.00000
	},
	{
		name: "Cocoa Powder (unsweetened)",
		gramsPerCup: 120.00000,
		note: "Spooned"
	},
	{
		name: "Rolled Oats",
		gramsPerCup: 90.00000
	},
	{
		name: "Almond Flour",
		gramsPerCup: 112.00000
	},
	{
		name: "Cornstarch",
		gramsPerCup: 128.00000
	},
	{
		name: "Baking Powder",
		gramsPerCup: 240.00000
	},
	{
		name: "Baking Soda",
		gramsPerCup: 230.00000
	},
	{
		name: "Salt (table)",
		gramsPerCup: 288.00000
	},
	{
		name: "Chocolate Chips",
		gramsPerCup: 170.00000
	},
	{
		name: "Chopped Walnuts",
		gramsPerCup: 120.00000
	},
	{
		name: "Raisins",
		gramsPerCup: 165.00000
	},
	{
		name: "Rice (uncooked, long grain)",
		gramsPerCup: 185.00000
	},
	{
		name: "Quinoa (uncooked)",
		gramsPerCup: 170.00000
	}
];

// Helper function (optional but useful)
export function getIngredientByName(name: string): Ingredient | undefined {
	return ingredients.find(i => i.name === name);
}

// Default ingredient for initialization
export const defaultIngredient = ingredients[0];