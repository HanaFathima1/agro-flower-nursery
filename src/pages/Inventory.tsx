import { useState } from 'react';
import { Plus, Pencil, Trash2, Package, Search } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductFormModal } from '../components/ProductFormModal';
import {
  formatCurrency,
  getProductProfit,
  getProductLoss,
  getUnsoldQuantity,
} from '../lib/calculations';
import type { Product } from '../types';

export function Inventory() {
  const { products, addProduct, updateProduct, deleteProduct } = useShop();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (data: {
    name: string;
    category: string;
    quantity: number;
    price: number;
    costPrice: number;
  }) => {
    if (editing) {
      updateProduct(editing.id, data);
      setEditing(null);
    } else {
      addProduct(data);
    }
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-earth-900">
            Inventory
          </h1>
          <p className="text-earth-800/70 mt-1">
            Manage all plants and items in your shop
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-leaf-600 text-white rounded-xl hover:bg-leaf-700 font-medium shadow-lg shadow-leaf-600/25"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {products.length > 0 && (
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-800/40" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-earth-200 bg-white focus:ring-2 focus:ring-leaf-500 outline-none"
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-earth-200 p-12 text-center">
          <Package className="w-16 h-16 mx-auto text-leaf-300 mb-4" />
          <h2 className="font-display text-xl font-semibold text-earth-900">
            {products.length === 0
              ? 'No products yet'
              : 'No matching products'}
          </h2>
          <p className="text-earth-800/60 mt-2 max-w-md mx-auto">
            {products.length === 0
              ? 'Start by adding your plants and shop items. Track quantity, price, profit, and more.'
              : 'Try a different search term.'}
          </p>
          {products.length === 0 && (
            <button
              onClick={openAdd}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-leaf-600 text-white rounded-xl hover:bg-leaf-700 font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Your First Product
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-earth-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-earth-50 border-b border-earth-200">
                  <th className="text-left px-4 py-3 font-semibold text-earth-800">
                    Product
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-earth-800 hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-earth-800">
                    Price
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-earth-800">
                    In Stock
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-earth-800 hidden sm:table-cell">
                    Sold
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-earth-800 hidden lg:table-cell">
                    Profit
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-earth-800 hidden lg:table-cell">
                    Unsold Value
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-earth-800 w-24">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => {
                  const profit = getProductProfit(product);
                  const loss = getProductLoss(product);
                  const unsold = getUnsoldQuantity(product);
                  return (
                    <tr
                      key={product.id}
                      className="border-b border-earth-100 hover:bg-leaf-50/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-earth-900">{product.name}</p>
                        {unsold <= 5 && unsold > 0 && (
                          <span className="text-xs text-amber-600 font-medium">
                            Low stock
                          </span>
                        )}
                        {unsold === 0 && (
                          <span className="text-xs text-rose-600 font-medium">
                            Out of stock
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-earth-800/70 hidden md:table-cell">
                        {product.category}
                      </td>
                      <td className="px-4 py-3 text-right font-medium">
                        {formatCurrency(product.price)}
                      </td>
                      <td className="px-4 py-3 text-right">{unsold}</td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        {product.quantitySold}
                      </td>
                      <td className="px-4 py-3 text-right text-leaf-700 hidden lg:table-cell">
                        {formatCurrency(profit)}
                      </td>
                      <td className="px-4 py-3 text-right text-earth-800/70 hidden lg:table-cell">
                        {formatCurrency(loss)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => openEdit(product)}
                            className="p-2 rounded-lg hover:bg-leaf-100 text-leaf-700"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          {deleteConfirm === product.id ? (
                            <div className="flex gap-1">
                              <button
                                onClick={() => {
                                  deleteProduct(product.id);
                                  setDeleteConfirm(null);
                                }}
                                className="px-2 py-1 text-xs bg-rose-600 text-white rounded"
                              >
                                Yes
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="px-2 py-1 text-xs border rounded"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(product.id)}
                              className="p-2 rounded-lg hover:bg-rose-50 text-rose-600"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ProductFormModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
        product={editing}
      />
    </div>
  );
}
