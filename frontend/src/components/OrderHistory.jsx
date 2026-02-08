import { useEffect, useState } from 'react';
import api from '../api';
import { ArrowLeft } from 'lucide-react';

export default function OrderHistory({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders').then(({ data }) => {
      setOrders(Array.isArray(data) ? data : []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center text-slate-500">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-800">Order History</h2>
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-indigo-600 hover:underline text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>
      {orders.length === 0 ? (
        <p className="text-slate-500 text-center py-8">No orders yet.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li
              key={order._id}
              className="bg-white rounded-lg border border-slate-200 p-4"
            >
              <p className="text-sm text-slate-500">
                {new Date(order.createdAt).toLocaleString()}
              </p>
              <ul className="mt-2 space-y-1">
                {(order.items || []).map((item) => (
                  <li key={item._id} className="flex justify-between text-slate-800">
                    <span>{item.name}</span>
                    <span className="text-indigo-600">${item.price?.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-medium text-slate-800">
                Total: $
                {(order.items || []).reduce((s, i) => s + (i?.price ?? 0), 0).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
