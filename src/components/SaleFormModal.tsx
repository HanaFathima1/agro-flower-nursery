import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { format } from 'date-fns';

interface LineItem {
  productId: string;
  quantity: number;
  pricePerUnit: number;
}

interface SaleFormModalProps {
  open: boolean;
  onClose: () => void;
}

export function SaleFormModal({ open, onClose }: SaleFormModalProps) {
  const { products, recordSale } = useShop();
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [lines, setLines] = useState<LineItem[]>([
    { productId: '', quantity: 1, pricePerUnit: 0 },
  ]);

  if (!open) return null;

  const availableProducts = products.filter((p) => p.quantity > 0);

  const addLine = () => {
    setLines([...lines, { productId: '', quantity: 1, pricePerUnit: 0 }]);
  };

  const removeLine = (index: number) => {
    if (lines.length > 1) setLines(lines.filter((_, i) => i !== index));
  };

  const updateLine = (index: number, field: keyof LineItem, value: string | number) => {
    const updated = [...lines];
    if (field === 'productId') {
      const product = products.find((p) => p.id === value);
      updated[index] = {
        ...updated[index],
        productId: value as string,
        pricePerUnit: product?.price ?? 0,
      };
    } else {
      updated[index] = { ...updated[index], [field]: Number(value) || 0 };
    }
    setLines(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validLines = lines.filter((l) => l.productId && l.quantity > 0);
    if (validLines.length === 0) return;

    const items = validLines.map((line) => {
      const product = products.find((p) => p.id === line.productId)!;
      return {
        productId: line.productId,
        productName: product.name,
        quantity: line.quantity,
        pricePerUnit: line.pricePerUnit,
        costPerUnit: product.costPrice,
      };
    });

    recordSale(date, items);
    setLines([{ productId: '', quantity: 1, pricePerUnit: 0 }]);
    setDate(format(new Date(), 'yyyy-MM-dd'));
    onClose();
  };

  const total = lines.reduce((sum, line) => {
    if (!line.productId) return sum;
    return sum + line.quantity * line.pricePerUnit;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-earth-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-earth-200 sticky top-0 bg-white z-10">
          <h2 className="font-display text-xl font-semibold text-earth-900">
            Record Daily Sale
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-earth-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-earth-800 mb-1">
              Sale Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 outline-none"
            />
          </div>

          {availableProducts.length === 0 ? (
            <p className="text-amber-700 bg-amber-50 p-4 rounded-xl text-sm">
              No products in stock. Add products in Inventory first.
            </p>
          ) : (
            <>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-earth-800">
                  Products Sold
                </label>
                {lines.map((line, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap gap-2 items-end p-3 bg-earth-50 rounded-xl"
                  >
                    <div className="flex-1 min-w-[140px]">
                      <select
                        required
                        value={line.productId}
                        onChange={(e) =>
                          updateLine(index, 'productId', e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-earth-200 text-sm"
                      >
                        <option value="">Select product</option>
                        {availableProducts.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} (stock: {p.quantity})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="w-20">
                      <input
                        type="number"
                        min="1"
                        placeholder="Qty"
                        value={line.quantity || ''}
                        onChange={(e) =>
                          updateLine(index, 'quantity', e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-earth-200 text-sm"
                      />
                    </div>
                    <div className="w-24">
                      <input
                        type="number"
                        min="0"
                        placeholder="Price"
                        value={line.pricePerUnit || ''}
                        onChange={(e) =>
                          updateLine(index, 'pricePerUnit', e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-earth-200 text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(index)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addLine}
                  className="flex items-center gap-2 text-sm text-leaf-700 hover:text-leaf-800 font-medium"
                >
                  <Plus className="w-4 h-4" /> Add another product
                </button>
              </div>

              <div className="bg-leaf-50 rounded-xl p-4 border border-leaf-200">
                <p className="text-sm text-leaf-800">Total for this sale</p>
                <p className="text-2xl font-bold text-leaf-900 font-display">
                  ₹{total.toLocaleString('en-IN')}
                </p>
              </div>
            </>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-earth-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={availableProducts.length === 0}
              className="flex-1 px-4 py-2.5 rounded-xl bg-leaf-600 text-white hover:bg-leaf-700 font-medium disabled:opacity-50"
            >
              Save Sale
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
