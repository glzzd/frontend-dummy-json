import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Star } from "lucide-react";
import { getRecipeById } from "../api/receiptService";

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRecipeDetails = async () => {
    try {
      const data = await getRecipeById(id);
      setRecipe(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipeDetails();
  }, []);

  if (!recipe) {
    return <h2 className="text-center mt-10">Yüklənir...</h2>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-96 object-cover rounded-xl"
      />

      <h1 className="text-3xl font-bold mt-6">{recipe.name}</h1>

      <div className="mt-4 space-y-2">
        <p>
          <strong>Mətbəx:</strong> {recipe.cuisine}
        </p>
        <p>
          <strong>Çətinlik:</strong> {recipe.difficulty}
        </p>
        <p>
          <strong>Hazırlanma vaxtı:</strong> {recipe.prepTimeMinutes} dəqiqə
        </p>
        <p>
          <strong>Bişirmə vaxtı:</strong> {recipe.cookTimeMinutes} dəqiqə
        </p>
        <p>
          <strong>Kalori:</strong> {recipe.caloriesPerServing}
        </p>
        {/* <p><strong>Reytinq:</strong> ⭐ {recipe.rating}</p> */}
        <div className="flex items-center gap-2">
          <strong>Reytinq:</strong>

          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>
                {star <= Math.round(recipe.rating) ? "⭐" : "☆"}
              </span>
            ))}
          </div>

          <span>({recipe.rating})</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">Tərkibi</h2>

      <ul className="list-disc ml-6">
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2 className="text-2xl font-bold mt-8 mb-4">Hazırlanma qaydası</h2>

      <ol className="list-decimal ml-6 space-y-2">
        {recipe.instructions.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
  );
};

export default RecipeDetails;
