import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productService";
import Rating from "../components/ProductPage_Components/Rating";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const data = await getProducts({});
      console.log(data.products);

      setProducts(data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <h2>Yüklənir...</h2>;
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Məhsullar</h1>
      <div className="grid grid-cols-4 gap-6">
        
        {products.map((product) => (
          
          <Link key={product.id} to={`/products/${product.id}`}>
          
          <div
            key={product.id}
            className="rounded-xl border bg-white p-4 shadow"
            >
            
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-50 w-full rounded-lg object-cover"
              />
            <h2 className="mt-3 font-semibold">{product.title}</h2>
            <div className="mt-3">
              <Rating product={product} />

              <div className="mt-3 flex items-center justify-between">
                <p className="text-lg font-bold text-blue-600">
                  {product.price} AZN
                </p>

                <p className="text-sm font-medium text-red-600">
                  {product.stock} ədəd
                </p>
              </div>
            </div>
          </div>
              </Link>
              
        ))}
      </div>
    </div>
  );
};

export default Products;
