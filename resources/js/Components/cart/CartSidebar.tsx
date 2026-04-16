import { Link } from '@inertiajs/react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
import {
  formatCad,
  FREE_SHIPPING_THRESHOLD_CAD,
  shippingCostCad,
} from '../../lib/currency';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const shipping = shippingCostCad(cart.total, 'standard');
  const grandTotal = cart.total + shipping;
  const untilFree = Math.max(0, FREE_SHIPPING_THRESHOLD_CAD - cart.total);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
        aria-hidden
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-[100vw] sm:max-w-md sm:w-[min(100vw,28rem)] bg-white shadow-2xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 truncate">Mon panier</h2>
              <p className="text-sm text-gray-600">
                {cart.itemCount} article{cart.itemCount > 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 transition-colors shrink-0"
            aria-label="Fermer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center space-y-4 max-w-xs">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Votre panier est vide</h3>
              <p className="text-gray-600 text-sm">Ajoutez des produits pour commencer</p>
              <Button onClick={onClose} variant="outline" className="rounded-xl">
                Continuer mes achats
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-3">
              {cart.items.map((item) => (
                <div key={item.product.id} className="bg-gray-50 rounded-2xl p-3 sm:p-4 flex gap-3">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-xl overflow-hidden shrink-0 border border-gray-100">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1 line-clamp-2">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 tabular-nums">{formatCad(item.product.price)}</p>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-medium tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Retirer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 p-4 sm:p-6 space-y-4 bg-white">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total</span>
                  <span className="tabular-nums font-medium text-gray-900">{formatCad(cart.total)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livraison (estimé)</span>
                  <span className="tabular-nums">
                    {shipping === 0 ? 'Gratuite' : formatCad(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-base sm:text-lg font-bold text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="tabular-nums">{formatCad(grandTotal)}</span>
                </div>
              </div>

              {untilFree > 0 && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <p className="text-sm text-amber-900">
                    Plus que <span className="font-semibold tabular-nums">{formatCad(untilFree)}</span> pour la
                    livraison standard gratuite ({formatCad(FREE_SHIPPING_THRESHOLD_CAD)} et +).
                  </p>
                </div>
              )}

              <Link href="/paiement" onClick={onClose}>
                <Button size="lg" fullWidth className="rounded-xl">
                  Valider ma commande
                </Button>
              </Link>
              <Button size="lg" variant="outline" fullWidth onClick={onClose} className="rounded-xl">
                Continuer mes achats
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
