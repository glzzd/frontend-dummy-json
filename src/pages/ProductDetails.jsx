import React, { use, useEffect, useEffectEvent, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../api/productService";
import { ArrowLeft, Building2, ShoppingBasket, Star, Tag } from "lucide-react";
import useCart from "../hooks/useCart";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selecetImage, setSelectedImage] = useState("");
  const [error, setError] = useState("");
  const {addToCart} = useCart()

  const fetchProduct = async () => {
    try {
      const data = await getProductById(id);
      setProduct(data);
      setSelectedImage(data.thumbnail);
    } catch (error) {
      setError("Məhsul tapılmadı");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-xl font-semibold">
        <img src="https://i.sstatic.net/kOnzy.gif" alt="" className="h-20" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col h-[70vh] items-center justify-center text-xl font-semibold">
        <h1 className="text-2xl font-bold">{error}</h1>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Geri qayıt
        </button>
      </div>
    );
  }

  const rating = Math.round(product.rating);

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate("/products")}
        className=" flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer "
      >
        <ArrowLeft size={18} /> Geri qayıt
      </button>
      
      
      <div className="grid gap-10 rounded-2xl bg-white p-8 shadow md:grid-cols-2">
        <div>
          <img
            src={selecetImage}
            alt={product.title}
            className="h-[400px] w-full rounded-xl object-cover"
          />
          <div className="mt-2 flex justify-around">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                onClick={() => setSelectedImage(image)}
                className={`h-20 w-20 cursor-pointer rounded-lg border object-cover transition ${selecetImage === image ? "border-blue-600" : "border-gray-300"}`}
              />
            ))}
          </div>
        </div>

        <div>
          <span className="rounded-full bg-blue-700 px-3 py-1 text-sm font-medium text-white">
            {product.category}
          </span>
          <h1 className="mt-4 text-4xl font-bold">{product.title}</h1>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  size={30}
                  className={
                    index < rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>

            <span>({product.rating})</span>
          </div>

          <p className="mt-6 leading-7 text-gray-600">{product.description}</p>
               {product.stock > 0 && (
              <div>
            <div className="mt-8 flex items-center gap-4">
              <span className="text-4xl font-bold text-blue-600">
                {product.price} AZN
              </span>
              <span className="rounded-lg bg-red-100 px-3 py-2 font-semibold text-red-600">
                {product.discountPercentage} % Endirim
              </span>
              <span className="rounded-lg bg-green-100 px-3 py-2 font-semibold text-green-600">
                Son {product.stock} ədəd
              </span>
            </div>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Building2 size={20} />
                <span>
                  <strong>Brand:</strong>
                  {product.brand}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Tag size={20} />
                <span>
                  <strong>Kateqoriyası:</strong>
                  {product.category}
                </span>
              </div>

              <div className="mt-10 flex gap-4">
                <button className=" flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 cursor-pointer" onClick={()=>addToCart(product)}>
                  <ShoppingBasket size={20} /> Səbətə əlavə et
                </button>
              </div>
            </div>
          </div>
          )}
        


          {product.stock <= 0 && (
            <div className="rounded-lg bg-red-100 px-3 py-2 font-semibold text-red-600">
              Məhsul Tükənib!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
