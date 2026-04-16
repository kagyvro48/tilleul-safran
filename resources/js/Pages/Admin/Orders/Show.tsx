import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Package, MapPin, CreditCard } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatCad } from '../../../lib/currency';

interface OrderItem {
  id: number;
  product_name: string;
  price: number;
  quantity: number;
  total: number;
}

interface OrderData {
  id: number;
  order_number: string;
  status: string;
  status_label: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  shipping_method: string;
  subtotal: number;
  shipping_cost: number;
  total: number;
  notes: string | null;
  created_at: string;
  items: OrderItem[];
}

interface Props {
  order: OrderData;
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

const statusOptions = [
  { value: 'pending', label: 'En attente' },
  { value: 'processing', label: 'En traitement' },
  { value: 'shipped', label: 'Expédiée' },
  { value: 'delivered', label: 'Livrée' },
  { value: 'cancelled', label: 'Annulée' },
];

const shippingLabels: Record<string, string> = {
  standard: 'Livraison standard (3-5 jours)',
  express: 'Livraison express (1-2 jours)',
  relay: 'Point relais (3-5 jours)',
};

function OrderShow({ order }: Props) {
  const { data, setData, put, processing } = useForm({
    status: order.status,
  });

  const handleStatusUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/admin/commandes/${order.id}/statut`);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/commandes" className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Commande {order.order_number}
            </h1>
            <p className="text-sm text-gray-500">Passée le {order.created_at}</p>
          </div>
        </div>
        <span className={`self-start sm:self-auto inline-block px-3 py-1.5 rounded-full text-sm font-medium ${statusColors[order.status] || 'bg-gray-100'}`}>
          {order.status_label}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Order items */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4 sm:p-5 border-b">
              <h2 className="font-bold text-gray-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-gray-400" />
                Articles ({order.items.length})
              </h2>
            </div>
            <div className="divide-y">
              {order.items.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">{item.product_name}</p>
                    <p className="text-sm text-gray-500">
                      {formatCad(Number(item.price))} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-gray-900 flex-shrink-0">
                    {formatCad(Number(item.total))}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-4 sm:p-5 border-t bg-gray-50 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Sous-total</span>
                <span className="tabular-nums">{formatCad(Number(order.subtotal))}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Livraison</span>
                <span className="tabular-nums">
                  {Number(order.shipping_cost) === 0 ? 'Gratuite' : formatCad(Number(order.shipping_cost))}
                </span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t">
                <span>Total (CAD)</span>
                <span className="tabular-nums">{formatCad(Number(order.total))}</span>
              </div>
            </div>
          </div>

          {/* Shipping info */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-5">
            <h2 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-gray-400" />
              Adresse de livraison
            </h2>
            <div className="text-sm text-gray-700 space-y-1">
              <p className="font-medium">{order.first_name} {order.last_name}</p>
              <p>{order.address}</p>
              <p>{order.postal_code} {order.city}</p>
              <p>{order.country}</p>
              {order.phone && <p className="mt-2">Tél: {order.phone}</p>}
              <p>Email: {order.email}</p>
              <p className="mt-2 text-gray-500">
                {shippingLabels[order.shipping_method] || order.shipping_method}
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar - status update */}
        <div className="space-y-4 sm:space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-5">
            <h2 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-gray-400" />
              Mettre à jour le statut
            </h2>
            <form onSubmit={handleStatusUpdate} className="space-y-3">
              <select
                value={data.status}
                onChange={(e) => setData('status', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <button
                type="submit"
                disabled={processing || data.status === order.status}
                className="w-full px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                {processing ? 'Mise à jour...' : 'Mettre à jour'}
              </button>
            </form>
          </div>

          {order.notes && (
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-5">
              <h2 className="font-bold text-gray-900 mb-2">Notes</h2>
              <p className="text-sm text-gray-600">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

OrderShow.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default OrderShow;
