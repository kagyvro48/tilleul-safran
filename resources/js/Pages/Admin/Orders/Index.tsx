import { Link, router } from '@inertiajs/react';
import { Search, ShoppingCart, Eye } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatCad } from '../../../lib/currency';

interface Order {
  id: number;
  order_number: string;
  customer: string;
  email: string;
  total: number;
  status: string;
  status_label: string;
  items_count: number;
  created_at: string;
}

interface Props {
  orders: {
    data: Order[];
    links: any[];
    current_page: number;
    last_page: number;
  };
  filters: {
    search?: string;
    status?: string;
  };
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

function OrdersIndex({ orders, filters }: Props) {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    router.get('/admin/commandes', {
      search: formData.get('search') as string,
      status: formData.get('status') as string,
    }, { preserveState: true });
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Commandes</h1>
        <p className="text-sm text-gray-500">{orders.data.length} commande(s) sur cette page</p>
      </div>

      {/* Filters */}
      <form onSubmit={handleSearch} className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            name="search"
            defaultValue={filters.search || ''}
            placeholder="Rechercher par n° commande, client, email..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <select
          name="status"
          defaultValue={filters.status || ''}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">Tous les statuts</option>
          <option value="pending">En attente</option>
          <option value="processing">En traitement</option>
          <option value="shipped">Expédiée</option>
          <option value="delivered">Livrée</option>
          <option value="cancelled">Annulée</option>
        </select>
        <button
          type="submit"
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-900 transition-colors"
        >
          Filtrer
        </button>
      </form>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {orders.data.length === 0 ? (
          <div className="p-8 sm:p-12 text-center">
            <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucune commande trouvée</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-500">N° Commande</th>
                  <th className="px-4 py-3 font-medium text-gray-500 hidden sm:table-cell">Client</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Total</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Statut</th>
                  <th className="px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Date</th>
                  <th className="px-4 py-3 font-medium text-gray-500 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.data.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <span className="font-medium text-gray-900">{order.order_number}</span>
                      <p className="text-xs text-gray-500 sm:hidden">{order.customer}</p>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <p className="text-gray-700">{order.customer}</p>
                      <p className="text-xs text-gray-500">{order.email}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900 tabular-nums">{formatCad(Number(order.total))}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                        {order.status_label}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-500">{order.created_at}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/commandes/${order.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">Voir</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {orders.last_page > 1 && (
          <div className="flex items-center justify-center gap-1 p-4 border-t">
            {orders.links.map((link: any, i: number) => (
              <Link
                key={i}
                href={link.url || '#'}
                className={`px-3 py-1.5 rounded text-sm ${
                  link.active
                    ? 'bg-emerald-600 text-white'
                    : link.url
                      ? 'text-gray-600 hover:bg-gray-100'
                      : 'text-gray-300 cursor-not-allowed'
                }`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

OrdersIndex.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default OrdersIndex;
