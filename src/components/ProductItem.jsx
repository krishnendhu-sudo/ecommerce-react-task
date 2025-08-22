import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const ProductItem = ({ id, image, name, price, offer }) => {
  const { currency, isInWishlist, toggleWishlist, products } = useContext(ShopContext);
  const product = products.find((p) => p._id === id);

  const discountedPrice = offer
    ? price - (price * offer.discountPercent) / 100
    : price;

  return (
    <div className="relative group border rounded-lg p-2 hover:shadow-md transition">
      <Link className="text-gray-700 cursor-pointer" to={`/product/${id}`}>
        <div className="overflow-hidden rounded-md">
          <img
            className="hover:scale-110 transition ease-in-out"
            src={image[0]}
            alt={name}
          />
        </div>

        <p className="pt-3 pb-1 text-sm font-medium">{name}</p>

        {offer ? (
          <div className="text-sm">
            <p className="text-red-500 font-bold">{offer.label}</p>
            <p>
              <span className="line-through text-gray-500 mr-2">
                {currency}{price}
              </span>
              <span className="text-green-600 font-bold">
                {currency}{discountedPrice}
              </span>
            </p>
          </div>
        ) : (
          <p className="text-sm font-medium">
            {currency}{price}
          </p>
        )}
      </Link>

      <button
        onClick={() => toggleWishlist(product)}
        className="absolute top-2 right-2"
      >
        <Heart
          size={20}
          className={`transition ${
            isInWishlist(id) ? "fill-red-500 stroke-red-500" : "stroke-gray-500"
          }`}
        />
      </button>
    </div>
  );
};

export default ProductItem;
