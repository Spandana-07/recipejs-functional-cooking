const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti",
    time: 25,
    difficulty: "easy",
    description: "A simple and delicious spaghetti with tomato sauce.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Caesar Salad",
    time: 20,
    difficulty: "easy",
    description: "Fresh romaine lettuce with grilled chicken and Caesar dressing.",
    category: "salad"
  },
  {
    id: 3,
    title: "Vegetable Stir Fry",
    time: 35,
    difficulty: "medium",
    description: "Colorful vegetables stir-fried with soy sauce and garlic.",
    category: "vegetarian"
  },
  {
    id: 4,
    title: "Paneer Butter Masala",
    time: 45,
    difficulty: "medium",
    description: "Creamy Indian curry made with paneer and rich tomato gravy.",
    category: "curry"
  },
  {
    id: 5,
    title: "Beef Biryani",
    time: 75,
    difficulty: "hard",
    description: "Aromatic rice cooked with spiced beef and herbs.",
    category: "rice"
  },
  {
    id: 6,
    title: "Lasagna",
    time: 90,
    difficulty: "hard",
    description: "Layered pasta with cheese, meat sauce, and béchamel.",
    category: "pasta"
  },
  {
    id: 7,
    title: "Avocado Toast",
    time: 10,
    difficulty: "easy",
    description: "Toasted bread topped with mashed avocado and seasoning.",
    category: "breakfast"
  },
  {
    id: 8,
    title: "Thai Green Curry",
    time: 65,
    difficulty: "medium",
    description: "Spicy and flavorful curry with coconut milk and vegetables.",
    category: "curry"
  }
];


const recipeContainer = document.querySelector("#recipe-container");

const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>

      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>

      <p>${recipe.description}</p>
    </div>
  `;
};

const renderRecipes = (recipesArray) => {
  const recipesHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipesHTML;
};


renderRecipes(recipes);