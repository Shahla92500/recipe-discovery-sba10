import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FavoriteContext } from "../context/FavoriteContext";

function RecipeDetailPage() {
  const { addFavorite } = useContext(FavoriteContext);
  const { idMeal } = useParams();
  const navigate = useNavigate();    
  const [recipe, setRecipe] = useState<any>(null); // keep it simple for now

  useEffect(() => {
    if (!idMeal) return;

    const fetchRecipe = async () => {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
        );
        const data = await response.json();
        console.log(data);
        // TheMealDB returns { meals: [...] }
        setRecipe(data.meals?.[0] ?? null);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRecipe();
  }, [idMeal]);

  if (!recipe) return <h4>Loading.....</h4>;

  // Build ingredients + measures from dynamic keys
  const ingredients = Object.keys(recipe)
    .filter(
      (key) =>
        key.startsWith("strIngredient") &&
        recipe[key] &&
        recipe[key].trim() !== ""
    )
    .map((ingredientKey, index) => {
      const ingredient = recipe[ingredientKey];
      const measure = recipe[`strMeasure${index + 1}`];
      return { ingredient, measure, key: ingredientKey };
    });

  return (
    <>
      <button onClick={() => navigate(-1)}>⬅ Back</button>
      <h2>{recipe.strMeal}</h2>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />

      <h3>Ingredients</h3>
      <ul>
        {ingredients.map(({ ingredient, measure, key }) => (
          <li key={key}>
            {ingredient} - {measure}
          </li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <p>{recipe.strInstructions}</p>

      <button onClick={() => addFavorite(recipe.idMeal)}>
        Add to Favorite
      </button>
    </>
  );
}

export default RecipeDetailPage;