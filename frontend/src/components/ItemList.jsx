import { useEffect, useState } from 'react';
import api from '../api';
import { Plus } from 'lucide-react';

export default function ItemList({ onAddToCart }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/items').then(({ data }) => {
      setItems(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center text-slate-500">
        Loading items...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold text-slate-800 mb-6">All Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="font-medium text-slate-800">{item.name}</h3>
            {item.description && (
              <p className="text-sm text-slate-500 mt-1">{item.description}</p>
            )}
            <p className="mt-2 text-indigo-600 font-semibold">${item.price?.toFixed(2)}</p>
            <button
              onClick={() => onAddToCart(item._id)}
              className="mt-3 w-full flex items-center justify-center gap-2 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
            >
              <Plus className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <p className="text-slate-500 text-center py-8">No items available. Seed the backend first.</p>
      )}
    </div>
  );
}
