var recipes = [
  // 1. Moist Banana Bread
// 4. Vegetable Curry with Coconut Milk
{
  mainInfo: {
    title: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "https://www.inspiredtaste.net/wp-content/uploads/2021/06/Vegetable-Curry-Recipe-2-1200.jpg",  // صورة عالية الجودة زي الصورة
    alt: "Bowl of hearty vegetable curry with coconut milk",
    rating: { value: 4.6, reviews: 289 },
    stats: { 
      prep: "15 min", 
      cook: "40 min", 
      servings: "4-6 people",
      prepMinutes: 15,  
      cookMinutes: 40   
    },
    tags: { difficulty: "Easy", category: "Asian" }
  },
  ingredients: [{ content: [
    "2 medium potatoes, cubed",
    "1 medium cauliflower, cut into florets",
    "2 carrots, sliced",
    "1 can (15 oz) chickpeas, drained and rinsed",
    "1 large onion, chopped",
    "3 cloves garlic, minced",
    "1 tbsp fresh ginger, grated",
    "2 tbsp curry powder",
    "1 tsp ground turmeric",
    "1 tsp ground cumin",
    "1 can (14 oz) coconut milk (full-fat)",
    "1 cup vegetable broth",
    "2 tbsp vegetable oil",
    "Salt and pepper to taste",
    "Fresh cilantro for garnish",
    "Lime wedges for serving"
  ]}],
  instructions: [{ content: [
    "Heat oil in a large pot over medium heat. Add onion and sauté until softened, about 5 minutes.",
    "Add garlic and ginger, cook for 1 minute until fragrant.",
    "Stir in curry powder, turmeric, and cumin. Cook for another minute.",
    "Add potatoes, cauliflower, carrots, and chickpeas. Stir to coat with spices.",
    "Pour in coconut milk and vegetable broth. Bring to a simmer.",
    "Cover and cook for 25-30 minutes until vegetables are tender.",
    "Season with salt and pepper. Simmer uncovered for 5-10 minutes to thicken if desired.",
    "Garnish with fresh cilantro and serve with lime wedges and rice or naan."
  ]}],
  tips: [
    "Use full-fat coconut milk for the creamiest texture",
    "Adjust spices to your taste – add chili for heat",
    "Great for meal prep – flavors improve the next day",
    "Serve over basmati rice or with warm naan bread"
  ],
  nutrition: { calories: 380, protein: "12g", carbs: "45g", fat: "20g", fiber: "10g", sodium: "720mg" }
},

  // 2. Classic Caesar Salad
  {
    mainInfo: {
      title: "Classic Caesar Salad",
      description: "Crisp romaine lettuce with homemade dressing, crunchy croutons, and shaved Parmesan",
      image: "https://www.themediterraneandish.com/wp-content/uploads/2024/04/The-Mediterranean-Dish-Caesar-Salad-LEAD-7.jpg",
      rating: { value: 4.9, reviews: 850 },
      stats: { prep: "15 min", cook: "0 min", servings: "4 people" },
      tags: { difficulty: "Easy", category: "Salad" },
      alt: "Classic Caesar salad with croutons and Parmesan"
    },
    ingredients: [{ content: [
      "2 heads romaine lettuce, chopped",
      "1 cup croutons (homemade or store-bought)",
      "½ cup freshly grated Parmesan cheese",
      "For dressing: 2 garlic cloves, minced",
      "2-3 anchovy fillets (or 1 tsp paste)",
      "2 tbsp lemon juice",
      "1 tsp Dijon mustard",
      "½ cup olive oil",
      "1 egg yolk (or 2 tbsp mayo for safety)",
      "Salt and black pepper to taste"
    ]}],
    instructions: [{ content: [
      "Make dressing: Mash garlic and anchovies. Whisk in lemon juice, mustard, and egg yolk. Slowly drizzle in olive oil while whisking.",
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large bowl. Add dressing and toss to coat evenly.",
      "Add croutons and half the Parmesan. Toss gently.",
      "Top with remaining Parmesan and fresh black pepper.",
      "Serve immediately!"
    ]}],
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress the salad until ready to serve"
    ],
    nutrition: { calories: 320, protein: "12g", carbs: "18g", fat: "22g", fiber: "3g", sodium: "680mg" }
  },

  // 3. BBQ Pulled Pork Sandwiches
  {
    mainInfo: {
      title: "Slow Cooker BBQ Pulled Pork",
      description: "Tender, juicy pulled pork in tangy BBQ sauce – perfect for sandwiches",
      image: "https://jamjarkitchen.com/wp-content/uploads/2020/07/img_0228-scaled.jpg",
      rating: { value: 4.7, reviews: 950 },
      stats: { prep: "10 min", cook: "8 hours", servings: "8 sandwiches" },
      tags: { difficulty: "Easy", category: "Main Dish" },
      alt: "BBQ pulled pork sandwich with coleslaw"
    },
    ingredients: [{ content: [
      "3-4 lb pork shoulder (butt)",
      "2 cups BBQ sauce (divided)",
      "1 cup apple cider vinegar",
      "2 tbsp brown sugar",
      "1 tbsp paprika",
      "1 tbsp garlic powder",
      "1 tsp onion powder",
      "Salt and pepper",
      "Burger buns",
      "Coleslaw for serving"
    ]}],
    instructions: [{ content: [
      "Season pork with salt, pepper, paprika, garlic, and onion powder.",
      "Place in slow cooker. Mix 1 cup BBQ sauce with vinegar and brown sugar; pour over pork.",
      "Cook on low for 8 hours or high for 5 hours.",
      "Remove pork, shred with two forks.",
      "Skim fat from juices, return shredded pork and mix with remaining 1 cup BBQ sauce.",
      "Serve on toasted buns with coleslaw."
    ]}],
    tips: [
      "Use pork shoulder for maximum tenderness",
      "Make extra – freezes well",
      "Toast buns for better texture",
      "Adjust BBQ sauce to your taste"
    ],
    nutrition: { calories: 450, protein: "35g", carbs: "40g", fat: "18g", fiber: "2g", sodium: "920mg" }
  }
];

var recCard = document.querySelector("#recCard");
var i = 0;

function GetImg() {
  var recipe = recipes[i];



var totalMinutes = recipe.mainInfo.stats.prepMinutes + recipe.mainInfo.stats.cookMinutes;
var alertHTML = "";
if (totalMinutes > 45) {
  alertHTML = `
 <div class="alert-extended  my-4 p-3 rounded-4" style="background-color: #fef4f4; border-left: 4px solid #dc3545;">
      <div class="d-flex align-items-center">
        <i class="fa-solid fa-exclamation-triangle text-danger me-3 fs-4"></i>
        <div>
          <strong class="text-danger">Extended Preparation Time</strong>
          <p class="mb-0 small text-muted">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
        </div>
      </div>
    </div>
  `;
}






  var ingredientsHTML = "";
  for (var g = 0; g < recipe.ingredients.length; g++) {
    var group = recipe.ingredients[g];
    for (var d = 0; d < group.content.length; d++) {
      var item = group.content[d];
      var number = d + 1;
      ingredientsHTML += `
        <div class="ingredient-item">
          <span class="ingredient-number">${number}</span>
          <p>${item}</p>
        </div>
      `;
    }
  }

  var instructionsHTML = "";
  for (var g = 0; g < recipe.instructions.length; g++) {
    var group = recipe.instructions[g];
    for (var s = 0; s < group.content.length; s++) {
      var step = group.content[s];
      var number = s + 1;
      instructionsHTML += `
        <div class="ingredient-item">
          <span class="ingredient-number">${number}</span>
          <p>${step}</p>
        </div>
      `;
    }
  }

  var tipsHTML = "";
  for (var t = 0; t < recipe.tips.length; t++) {
    var tip = recipe.tips[t];
    tipsHTML += `
      <div class="tip-item-card">
        <i class="fa-solid fa-circle-check tip-icon"></i>
        <p>${tip}</p>
      </div>
    `;
  }

  recCard.innerHTML = `
    <div class="row g-0 rounded-5">
      <div class="col-md-12 col-lg-5 position-relative">
        <img src="${recipe.mainInfo.image}" class="img-fluid recipe-image h-100 overflow-hidden" alt="${recipe.mainInfo.alt}" />
        <div class="rating-badge position-absolute top-0 start-0 m-4 d-flex align-items-center">
          <i class="fa-solid fa-star"></i>
          <span class="fw-bold me-1">${recipe.mainInfo.rating.value}</span>
          <span class="text-muted small">(${recipe.mainInfo.rating.reviews} reviews)</span>
        </div>
        <div class="stats-box d-flex justify-content-around">
          <div class="text-center"><i class="fa-solid fa-clock"></i><div class="prep-time-text">Prep Time</div><small>${recipe.mainInfo.stats.prep}</small></div>
          <div class="text-center border-start border-end px-3"><i class="fa-solid fa-fire"></i><div class="cook-time-text">Cook Time</div><small>${recipe.mainInfo.stats.cook}</small></div>
          <div class="text-center"><i class="fa-solid fa-users"></i><div class="servings-text">Servings</div><small>${recipe.mainInfo.stats.servings}</small></div>
        </div>
      </div>

      <div class="col-md-12 col-lg-7 p-3 right-side overflow-auto">
        <div class="d-flex justify-content-between align-items-center mb-3 top-controls">
          <div class="d-flex align-items-center">
            <span class="badge category-badge-easy me-2">${recipe.mainInfo.tags.difficulty}</span>
            <span class="badge color-ex category-badge-mediterranean">${recipe.mainInfo.tags.category}</span>
          </div>
          <div class="d-flex align-items-center gap-2 action-buttons">
            <button class="btn btn-sm action-btn me-2 color-btn"><i class="fa-solid fa-bookmark"></i></button>
            <button class="btn btn-sm action-btn color-btn"><i class="fa-solid fa-share-nodes"></i></button>
          </div>
        </div>

        <h2 class="recipe-title fw-bold">${recipe.mainInfo.title}</h2>
        <p class="text-muted recipe-description">${recipe.mainInfo.description}</p>


${alertHTML}  
<br>

<div class="recipe-container">
</div>





        <div class="recipe-container">
          <ul class="nav nav-tabs recipe-tabs justify-content-between d-flex" id="recipeTabs" role="tablist">
            <li class="nav-item" role="presentation"><button class="nav-link tab-item" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients" type="button"><i class="fa-solid fa-list me-1"></i> Ingredients</button></li>
            <li class="nav-item" role="presentation"><button class="nav-link tab-item" id="instructions-tab" data-bs-toggle="tab" data-bs-target="#instructions" type="button"><i class="fa-solid fa-book-open me-1"></i> Instructions</button></li>
            <li class="nav-item" role="presentation"><button class="nav-link tab-item" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition" type="button"><i class="fa-solid fa-chart-pie me-1"></i> Nutrition</button></li>
            <li class="nav-item" role="presentation"><button class="nav-link tab-item active" id="tips-tab" data-bs-toggle="tab" data-bs-target="#tips" type="button"><i class="fa-solid fa-lightbulb me-1"></i> Chef's Tips</button></li>
          </ul>

          <div class="tab-content recipe-content-box mt-4" id="recipeTabsContent">
            <div class="tab-pane fade" id="ingredients" role="tabpanel">${ingredientsHTML}</div>
            <div class="tab-pane fade" id="instructions" role="tabpanel">${instructionsHTML}</div>
            <div class="tab-pane fade" id="nutrition" role="tabpanel">
              <div class="nutrition-grid">
                <div class="nutrition-item"><div class="nutrition-icon-label icon-calories"><i class="fa-solid fa-fire"></i></div><p class="label">Calories</p><p class="value">${recipe.nutrition.calories}<span class="unit">kcal</span></p></div>
                <div class="nutrition-item"><div class="nutrition-icon-label icon-protein"><i class="fa-solid fa-dumbbell"></i></div><p class="label">Protein</p><p class="value">${recipe.nutrition.protein}</p></div>
                <div class="nutrition-item"><div class="nutrition-icon-label icon-carbs"><i class="fa-solid fa-wheat-awn"></i></div><p class="label">Carbohydrates</p><p class="value">${recipe.nutrition.carbs}</p></div>
                <div class="nutrition-item"><div class="nutrition-icon-label icon-fat"><i class="fa-solid fa-droplet"></i></div><p class="label">Fat</p><p class="value">${recipe.nutrition.fat}</p></div>
                <div class="nutrition-item"><div class="nutrition-icon-label icon-fiber"><i class="fa-solid fa-leaf"></i></div><p class="label">Fiber</p><p class="value">${recipe.nutrition.fiber}</p></div>
                <div class="nutrition-item"><div class="nutrition-icon-label icon-sodium"><i class="fa-solid fa-cube"></i></div><p class="label">Sodium</p><p class="value">${recipe.nutrition.sodium}</p></div>
              </div>
            </div>
            <div class="tab-pane fade show active" id="tips" role="tabpanel">
              <div class="tip-list">${tipsHTML}</div>
            </div>
          </div>
        </div>

        <hr>
        <div class="mt-5">
          <button type="button" onclick="GetImg()" class="btn try-another-btn">
            <i class="fa-solid fa-arrows-rotate"></i> Try Another Recipe
          </button>
        </div>
      </div>
    </div>
  `;

  i = (i + 1) % recipes.length;
}

GetImg();