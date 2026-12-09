var meals = [
  {
    name: "Grilled Chicken",
    description: "Juicy grilled chicken with herbs and roasted vegetables",
    image: "images/chicken.jpg",
    difficulty: "Medium",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviews: 245,
    prepTime: 20,
    cookTime: 40,
    servings: 3,

    ingredients: ["500g chicken breast", "2 tablespoons olive oil", "2 cloves garlic", "1 teaspoon salt", "1 teaspoon black pepper", "1 teaspoon paprika", "1 lemon", "Mixed vegetables"],

    instructions: [
      "Preheat the grill to medium-high heat.",
      "Mix olive oil, garlic, lemon juice, and spices.",
      "Coat the chicken with the marinade.",
      "Grill the chicken until fully cooked.",
      "Roast the vegetables until tender.",
      "Serve the chicken with roasted vegetables.",
    ],

    nutrition: {
      calories: 420,
      protein: 42,
      carbs: 18,
      fat: 20,
      fiber: 4,
      sodium: 620,
    },

    tips: ["Marinate the chicken for at least 30 minutes.", "Preheat the grill before adding the chicken.", "Cook chicken to an internal temperature of 74°C.", "Let the chicken rest before slicing."],
  },

  {
    name: "Italian Pasta",
    description: "Classic Italian pasta with rich tomato sauce and parmesan",
    image: "images/pasta.jpg",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.7,
    reviews: 312,
    prepTime: 15,
    cookTime: 20,
    servings: 4,

    ingredients: ["400g pasta", "2 tablespoons olive oil", "3 cloves garlic", "200g tomato sauce", "50g parmesan cheese", "1 teaspoon salt", "Fresh basil leaves", "1 teaspoon black pepper"],

    instructions: [
      "Bring a large pot of salted water to a boil.",
      "Cook the pasta according to the package instructions.",
      "Heat olive oil in a large pan.",
      "Add garlic and cook until fragrant.",
      "Add tomato sauce and simmer for 10 minutes.",
      "Mix the cooked pasta with the sauce.",
      "Serve with parmesan cheese and fresh basil.",
    ],

    nutrition: {
      calories: 480,
      protein: 18,
      carbs: 72,
      fat: 14,
      fiber: 6,
      sodium: 580,
    },

    tips: ["Cook the pasta until al dente.", "Save some pasta water to adjust the sauce.", "Use freshly grated parmesan cheese.", "Add fresh basil just before serving."],
  },

  {
    name: "Classic Beef Burger",
    description: "Juicy beef burger with cheddar cheese and fresh vegetables",
    image: "images/burger.jpg",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.9,
    reviews: 428,
    prepTime: 15,
    cookTime: 15,
    servings: 2,

    ingredients: [
      "400g ground beef",
      "2 burger buns",
      "2 slices cheddar cheese",
      "1 tomato",
      "1 onion",
      "4 lettuce leaves",
      "1 teaspoon salt",
      "1 teaspoon black pepper",
      "2 tablespoons burger sauce",
    ],

    instructions: [
      "Divide the ground beef into two equal portions.",
      "Shape each portion into a burger patty.",
      "Season both sides with salt and pepper.",
      "Heat a skillet over medium-high heat.",
      "Cook the patties until fully cooked.",
      "Add cheddar cheese and allow it to melt.",
      "Toast the burger buns.",
      "Assemble the burgers with vegetables and sauce.",
    ],

    nutrition: {
      calories: 650,
      protein: 38,
      carbs: 45,
      fat: 36,
      fiber: 4,
      sodium: 890,
    },

    tips: [
      "Avoid pressing the patties while cooking.",
      "Use ground beef with around 20% fat.",
      "Cook ground beef to an internal temperature of 71°C.",
      "Toast the buns to prevent them from becoming soggy.",
    ],
  },

  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "images/stir-fry.jpg",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,

    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],

    instructions: [
      "Slice the chicken and vegetables.",
      "Mix soy sauce, oyster sauce, and sesame oil.",
      "Heat a wok over high heat.",
      "Cook the chicken until golden and fully cooked.",
      "Add garlic, ginger, and vegetables.",
      "Stir-fry for several minutes.",
      "Add the prepared sauce and mix well.",
      "Serve immediately with rice.",
    ],

    nutrition: {
      calories: 380,
      protein: 35,
      carbs: 25,
      fat: 15,
      fiber: 6,
      sodium: 780,
    },

    tips: ["Prepare all ingredients before cooking.", "Use high heat for the best texture.", "Avoid overcrowding the wok.", "Keep the vegetables slightly crunchy."],
  },

  {
    name: "Margherita Pizza",
    description: "Traditional Italian pizza with mozzarella and fresh basil",
    image: "images/pizza.jpg",
    difficulty: "Medium",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 386,
    prepTime: 25,
    cookTime: 15,
    servings: 4,

    ingredients: ["300g pizza dough", "150g tomato sauce", "200g mozzarella cheese", "Fresh basil leaves", "2 tablespoons olive oil", "1 teaspoon oregano", "1 teaspoon salt"],

    instructions: [
      "Preheat the oven to 230°C.",
      "Roll out the pizza dough.",
      "Spread tomato sauce evenly over the dough.",
      "Add mozzarella cheese and oregano.",
      "Drizzle with olive oil.",
      "Bake until the crust is golden.",
      "Add fresh basil before serving.",
    ],

    nutrition: {
      calories: 460,
      protein: 22,
      carbs: 54,
      fat: 18,
      fiber: 3,
      sodium: 720,
    },

    tips: ["Preheat the baking tray for a crispier crust.", "Avoid adding too much tomato sauce.", "Use fresh mozzarella for better flavor.", "Allow the pizza to rest before slicing."],
  },

  {
    name: "Greek Salad",
    description: "Refreshing Mediterranean salad with feta cheese and olives",
    image: "images/salad.jpg",
    difficulty: "Easy",
    cuisine: "Greek",
    rating: 4.6,
    reviews: 198,
    prepTime: 15,
    cookTime: 0,
    servings: 2,

    ingredients: ["2 large tomatoes", "1 cucumber", "1 red onion", "150g feta cheese", "100g black olives", "3 tablespoons olive oil", "1 tablespoon lemon juice", "1 teaspoon dried oregano"],

    instructions: [
      "Wash all vegetables thoroughly.",
      "Chop the tomatoes and cucumber.",
      "Slice the red onion thinly.",
      "Combine the vegetables in a large bowl.",
      "Add feta cheese and olives.",
      "Mix olive oil, lemon juice, and oregano.",
      "Pour the dressing over the salad and serve.",
    ],

    nutrition: {
      calories: 320,
      protein: 12,
      carbs: 16,
      fat: 24,
      fiber: 5,
      sodium: 680,
    },

    tips: ["Use ripe tomatoes for better flavor.", "Choose good-quality extra virgin olive oil.", "Add the dressing just before serving.", "Serve chilled for a refreshing taste."],
  },

  {
    name: "Garlic Butter Salmon",
    description: "Tender salmon fillets cooked with garlic, butter, and lemon",
    image: "images/salmon.jpg",
    difficulty: "Medium",
    cuisine: "European",
    rating: 4.9,
    reviews: 276,
    prepTime: 10,
    cookTime: 20,
    servings: 2,

    ingredients: ["2 salmon fillets", "3 tablespoons butter", "4 cloves garlic", "1 lemon", "1 tablespoon olive oil", "1 teaspoon salt", "1 teaspoon black pepper", "Fresh parsley"],

    instructions: [
      "Pat the salmon fillets dry.",
      "Season with salt and black pepper.",
      "Heat olive oil in a skillet.",
      "Cook the salmon skin-side down.",
      "Add butter and minced garlic.",
      "Spoon the melted butter over the salmon.",
      "Cook until the salmon reaches 63°C internally.",
      "Serve with lemon and fresh parsley.",
    ],

    nutrition: {
      calories: 510,
      protein: 40,
      carbs: 5,
      fat: 37,
      fiber: 1,
      sodium: 540,
    },

    tips: ["Dry the salmon before cooking for crispier skin.", "Do not move the salmon too early.", "Add garlic near the end to prevent burning.", "Serve with roasted vegetables or rice."],
  },

  {
    name: "Chocolate Pancakes",
    description: "Soft and fluffy chocolate pancakes with fresh berries",
    image: "images/pancakes.jpg",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.7,
    reviews: 215,
    prepTime: 10,
    cookTime: 15,
    servings: 3,

    ingredients: [
      "200g all-purpose flour",
      "250ml milk",
      "2 eggs",
      "2 tablespoons cocoa powder",
      "2 tablespoons sugar",
      "1 teaspoon baking powder",
      "2 tablespoons melted butter",
      "50g chocolate chips",
      "Fresh berries",
    ],

    instructions: [
      "Combine flour, cocoa powder, sugar, and baking powder.",
      "Whisk milk, eggs, and melted butter.",
      "Mix the wet and dry ingredients.",
      "Fold in the chocolate chips.",
      "Heat a non-stick pan over medium heat.",
      "Pour a small amount of batter into the pan.",
      "Flip when bubbles appear on the surface.",
      "Serve with fresh berries.",
    ],

    nutrition: {
      calories: 440,
      protein: 13,
      carbs: 62,
      fat: 16,
      fiber: 5,
      sodium: 340,
    },

    tips: ["Avoid overmixing the pancake batter.", "Let the batter rest for five minutes.", "Use medium heat to avoid burning.", "Add chocolate chips for extra flavor."],
  },
];



var details = document.getElementById("meal-details");
var mealRate = document.getElementById("rate");
var mealBadges = document.getElementById("meal-badges");
var mealDescription = document.getElementById("description");
var mealIngredients = document.getElementById("meal-ingredients");

var mealNutrition = document.getElementById("meal-Nutrition");
var mealChef = document.getElementById("meal-Chef");
var mealImg = document.getElementById("meal-img");
var mealInstructions = document.getElementById("meal-Instructions");
var mealWarning = document.getElementById("meal-warning")

// console.log(mealImg, details, mealRate, mealBadges, mealDescription, mealIngredients, mealInstructions, mealNutrition, mealChef);

function getRandomMeal() {
  var random = Math.floor(Math.random() * meals.length);
  var selectedMeal = meals[random];

  mealImg.src = selectedMeal.image;

  details.innerHTML = `
                  <div class="d-flex flex-column align-items-center">
                    <i class="fa-solid fa-clock fs-lg" style="color: rgb(255, 105, 0)"></i>
                    <p class="fg-3 fg-opacity-50">Prep Time</p>
                    <p class="fw-bold fs-md">${selectedMeal.prepTime} min</p>
                  </div>

                  <div class="d-flex flex-column align-items-center">
                    <i class="fa-solid fa-fire-burner fs-lg" style="color: rgb(251, 44, 54)"></i>
                    <p class="fg-3 fg-opacity-50">Cook Time</p>
                    <p class="fw-bold fs-md">${selectedMeal.cookTime} min</p>
                  </div>

                  <div class="d-flex flex-column align-items-center">
                    <i class="fa-solid fa-users fs-lg" style="color: rgb(43, 127, 255)"></i>
                    <p class="fg-3 fg-opacity-50">Servings</p>
                    <p class="fw-bold fs-md">${selectedMeal.servings} people</p>
                  </div>
                `;
  mealRate.innerHTML = `
                  <i class="fa-solid fa-star" style="color: rgb(255, 212, 59)"></i>
                  <p>${selectedMeal.rating}</p>
                  <p class="fg-4 fg-opacity-40" id="">(${selectedMeal.reviews} reviews)</p>
  `;
  mealBadges.innerHTML = `
                    <span class="badge badge-subtle theme-success" id="difficulty">${selectedMeal.difficulty}</span>
                    <span class="badge badge-subtle theme-primary" id="cuisine">${selectedMeal.cuisine}</span>
  `;
  mealDescription.innerHTML =`
                    <h3 class="fs-2xl fw-bold py-4">${selectedMeal.name}</h3>
                    <p class="fs-md fg-4 pb-7 fg-opacity-60" >${selectedMeal.description}</p>
  `;

  if(selectedMeal.prepTime + selectedMeal.cookTime > 45){
    mealWarning.innerHTML = `
     <div class="p-5 d-flex gap-3 align-items-center bg-FEF2F2 rounded-7 border-start border-4 b-FB2C36" >
    <i class="fa-solid fa-triangle-exclamation fs-lg" style="color: rgb(251, 44, 54);"></i>
                <div>
                  <h4 class="fs-md fg-danger">Extended Preparation Time</h4>
                  <p class="fs-sm fg-red">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                </div>
                </div>
                `
  }else{
    mealWarning.innerHTML=""
  }

  var ingredientsCartona = "";

  for(var i = 0 ; i < selectedMeal.ingredients.length ; i++){
     ingredientsCartona += `
     
              <li class="d-flex align-items-center gap-3">
                 <div class="circle-div bg-FF6900 d-flex align-items-center justify-content-center">
                 <p class="fg-white fs-md fw-semibold">${i+1}</p>
                 </div>
                <p class="fs-md fg-1">${selectedMeal.ingredients[i]}</p>
              </li>
                      
     `
  }
  mealIngredients.innerHTML = ingredientsCartona;



  var instructionsCartona ="";

  for(var i = 0 ; i < selectedMeal.instructions.length ; i++){
    instructionsCartona += `
          <li class="d-flex align-items-center gap-5">
                          <div class="instruc-div rounded-7 bg-FF6900 d-flex align-items-center justify-content-center">
                            <p class="fg-white fs-lg fw-semibold">${i+1}</p>
                          </div>
                          <p class="fs-md fw-medium fg-2 fg-opacity-70">${selectedMeal.instructions[i]}</p>
                        </li>
                  
    `
  }

  mealInstructions.innerHTML = instructionsCartona; 


  mealNutrition.innerHTML = `
                      <div class="md:col-6">
                        <div class="bg-F9FAFB p-5 rounded-6 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-3 align-items-center">
                            <div class="instruc-div bg-FFEDD4 d-flex justify-content-center align-items-center rounded-7">
                              <i class="fa-solid fa-fire" style="color: rgb(245, 73, 0)"></i>
                            </div>
                            <p class="fg-2 fw-medium">Calories</p>
                          </div>
                          <p class="fw-bold fs-lg">${selectedMeal.nutrition.calories} kcal</p>
                        </div>
                      </div>

                      <div class="md:col-6">
                        <div class="bg-F9FAFB p-5 rounded-6 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-3 align-items-center">
                            <div class="instruc-div bg-DBEAFE d-flex justify-content-center align-items-center rounded-7">
                              <i class="fa-solid fa-dumbbell" style="color: rgb(21, 93, 252)"></i>
                            </div>
                            <p class="fg-2 fw-medium">Protein</p>
                          </div>
                          <p class="fw-bold fs-lg">${selectedMeal.nutrition.protein} g</p>
                        </div>
                      </div>

                      <div class="md:col-6">
                        <div class="bg-F9FAFB p-5 rounded-6 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-3 align-items-center">
                            <div class="instruc-div bg-FEF9C2 d-flex justify-content-center align-items-center rounded-7">
                              <i class="fa-solid fa-wheat-awn" style="color: rgb(208, 135, 0)"></i>
                            </div>
                            <p class="fg-2 fw-medium">Carbohydrates</p>
                          </div>
                          <p class="fw-bold fs-lg">${selectedMeal.nutrition.carbs} g</p>
                        </div>
                      </div>

                      <div class="md:col-6">
                        <div class="bg-F9FAFB p-5 rounded-6 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-3 align-items-center">
                            <div class="instruc-div bg-FFE2E2 d-flex justify-content-center align-items-center rounded-7">
                              <i class="fa-solid fa-droplet" style="color: rgb(231, 0, 11)"></i>
                            </div>
                            <p class="fg-2 fw-medium">Fat</p>
                          </div>
                          <p class="fw-bold fs-lg">${selectedMeal.nutrition.fat} g</p>
                        </div>
                      </div>

                      <div class="md:col-6">
                        <div class="bg-F9FAFB p-5 rounded-6 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-3 align-items-center">
                            <div class="instruc-div bg-DBFCE7 d-flex justify-content-center align-items-center rounded-7">
                              <i class="fa-solid fa-seedling" style="color: rgb(0, 166, 62)"></i>
                            </div>
                            <p class="fg-2 fw-medium">Fiber</p>
                          </div>
                          <p class="fw-bold fs-lg">${selectedMeal.nutrition.fiber} g</p>
                        </div>
                      </div>

                      <div class="md:col-6">
                        <div class="bg-F9FAFB p-5 rounded-6 d-flex justify-content-between align-items-center">
                          <div class="d-flex gap-3 align-items-center">
                            <div class="instruc-div bg-FCE7F3 d-flex justify-content-center align-items-center rounded-7">
                              <i class="fa-solid fa-cube" style="color: rgb(230, 0, 118)"></i>
                            </div>
                            <p class="fg-2 fw-medium">Sodium</p>
                          </div>
                          <p class="fw-bold fs-lg">${selectedMeal.nutrition.sodium} mg</p>
                        </div>
                      </div>
  `

  var chefCartona = ""
  for(var i = 0 ; i < selectedMeal.tips.length ; i++){
    chefCartona += `
     <div class="p-5 rounded d-flex align-items-center gap-2 bg-FFFBEB mt-4 border-4 border-start b-FFB900">
                        <i class="fa-solid fa-circle-check" style="color: rgb(225, 113, 0)"></i>
                        <p class="fg-1">${selectedMeal.tips[i]}</p>
                      </div>
    `
  }

  mealChef.innerHTML = chefCartona;



}
getRandomMeal()