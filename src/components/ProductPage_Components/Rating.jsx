import { Star } from 'lucide-react'
import React from 'react'

const Rating = ({product}) => {
    const rating = Math.round(product.rating)
  return (
     <div className="flex items-center"> 
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          size={16}
          className={
            index < rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }
        />
      ))}

      <span className="ml-2 text-sm text-gray-500">
        ({product.rating})
      </span>
    </div>
  );
};

export default Rating;