
import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "../components/ProductItem";

const Wishlist = () => {
  const { wishlist } = useContext(ShopContext);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {wishlist.map((item) => (
            <ProductItem key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
