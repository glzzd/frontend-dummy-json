import { useEffect, useState } from "react";
import axios from "axios";
import RecipeCard from "../components/RecipeCard";
import { getRecipes } from "../api/receiptService";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
const [loading, setLoading] = useState(true);
 

  const fetchRecipes = async () => {
    try {
      const data = await getRecipes({})
      setRecipes(data.recipes)
      
      
    } catch (error) {
      console.log(error);
      
      
    }finally{
       setLoading(false);
    }
  }


   useEffect(() => {
    fetchRecipes();
  }, []);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Recipes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Recipes;