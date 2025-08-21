// API Configuration
const API_BASE_URL = 'http://localhost:8000/api';

// Mock data for demo purposes (when server is not available)
const MOCK_RECIPES = [
    {
        "id": 1,
        "title": "Butter Chicken",
        "cuisine": "Indian",
        "rating": 4.8,
        "total_time": 60,
        "prep_time": 25,
        "cook_time": 35,
        "description": "Creamy and rich Indian curry with tender chicken in a tomato-based sauce with butter, cream, and aromatic spices.",
        "ingredients": [
            "1 lb boneless chicken, cut into pieces",
            "1 cup heavy cream",
            "1 can (14 oz) crushed tomatoes",
            "3 tbsp butter",
            "1 onion, finely chopped",
            "3 cloves garlic, minced",
            "1 inch ginger, grated",
            "2 tsp garam masala",
            "1 tsp cumin powder",
            "1 tsp coriander powder",
            "1/2 tsp turmeric",
            "1/2 tsp red chili powder",
            "Salt to taste",
            "Fresh cilantro for garnish"
        ],
        "instructions": [
            "Marinate chicken with salt, turmeric, and half the garam masala for 30 minutes.",
            "Heat butter in a large pan and cook chicken until golden. Remove and set aside.",
            "In the same pan, sauté onions until golden brown.",
            "Add garlic, ginger, and remaining spices. Cook for 1 minute.",
            "Add crushed tomatoes and simmer for 10 minutes.",
            "Blend the sauce until smooth and return to pan.",
            "Add cooked chicken and cream. Simmer for 10 minutes.",
            "Garnish with cilantro and serve with rice or naan."
        ],
        "nutrients": {
            "calories": "445 kcal",
            "carbohydrateContent": "12 g",
            "cholesterolContent": "135 mg",
            "fiberContent": "2 g",
            "proteinContent": "32 g",
            "saturatedFatContent": "15 g",
            "sodiumContent": "820 mg",
            "sugarContent": "8 g",
            "fatContent": "32 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 2,
        "title": "Chicken Biryani",
        "cuisine": "Indian",
        "rating": 4.9,
        "total_time": 120,
        "prep_time": 45,
        "cook_time": 75,
        "description": "Aromatic Indian rice dish with tender chicken, basmati rice, and fragrant spices cooked in the traditional dum method.",
        "ingredients": [
            "2 cups basmati rice",
            "1 lb chicken, cut into pieces",
            "1 cup yogurt",
            "2 onions, sliced and fried",
            "1/4 cup ghee",
            "4-5 green cardamom pods",
            "2 bay leaves",
            "1 cinnamon stick",
            "1 tsp cumin seeds",
            "1 tsp coriander seeds",
            "1/2 tsp saffron soaked in warm milk",
            "2 tsp ginger-garlic paste",
            "1 tsp red chili powder",
            "1/2 tsp turmeric",
            "Salt to taste",
            "Fresh mint and cilantro leaves"
        ],
        "instructions": [
            "Marinate chicken with yogurt, ginger-garlic paste, chili powder, turmeric, and salt for 1 hour.",
            "Soak basmati rice for 30 minutes, then boil with whole spices until 70% cooked.",
            "In a heavy-bottomed pot, cook marinated chicken until tender.",
            "Layer the partially cooked rice over chicken.",
            "Sprinkle fried onions, saffron milk, mint, and cilantro on top.",
            "Cover with aluminum foil, then place lid tightly.",
            "Cook on high heat for 3 minutes, then reduce to low heat for 45 minutes.",
            "Let it rest for 10 minutes before opening. Serve hot."
        ],
        "nutrients": {
            "calories": "520 kcal",
            "carbohydrateContent": "58 g",
            "cholesterolContent": "95 mg",
            "fiberContent": "3 g",
            "proteinContent": "32 g",
            "saturatedFatContent": "8 g",
            "sodiumContent": "980 mg",
            "sugarContent": "4 g",
            "fatContent": "20 g"
        },
        "serves": "6 servings"
    },
    {
        "id": 3,
        "title": "Chicken Teriyaki",
        "cuisine": "Japanese",
        "rating": 4.7,
        "total_time": 30,
        "prep_time": 10,
        "cook_time": 20,
        "description": "Tender chicken glazed with a sweet and savory teriyaki sauce, perfect served over rice.",
        "ingredients": [
            "4 chicken thighs, boneless and skinless",
            "1/4 cup soy sauce",
            "2 tbsp mirin",
            "2 tbsp sugar",
            "1 tbsp vegetable oil",
            "2 green onions, sliced",
            "1 tsp sesame seeds",
            "1 clove garlic, minced",
            "1 tsp fresh ginger, grated"
        ],
        "instructions": [
            "Mix soy sauce, mirin, sugar, garlic, and ginger to make teriyaki sauce.",
            "Heat oil in a large skillet over medium-high heat.",
            "Season chicken with salt and pepper, then cook skin-side down for 6-8 minutes.",
            "Flip chicken and cook for another 6-8 minutes until golden brown.",
            "Pour teriyaki sauce over chicken and simmer until sauce thickens.",
            "Garnish with green onions and sesame seeds.",
            "Serve over steamed rice."
        ],
        "nutrients": {
            "calories": "320 kcal",
            "carbohydrateContent": "12 g",
            "cholesterolContent": "95 mg",
            "fiberContent": "0 g",
            "proteinContent": "28 g",
            "saturatedFatContent": "3 g",
            "sodiumContent": "890 mg",
            "sugarContent": "10 g",
            "fatContent": "18 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 4,
        "title": "Margherita Pizza",
        "cuisine": "Italian",
        "rating": 4.6,
        "total_time": 45,
        "prep_time": 20,
        "cook_time": 25,
        "description": "Classic Italian pizza with fresh tomatoes, mozzarella, and basil. Simple ingredients that create amazing flavor.",
        "ingredients": [
            "1 pizza dough (store-bought or homemade)",
            "1/2 cup pizza sauce",
            "8 oz fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "2 tbsp olive oil",
            "Salt and black pepper to taste",
            "Parmesan cheese, grated (optional)"
        ],
        "instructions": [
            "Preheat oven to 475°F (245°C).",
            "Roll out pizza dough on a floured surface to desired thickness.",
            "Transfer dough to a pizza stone or baking sheet.",
            "Spread pizza sauce evenly over dough, leaving a border for crust.",
            "Arrange mozzarella and tomato slices on top.",
            "Season with salt and pepper, drizzle with olive oil.",
            "Bake for 12-15 minutes until crust is golden and cheese is bubbly.",
            "Top with fresh basil leaves and serve immediately."
        ],
        "nutrients": {
            "calories": "285 kcal",
            "carbohydrateContent": "35 g",
            "cholesterolContent": "45 mg",
            "fiberContent": "2 g",
            "proteinContent": "12 g",
            "saturatedFatContent": "8 g",
            "sodiumContent": "580 mg",
            "sugarContent": "4 g",
            "fatContent": "12 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 5,
        "title": "Pad Thai",
        "cuisine": "Thai",
        "rating": 4.6,
        "total_time": 35,
        "prep_time": 20,
        "cook_time": 15,
        "description": "Traditional Thai stir-fried noodles with shrimp, tofu, bean sprouts, and a perfect balance of sweet, sour, and savory flavors.",
        "ingredients": [
            "8 oz rice noodles",
            "1/2 lb shrimp, peeled and deveined",
            "4 oz firm tofu, cubed",
            "2 eggs, beaten",
            "1 cup bean sprouts",
            "3 green onions, chopped",
            "1/4 cup peanuts, crushed",
            "2 tbsp vegetable oil",
            "3 tbsp fish sauce",
            "2 tbsp tamarind paste",
            "2 tbsp brown sugar",
            "1 lime, cut into wedges",
            "2 cloves garlic, minced"
        ],
        "instructions": [
            "Soak rice noodles in warm water until soft, then drain.",
            "Mix fish sauce, tamarind paste, and brown sugar for the sauce.",
            "Heat oil in a large wok or skillet over high heat.",
            "Add garlic and stir-fry for 30 seconds.",
            "Add shrimp and tofu, cook until shrimp turns pink.",
            "Push ingredients to one side, add beaten eggs and scramble.",
            "Add noodles and sauce, toss everything together.",
            "Add bean sprouts and green onions, stir-fry for 2 minutes.",
            "Serve with crushed peanuts and lime wedges."
        ],
        "nutrients": {
            "calories": "380 kcal",
            "carbohydrateContent": "45 g",
            "cholesterolContent": "85 mg",
            "fiberContent": "4 g",
            "proteinContent": "18 g",
            "saturatedFatContent": "3 g",
            "sodiumContent": "1200 mg",
            "sugarContent": "12 g",
            "fatContent": "14 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 6,
        "title": "Beef Tacos",
        "cuisine": "Mexican",
        "rating": 4.4,
        "total_time": 25,
        "prep_time": 10,
        "cook_time": 15,
        "description": "Delicious beef tacos with seasoned ground beef, fresh toppings, and warm tortillas.",
        "ingredients": [
            "1 lb ground beef",
            "1 packet taco seasoning",
            "8 taco shells",
            "1 cup shredded lettuce",
            "1 cup diced tomatoes",
            "1/2 cup shredded cheese",
            "1/4 cup diced onions",
            "Sour cream",
            "Salsa",
            "1/4 cup water"
        ],
        "instructions": [
            "Brown ground beef in a large skillet over medium-high heat.",
            "Drain excess fat from the beef.",
            "Add taco seasoning and water according to package directions.",
            "Simmer until liquid is absorbed and beef is well coated.",
            "Warm taco shells according to package directions.",
            "Fill shells with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, onions, sour cream, and salsa.",
            "Serve immediately while shells are warm."
        ],
        "nutrients": {
            "calories": "245 kcal",
            "carbohydrateContent": "18 g",
            "cholesterolContent": "55 mg",
            "fiberContent": "3 g",
            "proteinContent": "15 g",
            "saturatedFatContent": "6 g",
            "sodiumContent": "420 mg",
            "sugarContent": "2 g",
            "fatContent": "14 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 7,
        "title": "Chicken Shawarma",
        "cuisine": "Middle Eastern",
        "rating": 4.6,
        "total_time": 55,
        "prep_time": 30,
        "cook_time": 25,
        "description": "Middle Eastern marinated chicken cooked with aromatic spices, served with garlic sauce and pita bread.",
        "ingredients": [
            "2 lbs chicken thighs, boneless",
            "1/4 cup olive oil",
            "2 tbsp lemon juice",
            "3 cloves garlic, minced",
            "2 tsp ground cumin",
            "2 tsp paprika",
            "1 tsp ground coriander",
            "1/2 tsp turmeric",
            "1/2 tsp cinnamon",
            "Salt and pepper to taste",
            "Pita bread",
            "Tahini sauce",
            "Pickled vegetables"
        ],
        "instructions": [
            "Mix olive oil, lemon juice, garlic, and all spices to make marinade.",
            "Marinate chicken for at least 30 minutes or overnight.",
            "Preheat oven to 425°F (220°C).",
            "Place marinated chicken on a baking sheet.",
            "Roast for 20-25 minutes until chicken is cooked through.",
            "Let rest for 5 minutes, then slice thinly.",
            "Warm pita bread and fill with chicken.",
            "Serve with tahini sauce and pickled vegetables."
        ],
        "nutrients": {
            "calories": "380 kcal",
            "carbohydrateContent": "18 g",
            "cholesterolContent": "95 mg",
            "fiberContent": "2 g",
            "proteinContent": "32 g",
            "saturatedFatContent": "6 g",
            "sodiumContent": "920 mg",
            "sugarContent": "4 g",
            "fatContent": "22 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 8,
        "title": "Palak Paneer",
        "cuisine": "Indian",
        "rating": 4.6,
        "total_time": 45,
        "prep_time": 20,
        "cook_time": 25,
        "description": "Creamy Indian spinach curry with cubes of fresh paneer cheese, flavored with garlic, ginger, and garam masala.",
        "ingredients": [
            "1 lb fresh spinach, washed and chopped",
            "8 oz paneer, cubed",
            "1 onion, chopped",
            "3 cloves garlic, minced",
            "1 inch ginger, grated",
            "2 green chilies, chopped",
            "1/2 cup heavy cream",
            "2 tbsp ghee or oil",
            "1 tsp cumin seeds",
            "1 tsp garam masala",
            "1/2 tsp turmeric",
            "Salt to taste"
        ],
        "instructions": [
            "Blanch spinach in boiling water for 2 minutes, then blend to a smooth puree.",
            "Heat ghee in a pan and lightly fry paneer cubes until golden. Set aside.",
            "In the same pan, add cumin seeds and let them splutter.",
            "Add onions and sauté until golden brown.",
            "Add garlic, ginger, and green chilies. Cook for 1 minute.",
            "Add spinach puree, turmeric, and salt. Simmer for 10 minutes.",
            "Add cream and garam masala. Mix well.",
            "Gently fold in the fried paneer and simmer for 5 minutes.",
            "Serve hot with rice or naan."
        ],
        "nutrients": {
            "calories": "285 kcal",
            "carbohydrateContent": "12 g",
            "cholesterolContent": "45 mg",
            "fiberContent": "4 g",
            "proteinContent": "18 g",
            "saturatedFatContent": "8 g",
            "sodiumContent": "650 mg",
            "sugarContent": "6 g",
            "fatContent": "20 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 9,
        "title": "Spaghetti Carbonara",
        "cuisine": "Italian",
        "rating": 4.7,
        "total_time": 25,
        "prep_time": 10,
        "cook_time": 15,
        "description": "Classic Roman pasta dish with eggs, cheese, pancetta, and black pepper. Simple yet incredibly flavorful.",
        "ingredients": [
            "1 lb spaghetti",
            "6 oz pancetta or bacon, diced",
            "4 large eggs",
            "1 cup Pecorino Romano cheese, grated",
            "1/2 cup Parmesan cheese, grated",
            "2 cloves garlic, minced",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ],
        "instructions": [
            "Bring a large pot of salted water to boil and cook spaghetti according to package directions.",
            "While pasta cooks, fry pancetta in a large skillet until crispy.",
            "In a bowl, whisk together eggs, both cheeses, and plenty of black pepper.",
            "Reserve 1 cup of pasta cooking water before draining.",
            "Add hot drained pasta to the skillet with pancetta.",
            "Remove from heat and quickly toss with egg mixture.",
            "Add pasta water gradually until creamy sauce forms.",
            "Serve immediately with extra cheese and black pepper."
        ],
        "nutrients": {
            "calories": "520 kcal",
            "carbohydrateContent": "65 g",
            "cholesterolContent": "185 mg",
            "fiberContent": "3 g",
            "proteinContent": "25 g",
            "saturatedFatContent": "12 g",
            "sodiumContent": "890 mg",
            "sugarContent": "3 g",
            "fatContent": "18 g"
        },
        "serves": "4 servings"
    },
    {
        "id": 10,
        "title": "Chicken Fajitas",
        "cuisine": "Mexican",
        "rating": 4.4,
        "total_time": 35,
        "prep_time": 20,
        "cook_time": 15,
        "description": "Sizzling Mexican chicken strips with bell peppers and onions, served with tortillas and fresh toppings.",
        "ingredients": [
            "2 lbs chicken breast, sliced into strips",
            "2 bell peppers, sliced",
            "1 large onion, sliced",
            "3 tbsp olive oil",
            "2 tbsp lime juice",
            "2 tsp chili powder",
            "1 tsp cumin",
            "1 tsp paprika",
            "1/2 tsp garlic powder",
            "Salt and pepper to taste",
            "8 flour tortillas",
            "Salsa, guacamole, sour cream for serving"
        ],
        "instructions": [
            "Mix lime juice, chili powder, cumin, paprika, garlic powder, salt, and pepper.",
            "Marinate chicken strips in this mixture for 20 minutes.",
            "Heat 2 tbsp oil in a large skillet over high heat.",
            "Cook chicken strips until golden and cooked through, about 6-8 minutes.",
            "Remove chicken and set aside.",
            "Add remaining oil and cook peppers and onions until tender-crisp.",
            "Return chicken to skillet and toss everything together.",
            "Warm tortillas and serve with chicken mixture and toppings."
        ],
        "nutrients": {
            "calories": "320 kcal",
            "carbohydrateContent": "25 g",
            "cholesterolContent": "85 mg",
            "fiberContent": "4 g",
            "proteinContent": "28 g",
            "saturatedFatContent": "3 g",
            "sodiumContent": "680 mg",
            "sugarContent": "8 g",
            "fatContent": "14 g"
        },
        "serves": "4 servings"
    }
];

let USE_MOCK_DATA = false;

// Global state
let currentPage = 1;
let currentLimit = 15;
let currentFilters = {};
let totalPages = 1;
let isLoading = false;

// DOM Elements
const elements = {
    loading: document.getElementById('loading'),
    errorMessage: document.getElementById('errorMessage'),
    errorText: document.getElementById('errorText'),
    noResults: document.getElementById('noResults'),
    recipesTable: document.getElementById('recipesTable'),
    recipesTableBody: document.getElementById('recipesTableBody'),
    pagination: document.getElementById('pagination'),
    pageInfo: document.getElementById('pageInfo'),
    prevPage: document.getElementById('prevPage'),
    nextPage: document.getElementById('nextPage'),
    resultsPerPage: document.getElementById('resultsPerPage'),

    // Filters
    titleFilter: document.getElementById('titleFilter'),
    cuisineFilter: document.getElementById('cuisineFilter'),
    ratingFilter: document.getElementById('ratingFilter'),
    timeFilter: document.getElementById('timeFilter'),
    clearFilters: document.getElementById('clearFilters'),

    // Drawer
    recipeDrawer: document.getElementById('recipeDrawer'),
    drawerTitle: document.getElementById('drawerTitle'),
    drawerDescription: document.getElementById('drawerDescription'),
    drawerTotalTime: document.getElementById('drawerTotalTime'),
    drawerPrepTime: document.getElementById('drawerPrepTime'),
    drawerCookTime: document.getElementById('drawerCookTime'),
    drawerIngredients: document.getElementById('drawerIngredients'),
    drawerInstructions: document.getElementById('drawerInstructions'),
    nutritionTableBody: document.getElementById('nutritionTableBody'),
    closeDrawer: document.getElementById('closeDrawer'),
    expandTimeBtn: document.getElementById('expandTimeBtn'),
    timeDetails: document.getElementById('timeDetails')
};

// Utility Functions
function showElement(element) {
    element.classList.remove('hidden');
}

function hideElement(element) {
    element.classList.add('hidden');
}

function showLoading() {
    isLoading = true;
    showElement(elements.loading);
    hideElement(elements.errorMessage);
    hideElement(elements.noResults);
    hideElement(elements.recipesTable);
    hideElement(elements.pagination);
}

function hideLoading() {
    isLoading = false;
    hideElement(elements.loading);
}

function showError(message) {
    elements.errorText.textContent = message;
    showElement(elements.errorMessage);
    hideElement(elements.noResults);
    hideElement(elements.recipesTable);
    hideElement(elements.pagination);
}

function showNoResults() {
    showElement(elements.noResults);
    hideElement(elements.recipesTable);
    hideElement(elements.pagination);
}

function showResults() {
    showElement(elements.recipesTable);
    showElement(elements.pagination);
    hideElement(elements.noResults);
}

// Star Rating Function
function createStarRating(rating) {
    const starsContainer = document.createElement('div');
    starsContainer.className = 'stars';

    if (rating === null || rating === undefined) {
        starsContainer.innerHTML = '<span class="rating-text">No rating</span>';
        return starsContainer;
    }

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const totalStars = 5;

    for (let i = 0; i < totalStars; i++) {
        const star = document.createElement('i');
        star.className = 'fas fa-star star';

        if (i < fullStars) {
            // Full star
        } else if (i === fullStars && hasHalfStar) {
            star.className = 'fas fa-star-half-alt star';
        } else {
            star.classList.add('empty');
        }

        starsContainer.appendChild(star);
    }

    const ratingText = document.createElement('span');
    ratingText.className = 'rating-text';
    ratingText.textContent = rating.toFixed(1);
    starsContainer.appendChild(ratingText);

    return starsContainer;
}

// Format time function
function formatTime(minutes) {
    if (!minutes) return 'N/A';

    if (minutes < 60) {
        return `${minutes} min`;
    } else {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        if (remainingMinutes === 0) {
            return `${hours}h`;
        } else {
            return `${hours}h ${remainingMinutes}m`;
        }
    }
}

// Truncate text function
function truncateText(text, maxLength = 50) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// API Functions
async function fetchRecipes(page = 1, limit = 15) {
    try {
        // Try to fetch from API first
        const url = `${API_BASE_URL}/recipes?page=${page}&limit=${limit}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.warn('API not available, using mock data:', error);
        USE_MOCK_DATA = true;

        // Return mock data in the same format as the API
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedRecipes = MOCK_RECIPES.slice(startIndex, endIndex);

        return {
            page: page,
            limit: limit,
            total: MOCK_RECIPES.length,
            data: paginatedRecipes
        };
    }
}

async function searchRecipes(filters) {
    try {
        // Try API first if not using mock data
        if (!USE_MOCK_DATA) {
            const params = new URLSearchParams();

            Object.keys(filters).forEach(key => {
                if (filters[key] && filters[key].trim() !== '') {
                    params.append(key, filters[key]);
                }
            });

            const url = `${API_BASE_URL}/recipes/search?${params.toString()}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        }
    } catch (error) {
        console.warn('API not available, using mock data for search:', error);
        USE_MOCK_DATA = true;
    }

    // Use mock data filtering
    let filteredRecipes = [...MOCK_RECIPES];

    // Apply filters
    if (filters.title && filters.title.trim() !== '') {
        const titleFilter = filters.title.toLowerCase();
        filteredRecipes = filteredRecipes.filter(recipe =>
            recipe.title.toLowerCase().includes(titleFilter)
        );
    }

    if (filters.cuisine && filters.cuisine.trim() !== '') {
        const cuisineFilter = filters.cuisine.toLowerCase();
        filteredRecipes = filteredRecipes.filter(recipe =>
            recipe.cuisine && recipe.cuisine.toLowerCase().includes(cuisineFilter)
        );
    }

    if (filters.rating && filters.rating.trim() !== '') {
        const ratingFilter = filters.rating;
        filteredRecipes = filteredRecipes.filter(recipe => {
            if (!recipe.rating) return false;

            if (ratingFilter.startsWith('>=')) {
                const value = parseFloat(ratingFilter.substring(2));
                return recipe.rating >= value;
            } else if (ratingFilter.startsWith('<=')) {
                const value = parseFloat(ratingFilter.substring(2));
                return recipe.rating <= value;
            } else if (ratingFilter.startsWith('>')) {
                const value = parseFloat(ratingFilter.substring(1));
                return recipe.rating > value;
            } else if (ratingFilter.startsWith('<')) {
                const value = parseFloat(ratingFilter.substring(1));
                return recipe.rating < value;
            }
            return true;
        });
    }

    if (filters.total_time && filters.total_time.trim() !== '') {
        const timeFilter = filters.total_time;
        filteredRecipes = filteredRecipes.filter(recipe => {
            if (!recipe.total_time) return false;

            if (timeFilter.startsWith('<=')) {
                const value = parseFloat(timeFilter.substring(2));
                return recipe.total_time <= value;
            } else if (timeFilter.startsWith('>=')) {
                const value = parseFloat(timeFilter.substring(2));
                return recipe.total_time >= value;
            } else if (timeFilter.startsWith('<')) {
                const value = parseFloat(timeFilter.substring(1));
                return recipe.total_time < value;
            } else if (timeFilter.startsWith('>')) {
                const value = parseFloat(timeFilter.substring(1));
                return recipe.total_time > value;
            }
            return true;
        });
    }

    return {
        data: filteredRecipes
    };
}

// Render Functions
function renderRecipeRow(recipe) {
    const row = document.createElement('tr');
    row.dataset.recipeId = recipe.id;
    row.addEventListener('click', () => openRecipeDrawer(recipe));

    // Title cell
    const titleCell = document.createElement('td');
    titleCell.className = 'recipe-title';
    titleCell.textContent = truncateText(recipe.title, 40);
    titleCell.title = recipe.title; // Show full title on hover

    // Cuisine cell
    const cuisineCell = document.createElement('td');
    cuisineCell.className = 'recipe-cuisine';
    cuisineCell.textContent = recipe.cuisine || 'N/A';

    // Rating cell
    const ratingCell = document.createElement('td');
    ratingCell.className = 'recipe-rating';
    ratingCell.appendChild(createStarRating(recipe.rating));

    // Time cell
    const timeCell = document.createElement('td');
    timeCell.className = 'recipe-time';
    timeCell.textContent = formatTime(recipe.total_time);

    // Serves cell
    const servesCell = document.createElement('td');
    servesCell.className = 'recipe-serves';
    servesCell.textContent = recipe.serves || 'N/A';

    row.appendChild(titleCell);
    row.appendChild(cuisineCell);
    row.appendChild(ratingCell);
    row.appendChild(timeCell);
    row.appendChild(servesCell);

    return row;
}

function renderRecipes(recipes) {
    elements.recipesTableBody.innerHTML = '';

    if (!recipes || recipes.length === 0) {
        showNoResults();
        return;
    }

    recipes.forEach(recipe => {
        const row = renderRecipeRow(recipe);
        elements.recipesTableBody.appendChild(row);
    });

    showResults();
}

function updatePagination(page, total, limit) {
    totalPages = Math.ceil(total / limit);
    currentPage = page;

    elements.pageInfo.textContent = `Page ${page} of ${totalPages}`;

    elements.prevPage.disabled = page <= 1;
    elements.nextPage.disabled = page >= totalPages;
}

// Load recipes function
async function loadRecipes() {
    if (isLoading) return;

    showLoading();

    try {
        let data;

        // Check if we have any active filters
        const hasFilters = Object.values(currentFilters).some(value => value && value.trim() !== '');

        if (hasFilters) {
            // Use search endpoint
            data = await searchRecipes(currentFilters);
            // For search results, we don't have pagination info, so simulate it
            const recipes = data.data || [];
            renderRecipes(recipes);
            updatePagination(1, recipes.length, recipes.length || 1);
        } else {
            // Use regular endpoint with pagination
            data = await fetchRecipes(currentPage, currentLimit);
            renderRecipes(data.data);
            updatePagination(data.page, data.total, data.limit);
        }

        // Show notification if using mock data
        if (USE_MOCK_DATA) {
            showMockDataNotification();
        }

        hideLoading();
    } catch (error) {
        hideLoading();
        showError('Failed to load recipes. Please check your connection and try again.');
        console.error('Error loading recipes:', error);
    }
}

// Show notification when using mock data
function showMockDataNotification() {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.mock-data-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'mock-data-notification';
    notification.innerHTML = `
        <div style="background: #e3f2fd; border: 1px solid #2196f3; color: #1565c0; padding: 15px; border-radius: 8px; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-info-circle"></i>
            <div>
                <strong>Demo Mode:</strong> Using sample data since the API server is not running.
                <span style="font-size: 14px; opacity: 0.8;">To use the full API, start the server with: <code>python app.py</code></span>
            </div>
        </div>
    `;

    const container = document.querySelector('.container main');
    const controls = document.querySelector('.controls');
    container.insertBefore(notification, controls);
}

// Drawer Functions
function openRecipeDrawer(recipe) {
    // Set title and cuisine
    elements.drawerTitle.textContent = `${recipe.title} - ${recipe.cuisine || 'Unknown Cuisine'}`;

    // Set description
    elements.drawerDescription.textContent = recipe.description || 'No description available.';

    // Set time information
    elements.drawerTotalTime.textContent = formatTime(recipe.total_time);
    elements.drawerPrepTime.textContent = formatTime(recipe.prep_time);
    elements.drawerCookTime.textContent = formatTime(recipe.cook_time);

    // Render ingredients
    renderIngredients(recipe.ingredients);

    // Render instructions
    renderInstructions(recipe.instructions);

    // Render nutrition information
    renderNutritionTable(recipe.nutrients);

    // Show drawer
    elements.recipeDrawer.classList.add('open');
}

function closeRecipeDrawer() {
    elements.recipeDrawer.classList.remove('open');
    // Reset time details to collapsed state
    hideElement(elements.timeDetails);
    elements.expandTimeBtn.classList.remove('expanded');
}

function toggleTimeDetails() {
    const isHidden = elements.timeDetails.classList.contains('hidden');

    if (isHidden) {
        showElement(elements.timeDetails);
        elements.expandTimeBtn.classList.add('expanded');
    } else {
        hideElement(elements.timeDetails);
        elements.expandTimeBtn.classList.remove('expanded');
    }
}

function renderIngredients(ingredients) {
    elements.drawerIngredients.innerHTML = '';

    if (!ingredients || ingredients.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No ingredients information available.';
        elements.drawerIngredients.appendChild(li);
        return;
    }

    ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        elements.drawerIngredients.appendChild(li);
    });
}

function renderInstructions(instructions) {
    elements.drawerInstructions.innerHTML = '';

    if (!instructions || instructions.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No cooking instructions available.';
        elements.drawerInstructions.appendChild(li);
        return;
    }

    instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        elements.drawerInstructions.appendChild(li);
    });
}

function renderNutritionTable(nutrients) {
    elements.nutritionTableBody.innerHTML = '';

    if (!nutrients) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="2">No nutrition information available</td>';
        elements.nutritionTableBody.appendChild(row);
        return;
    }

    // Define the order and labels for nutrition information
    const nutritionFields = [
        { key: 'calories', label: 'Calories' },
        { key: 'carbohydrateContent', label: 'Carbohydrates' },
        { key: 'cholesterolContent', label: 'Cholesterol' },
        { key: 'fiberContent', label: 'Fiber' },
        { key: 'proteinContent', label: 'Protein' },
        { key: 'saturatedFatContent', label: 'Saturated Fat' },
        { key: 'sodiumContent', label: 'Sodium' },
        { key: 'sugarContent', label: 'Sugar' },
        { key: 'fatContent', label: 'Fat' }
    ];

    nutritionFields.forEach(field => {
        if (nutrients[field.key]) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${field.label}</td>
                <td>${nutrients[field.key]}</td>
            `;
            elements.nutritionTableBody.appendChild(row);
        }
    });

    // If no nutrition data was found, show a message
    if (elements.nutritionTableBody.children.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="2">No nutrition information available</td>';
        elements.nutritionTableBody.appendChild(row);
    }
}

// Filter Functions
function updateFilters() {
    currentFilters = {
        title: elements.titleFilter.value.trim(),
        cuisine: elements.cuisineFilter.value.trim(),
        rating: elements.ratingFilter.value,
        total_time: elements.timeFilter.value
    };

    // Reset to first page when filters change
    currentPage = 1;
    loadRecipes();
}

function clearAllFilters() {
    elements.titleFilter.value = '';
    elements.cuisineFilter.value = '';
    elements.ratingFilter.value = '';
    elements.timeFilter.value = '';

    currentFilters = {};
    currentPage = 1;
    loadRecipes();
}

// Event Listeners
function setupEventListeners() {
    // Pagination controls
    elements.prevPage.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            loadRecipes();
        }
    });

    elements.nextPage.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            loadRecipes();
        }
    });

    // Results per page
    elements.resultsPerPage.addEventListener('change', (e) => {
        currentLimit = parseInt(e.target.value);
        currentPage = 1; // Reset to first page
        loadRecipes();
    });

    // Filter inputs with debouncing
    let filterTimeout;
    const debounceFilters = () => {
        clearTimeout(filterTimeout);
        filterTimeout = setTimeout(updateFilters, 500);
    };

    elements.titleFilter.addEventListener('input', debounceFilters);
    elements.cuisineFilter.addEventListener('input', debounceFilters);
    elements.ratingFilter.addEventListener('change', updateFilters);
    elements.timeFilter.addEventListener('change', updateFilters);

    // Clear filters button
    elements.clearFilters.addEventListener('click', clearAllFilters);

    // Drawer controls
    elements.closeDrawer.addEventListener('click', closeRecipeDrawer);
    elements.expandTimeBtn.addEventListener('click', toggleTimeDetails);

    // Close drawer when clicking outside
    elements.recipeDrawer.addEventListener('click', (e) => {
        if (e.target === elements.recipeDrawer) {
            closeRecipeDrawer();
        }
    });

    // Close drawer with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.recipeDrawer.classList.contains('open')) {
            closeRecipeDrawer();
        }
    });

    // Recipe row clicks - fetch full recipe details
    elements.recipesTableBody.addEventListener('click', async (e) => {
        const row = e.target.closest('tr');
        if (row && row.dataset.recipeId) {
            const recipeId = parseInt(row.dataset.recipeId);

            // Try to fetch full recipe details from API
            try {
                const response = await fetch(`/api/recipes/${recipeId}`);
                if (response.ok) {
                    const fullRecipe = await response.json();
                    openRecipeDrawer(fullRecipe);
                } else {
                    // Fallback to current recipe data
                    const recipe = currentRecipes.find(r => r.id === recipeId);
                    if (recipe) {
                        openRecipeDrawer(recipe);
                    }
                }
            } catch (error) {
                console.warn('Failed to fetch full recipe details:', error);
                // Fallback to current recipe data
                const recipe = currentRecipes.find(r => r.id === recipeId);
                if (recipe) {
                    openRecipeDrawer(recipe);
                }
            }
        }
    });
}

// Initialize the application
function init() {
    setupEventListeners();
    loadRecipes();
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);