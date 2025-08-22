import React, { useState } from "react";
import { Button } from "@/components/ui/button"; 
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"; 
import { Input } from "@/components/ui/input";

const AdminProducts = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "iPhone 15", price: 1200, category: "Mobiles" },
    { id: 2, name: "Samsung Galaxy S23", price: 1100, category: "Mobiles" },
  ]);

  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (editingProduct) {
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id ? { ...formData, id: p.id } : p
        )
      );
    } else {
      setProducts([
        ...products,
        { ...formData, id: Date.now() }, // fake ID
      ]);
    }
    setFormData({ name: "", price: "", category: "" });
    setEditingProduct(null);
    setOpen(false);
  };

  
  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData(product);
    setOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Manage Products</h1>
        <Button onClick={() => setOpen(true)}>+ Add Product</Button>
      </div>

    
      <table className="w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">${p.price}</td>
              <td className="border p-2">{p.category}</td>
              <td className="border p-2 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(p)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "Add Product"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4 mt-4">
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Product Name"
            />
            <Input
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Price"
              type="number"
            />
            <Input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Category"
            />
          </div>

          <DialogFooter>
            <Button onClick={handleSave}>
              {editingProduct ? "Update" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminProducts;
