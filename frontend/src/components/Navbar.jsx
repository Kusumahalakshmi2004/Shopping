import { ShoppingBag, ShoppingCart, History, LogOut } from 'lucide-react';

export default function Navbar({ onCart, onOrders, onLogout, cartCount }) {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        <div className="flex items-center gap-2 text-indigo-600 font-semibold">
          <ShoppingBag className="w-6 h-6" />
          <span>Shopping Cart</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onCart}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="bg-indigo-600 text-white text-xs font-medium px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={onOrders}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700"
          >
            <History className="w-5 h-5" />
            <span>Order History</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-50 text-red-600"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
