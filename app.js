// ============================================
// RECIPE APP MODULE (IIFE)
// ============================================

const RecipeApp = (() => {

    // ============================================
    // PRIVATE: DATA
    // ============================================

    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
            category: "pasta",
            ingredients: [
                "400g spaghetti",
                "200g pancetta",
                "4 eggs",
                "100g Pecorino Romano",
                "Black pepper",
                "Salt"
            ],
            steps: [
                "Bring salted water to a boil",
                "Cook spaghetti until al dente",
                {
                    text: "Prepare the sauce",
                    substeps: [
                        "Beat eggs",
                        "Add grated cheese",
                        "Add black pepper"
                    ]
                },
                "Cook pancetta until crispy",
                "Combine pasta with sauce off heat",
                "Serve immediately"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken in a creamy spiced tomato sauce.",
            category: "curry",
            ingredients: [
                "Chicken breast",
                "Yogurt",
                "Tomato puree",
                "Garlic",
                "Garam masala",
                "Cream"
            ],
            steps: [
                {
                    text: "Marinate chicken",
                    substeps: [
                        "Mix yogurt and spices",
                        "Add chicken",
                        "Rest for 30 minutes"
                    ]
                },
                "Grill chicken pieces",
                {
                    text: "Make sauce",
                    substeps: [
                        "Heat oil",
                        "Add garlic",
                        {
                            text: "Build flavor",
                            substeps: [
                                "Add spices",
                                "Add tomato puree",
                                "Simmer"
                            ]
                        }
                    ]
                },
                "Add chicken to sauce",
                "Finish with cream"
            ]
        },
        {
            id: 3,
            title: "Homemade Croissants",
            time: 180,
            difficulty: "hard",
            description: "Buttery, flaky French pastries.",
            category: "baking",
            ingredients: [
                "Flour",
                "Butter",
                "Milk",
                "Yeast",
                "Sugar",
                "Salt"
            ],
            steps: [
                "Prepare dough",
                "Chill dough",
                {
                    text: "Laminate dough",
                    substeps: [
                        "Roll dough",
                        "Add butter",
                        "Fold layers",
                        "Chill again"
                    ]
                },
                "Shape croissants",
                "Bake until golden"
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables with feta and olives.",
            category: "salad",
            ingredients: [
                "Tomatoes",
                "Cucumber",
                "Red onion",
                "Feta cheese",
                "Olives",
                "Olive oil"
            ],
            steps: [
                "Chop vegetables",
                "Combine in bowl",
                "Add feta and olives",
                "Drizzle olive oil",
                "Toss gently"
            ]
        }
    ];

    // ============================================
    // PRIVATE: STATE
    // ============================================

    let currentFilter = 'all';
    let currentSort = 'none';

    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================

    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');

    // ============================================
    // PRIVATE: RECURSIVE STEPS RENDERING
    // ============================================

    const renderSteps = (steps, level = 0) => {
        const listClass = level === 0 ? 'steps-list' : 'substeps-list';
        let html = `<ol class="${listClass}">`;

        steps.forEach(step => {
            if (typeof step === 'string') {
                html += `<li>${step}</li>`;
            } else {
                html += `<li>${step.text}`;
                if (step.substeps) {
                    html += renderSteps(step.substeps, level + 1);
                }
                html += `</li>`;
            }
        });

        html += `</ol>`;
        return html;
    };

    const createStepsHTML = (steps) => {
        return steps && steps.length
            ? renderSteps(steps)
            : '<p>No steps available</p>';
    };

    // ============================================
    // PRIVATE: VIEW FUNCTIONS
    // ============================================

    const createRecipeCard = (recipe) => `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>

            <div class="card-actions">
                <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                    📋 Show Steps
                </button>
                <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                    🥗 Show Ingredients
                </button>
            </div>

            <div class="ingredients-container" data-recipe-id="${recipe.id}">
                <h4>Ingredients</h4>
                <ul>
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </div>

            <div class="steps-container" data-recipe-id="${recipe.id}">
                <h4>Cooking Steps</h4>
                ${createStepsHTML(recipe.steps)}
            </div>
        </div>
    `;

    const renderRecipes = (list) => {
        recipeContainer.innerHTML = list.map(createRecipeCard).join('');
    };

    // ============================================
    // PRIVATE: FILTER & SORT (UNCHANGED LOGIC)
    // ============================================

    const applyFilter = (list) => {
        if (currentFilter === 'quick') return list.filter(r => r.time <= 30);
        if (['easy', 'medium', 'hard'].includes(currentFilter)) {
            return list.filter(r => r.difficulty === currentFilter);
        }
        return list;
    };

    const applySort = (list) => {
        if (currentSort === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title));
        if (currentSort === 'time') return [...list].sort((a, b) => a.time - b.time);
        return list;
    };

    const updateDisplay = () => {
        let list = applyFilter(recipes);
        list = applySort(list);
        renderRecipes(list);
    };

    // ============================================
    // PRIVATE: UI HELPERS
    // ============================================

    const updateActiveButtons = () => {
        filterButtons.forEach(b =>
            b.classList.toggle('active', b.dataset.filter === currentFilter)
        );
        sortButtons.forEach(b =>
            b.classList.toggle('active', b.dataset.sort === currentSort)
        );
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================

    const handleToggleClick = (e) => {
        if (!e.target.classList.contains('toggle-btn')) return;

        const id = e.target.dataset.recipeId;
        const type = e.target.dataset.toggle;
        const container = document.querySelector(`.${type}-container[data-recipe-id="${id}"]`);

        if (!container) return;

        container.classList.toggle('visible');
        const isVisible = container.classList.contains('visible');

        e.target.textContent =
            type === 'steps'
                ? isVisible ? '📋 Hide Steps' : '📋 Show Steps'
                : isVisible ? '🥗 Hide Ingredients' : '🥗 Show Ingredients';
    };

    const setupEventListeners = () => {
        filterButtons.forEach(btn =>
            btn.addEventListener('click', e => {
                currentFilter = e.target.dataset.filter;
                updateActiveButtons();
                updateDisplay();
            })
        );

        sortButtons.forEach(btn =>
            btn.addEventListener('click', e => {
                currentSort = e.target.dataset.sort;
                updateActiveButtons();
                updateDisplay();
            })
        );

        recipeContainer.addEventListener('click', handleToggleClick);
    };

    // ============================================
    // PUBLIC API
    // ============================================

    const init = () => {
        setupEventListeners();
        updateDisplay();
        console.log('RecipeApp ready');
    };

    return { init };

})();

// ============================================
// START APP
// ============================================

RecipeApp.init();