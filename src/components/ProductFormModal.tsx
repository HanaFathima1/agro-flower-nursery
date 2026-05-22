import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../types';

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    category: string;
    quantity: number;
    price: number;
    costPrice: number;
  }) => void;
  product?: Product | null;
}

const categories = [
  'Indoor Plants',
  'Outdoor Plants',
  'Succulents',
  'Flowering',
  'Herbs',
  'Pots & Planters',
  'Soil & Fertilizer',
  'Tools',
  'Other',
];

export function ProductFormModal({
  open,
  onClose,
  onSubmit,
  product,
}: ProductFormModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');

  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategory(product.category);
      setQuantity(String(product.quantity));
      setPrice(String(product.price));
      setCostPrice(String(product.costPrice));
    } else {
      setName('');
      setCategory(categories[0]);
      setQuantity('');
      setPrice('');
      setCostPrice('');
    }
  }, [product, open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      category,
      quantity: Number(quantity) || 0,
      price: Number(price) || 0,
      costPrice: Number(costPrice) || 0,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-earth-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-earth-200">
          <h2 className="font-display text-xl font-semibold text-earth-900">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-earth-100 text-earth-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-earth-800 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Monstera Deliciosa"
              className="w-full px-4 py-2.5 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 focus:border-leaf-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-earth-800 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 outline-none bg-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-earth-800 mb-1">
                Quantity in Stock *
              </label>
              <input
                type="number"
                min="0"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-800 mb-1">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-earth-800 mb-1">
              Cost Price (₹) — for profit calculation
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={costPrice}
              onChange={(e) => setCostPrice(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 outline-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-earth-200 text-earth-800 hover:bg-earth-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-leaf-600 text-white hover:bg-leaf-700 font-medium shadow-lg shadow-leaf-600/25"
            >
              {product ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
