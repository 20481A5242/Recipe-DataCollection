#!/usr/bin/env python3
"""
Simple Recipe Application with 10-15 detailed recipes
"""

import json
import os
import webbrowser
import threading
import time
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

# Complete recipe data with ingredients and instructions
RECIPES_DATA = [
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
]

class RecipeHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed_path = urlparse(self.path)
        path = parsed_path.path
        query_params = parse_qs(parsed_path.query)

        # API endpoints
        if path == '/api/recipes':
            self.handle_get_recipes(query_params)
        elif path == '/api/recipes/search':
            self.handle_search_recipes(query_params)
        elif path.startswith('/api/recipes/') and path != '/api/recipes/search':
            recipe_id = path.split('/')[-1]
            self.handle_get_recipe(recipe_id)
        elif path == '/health':
            self.handle_health()
        else:
            # Serve static files
            super().do_GET()

    def handle_get_recipes(self, query_params):
        page = int(query_params.get('page', [1])[0])
        limit = int(query_params.get('limit', [15])[0])

        # Sort by rating (descending), None values last
        sorted_recipes = sorted(RECIPES_DATA, key=lambda x: x['rating'] if x['rating'] is not None else -1, reverse=True)

        start_idx = (page - 1) * limit
        end_idx = start_idx + limit
        paginated_recipes = sorted_recipes[start_idx:end_idx]

        response = {
            'page': page,
            'limit': limit,
            'total': len(RECIPES_DATA),
            'data': paginated_recipes
        }

        self.send_json_response(response)

    def handle_search_recipes(self, query_params):
        filtered_recipes = list(RECIPES_DATA)

        # Title filter
        if 'title' in query_params:
            title_filter = query_params['title'][0].lower()
            filtered_recipes = [r for r in filtered_recipes if title_filter in r['title'].lower()]

        # Cuisine filter
        if 'cuisine' in query_params:
            cuisine_filter = query_params['cuisine'][0].lower()
            filtered_recipes = [r for r in filtered_recipes if r['cuisine'] and cuisine_filter in r['cuisine'].lower()]

        # Rating filter
        if 'rating' in query_params:
            rating_filter = query_params['rating'][0]
            filtered_recipes = self.apply_numeric_filter(filtered_recipes, 'rating', rating_filter)

        # Total time filter
        if 'total_time' in query_params:
            time_filter = query_params['total_time'][0]
            filtered_recipes = self.apply_numeric_filter(filtered_recipes, 'total_time', time_filter)

        response = {'data': filtered_recipes}
        self.send_json_response(response)

    def apply_numeric_filter(self, recipes, field, filter_value):
        if filter_value.startswith('>='):
            value = float(filter_value[2:])
            return [r for r in recipes if r[field] is not None and r[field] >= value]
        elif filter_value.startswith('<='):
            value = float(filter_value[2:])
            return [r for r in recipes if r[field] is not None and r[field] <= value]
        elif filter_value.startswith('>'):
            value = float(filter_value[1:])
            return [r for r in recipes if r[field] is not None and r[field] > value]
        elif filter_value.startswith('<'):
            value = float(filter_value[1:])
            return [r for r in recipes if r[field] is not None and r[field] < value]
        else:
            try:
                value = float(filter_value)
                return [r for r in recipes if r[field] is not None and r[field] == value]
            except ValueError:
                return recipes

    def handle_get_recipe(self, recipe_id):
        try:
            recipe_id = int(recipe_id)
            recipe = next((r for r in RECIPES_DATA if r['id'] == recipe_id), None)
            if recipe:
                self.send_json_response(recipe)
            else:
                self.send_error(404, "Recipe not found")
        except ValueError:
            self.send_error(400, "Invalid recipe ID")

    def handle_health(self):
        response = {'status': 'healthy', 'message': 'Recipe API is running'}
        self.send_json_response(response)

    def send_json_response(self, data):
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

def start_server():
    """Start the HTTP server"""
    port = 8000
    server_address = ('', port)
    httpd = HTTPServer(server_address, RecipeHandler)

    print(f"🚀 Recipe API Server starting on http://localhost:{port}")
    print(f"📊 Serving {len(RECIPES_DATA)} detailed recipes")
    print(f"🌐 Frontend will open automatically...")
    print(f"⏹️  Press Ctrl+C to stop the server")

    # Open browser after a short delay
    def open_browser():
        time.sleep(2)
        webbrowser.open(f'http://localhost:{port}/index.html')

    threading.Thread(target=open_browser, daemon=True).start()

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
        httpd.shutdown()

if __name__ == "__main__":
    print("🍽️  Recipe Collection Application")
    print("=" * 40)
    print(f"📋 Total Recipes: {len(RECIPES_DATA)}")
    print("🔍 Features: Full ingredients, instructions, and nutrition info")
    start_server()
