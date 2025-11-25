import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function CategoryPage() {
  const { categoryName } = useParams();

  const [recipes, setRecipes] = useState<any[] | null>(null);
  const navigate = useNavigate();   

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`,
        );
        const data = await response.json();
        console.log(data);
        setRecipes(data.meals);
      } catch (e) {
        console.error(e);
      }
    };

    fetchRecipes();
  }, [categoryName]);

  return (
    <main>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>Category: {categoryName}</h2>

      {recipes &&
        recipes.map((recipe) => (
          <Link key={recipe.idMeal} to={`/recipe/${recipe.idMeal}`}>
            <h3>{recipe.strMeal}</h3>
            <img
              src={recipe.strMealThumb}
              alt={`Recipe image for ${recipe.strMeal}`}
            />
          </Link>
        ))}
    </main>
  );
}

export default CategoryPage;