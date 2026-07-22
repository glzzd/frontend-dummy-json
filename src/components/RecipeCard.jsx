import { Link } from "react-router-dom";
import { Star } from "lucide-react";

const RecipeCard = ({ recipe }) => {
  return (
    <Link to={`/recipes/${recipe.id}`}>
      <div className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-52 object-cover"
        />

        <div className="p-4">
          <h2 className="font-bold text-lg">{recipe.name}</h2>

          <p>{recipe.cuisine}</p>

          {/* <p>⭐ {recipe.rating}</p> */}
          <div className="flex items-center gap-1">
  {[1,2,3,4,5].map((star)=>(
    <Star
      key={star}
      size={18}
      fill={
        star <= Math.round(recipe.rating)
          ? "#facc15"
          : "none"
      }
      className="text-yellow-400"
    />
  ))}

  <span className="ml-2">{recipe.rating}</span>
</div>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;