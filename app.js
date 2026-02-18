// Recipe Data
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta",
        ingredients: [
            "Ingredient 1",
            "Ingredient 2",
            "Ingredient 3"
     ],

        steps: [
            "Step 1 description",
             {
        text: "Prepare the sauce",
        substeps: [
            "Heat oil",
            "Add garlic",
            "Add spices"
        ]
    },
            "Step 3 description"
     ]

    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
     "Cook chicken",

    {
        text: "Make gravy",
        substeps: [
            "Heat pan",
            "Add onions",
            "Add tomatoes"
        ]
    },

    "Serve hot"
]

    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
    "Step 1 description",
    "Step 2 description",
    "Step 3 description"
]

    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
    "Step 1 description",
    "Step 2 description",
    "Step 3 description"
]

    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
    "Step 1 description",
    "Step 2 description",
    "Step 3 description"
]

    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
    "Step 1 description",
    "Step 2 description",
    "Step 3 description"
]

    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
    "Step 1 description",
    "Step 2 description",
    "Step 3 description"
]

    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza",
        ingredients: [
    "Ingredient 1",
    "Ingredient 2",
    "Ingredient 3"
],

steps: [
    "Step 1 description",
    "Step 2 description",
    "Step 3 description"
]

    }
];
let currentFilter = 'all';
let currentSort = 'none';
let searchQuery = '';
let debounceTimer;
let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];




// Select Container
const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');
const searchInput = document.querySelector('#search-input');
const clearSearchBtn = document.querySelector('#clear-search');


const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case 'easy':
            return recipes.filter(r => r.difficulty === 'easy');
        case 'medium':
            return recipes.filter(r => r.difficulty === 'medium');
        case 'hard':
            return recipes.filter(r => r.difficulty === 'hard');
        case 'quick':
            return recipes.filter(r => r.time < 30);
        default:
            return recipes;
    }
};

// NEW: Search filter
const filterBySearch = (recipes, query) => {
    if (!query || query.trim() === '') {
        return recipes;
    }

    const lowerQuery = query.toLowerCase().trim();

    return recipes.filter(recipe => {
        // Search in title
        const titleMatch = recipe.title
            .toLowerCase()
            .includes(lowerQuery);

        // Search in ingredients
        const ingredientMatch = recipe.ingredients.some(ingredient =>
            ingredient.toLowerCase().includes(lowerQuery)
        );

        // Search in description
        const descriptionMatch = recipe.description
            .toLowerCase()
            .includes(lowerQuery);

        return titleMatch || ingredientMatch || descriptionMatch;
    });
};


const applySort = (recipes, sortType) => {
    switch (sortType) {
        case 'name':
            return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
        case 'time':
            return [...recipes].sort((a, b) => a.time - b.time);
        default:
            return recipes;
    }
};

// ============================================
// FAVORITES MANAGEMENT
// ============================================

// Save favorites to localStorage
const saveFavorites = () => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
};

// Toggle favorite
const toggleFavorite = (recipeId) => {
    const id = parseInt(recipeId);

    if (favorites.includes(id)) {
        // Remove from favorites
        favorites = favorites.filter(fav => fav !== id);
    } else {
        // Add to favorites
        favorites.push(id);
    }

    saveFavorites();
    updateDisplay(); // re-render cards
};



const updateDisplay = () => {
    let recipesToDisplay = recipes;

    recipesToDisplay = filterBySearch(recipesToDisplay, searchQuery);


    recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);

    
    recipesToDisplay = applySort(recipesToDisplay, currentSort);

    renderRecipes(recipesToDisplay);
};






// Create Recipe Card
const createRecipeCard = (recipe) => {
    const isFavorited = favorites.includes(recipe.id);
    const heartIcon = isFavorited ? '❤️' : '🤍';

    return `
        <div class="recipe-card">
        
          <button class="favorite-btn" data-recipe-id="${recipe.id}">
            ${heartIcon}
          </button>

            <h3>${recipe.title}</h3>

            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>

            <p>${recipe.description}</p>

            <div class="card-actions">
                <button 
                    class="toggle-btn" 
                    data-recipe-id="${recipe.id}" 
                    data-toggle="steps">
                    📋 Show Steps
                </button>

                <button 
                    class="toggle-btn" 
                    data-recipe-id="${recipe.id}" 
                    data-toggle="ingredients">
                    🥗 Show Ingredients
                </button>
            </div>

            <div class="ingredients-container" data-recipe-id="${recipe.id}">
                <ul>
                    ${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>

            <div class="steps-container" data-recipe-id="${recipe.id}">
                ${recipe.steps.map(step =>
                    typeof step === "string"
                        ? `<p>${step}</p>`
                        : `<p>${step.text}</p>`
                ).join('')}
            </div>

        </div>
    `;
};


// Render Recipes
const renderRecipes = (recipesToRender) => {
    const allCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');

    recipeContainer.innerHTML = allCardsHTML;
};

// SEARCH HANDLER
const handleSearchInput = (event) => {
    const query = event.target.value;

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
        searchQuery = query;
        updateDisplay();
    }, 300);
};

// Attach search input listener
if (searchInput) {
    searchInput.addEventListener('input', handleSearchInput);
}


filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        currentFilter = e.target.dataset.filter;
        updateDisplay();
    });
});

sortButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        currentSort = e.target.dataset.sort;
        updateDisplay();
    });
});

recipeContainer.addEventListener('click', (e) => {

     if (e.target.classList.contains('favorite-btn')) {
        const recipeId = e.target.dataset.recipeId;
        toggleFavorite(recipeId);
        return;
    }  


    if (!e.target.classList.contains('toggle-btn')) return;

    const recipeId = e.target.dataset.recipeId;
    const toggleType = e.target.dataset.toggle;

    const containerClass = toggleType === 'steps'
        ? 'steps-container'
        : 'ingredients-container';

    const container = document.querySelector(
        `.${containerClass}[data-recipe-id="${recipeId}"]`
    );

    if (container) {
        container.classList.toggle('visible');
    }
});



// Initialize
updateDisplay();