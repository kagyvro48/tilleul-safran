import { Link } from '@inertiajs/react';
import { Package, FolderTree, Library, ShoppingCart, Users, TrendingUp, Clock } from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';
import { formatCad } from '../../lib/currency';

interface Stats {
  products: number;
  categories: number;
  collections: number;
  orders: number;
  users: number;
  revenue: number;
  pendingOrders: number;
}

interface RecentOrder {
  id: number;
  order_number: string;
  customer: string;
  email: string;
  total: number;
  status: string;
  status_label: string;
  created_at: string;
}

interface Props {
  stats: Stats;
  recentOrders: RecentOrder[];
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

function Dashboard({ stats, recentOrders }: Props) {
  const statCards = [
    { label: 'Produits', value: stats.products, icon: Package, color: 'bg-blue-500', href: '/admin/produits' },
    { label: 'Catégories', value: stats.categories, icon: FolderTree, color: 'bg-purple-500', href: '/admin/categories' },
    { label: 'Collections', value: stats.collections, icon: Library, color: 'bg-indigo-500', href: '/admin/collections' },
    { label: 'Commandes', value: stats.orders, icon: ShoppingCart, color: 'bg-amber-500', href: '/admin/commandes' },
    { label: 'Clients', value: stats.users, icon: Users, color: 'bg-emerald-500', href: '#' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-sm text-gray-500 mt-1">Vue d'ensemble de votre boutique</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-white rounded-xl shadow-sm p-4 sm:p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className={`${stat.color} p-2 sm:p-2.5 rounded-lg`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">{stat.label}</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Revenue + Pending */}
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-sm p-5 sm:p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm font-medium text-emerald-100">Chiffre d'affaires</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold tabular-nums">{formatCad(Number(stats.revenue))}</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-sm p-5 sm:p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm font-medium text-amber-100">Commandes en attente</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold">{stats.pendingOrders}</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex items-center justify-between p-4 sm:p-5 border-b">
          <h2 className="text-base sm:text-lg font-bold text-gray-900">Dernières commandes</h2>
          <Link
            href="/admin/commandes"
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Voir tout
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <ShoppingCart className="w-10 h-10 mx-auto mb-3 text-gray-300" />
            <p>Aucune commande pour le moment</p>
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
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/commandes/${order.id}`}
                        className="font-medium text-emerald-600 hover:text-emerald-700"
                      >
                        {order.order_number}
                      </Link>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-gray-700">{order.customer}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900 tabular-nums">{formatCad(Number(order.total))}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                        {order.status_label}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-500">{order.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

Dashboard.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default Dashboard;
