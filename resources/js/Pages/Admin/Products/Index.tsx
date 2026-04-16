import { Link, router } from '@inertiajs/react';
import { Plus, Search, Edit, Trash2, Package } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatCad } from '../../../lib/currency';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  original_price: number | null;
  image: string | null;
  category: string | null;
  collection_id: number;
  in_stock: boolean;
  stock_quantity: number;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
}

interface CollectionFilter {
  id: number;
  name: string;
  label: string;
}

interface Props {
  products: {
    data: Product[];
    links: any[];
    current_page: number;
    last_page: number;
  };
  collections: CollectionFilter[];
  filters: {
    search?: string;
    collection?: string;
  };
}

function ProductsIndex({ products, collections, filters }: Props) {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    router.get('/admin/produits', {
      search: formData.get('search') as string,
      collection: formData.get('collection') as string,
    }, { preserveState: true });
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`Supprimer le produit "${name}" ?`)) {
      router.delete(`/admin/produits/${id}`);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Produits</h1>
          <p className="text-sm text-gray-500">{products.data.length} produit(s) sur cette page</p>
        </div>
        <Link
          href="/admin/produits/creer"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau produit
        </Link>
      </div>

      {/* Filters */}
      <form onSubmit={handleSearch} className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            name="search"
            defaultValue={filters.search || ''}
            placeholder="Rechercher un produit..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <select
          name="collection"
          defaultValue={filters.collection || ''}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">Toutes les collections</option>
          {collections.map((col) => (
            <option key={col.id} value={col.id}>{col.label}</option>
          ))}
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
        {products.data.length === 0 ? (
          <div className="p-8 sm:p-12 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucun produit trouvé</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-500">Produit</th>
                  <th className="px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Catégorie</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Prix</th>
                  <th className="px-4 py-3 font-medium text-gray-500 hidden sm:table-cell">Stock</th>
                  <th className="px-4 py-3 font-medium text-gray-500 hidden lg:table-cell">Statut</th>
                  <th className="px-4 py-3 font-medium text-gray-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.data.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="w-5 h-5 text-gray-300" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate max-w-[150px] sm:max-w-[250px]">{product.name}</p>
                          <p className="text-xs text-gray-500 md:hidden">{product.category || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-600">{product.category || '—'}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-gray-900 tabular-nums">{formatCad(Number(product.price))}</span>
                      {product.original_price != null && Number(product.original_price) > 0 && (
                        <span className="block text-xs text-gray-400 line-through tabular-nums">
                          {formatCad(Number(product.original_price))}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        product.in_stock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {product.in_stock ? `En stock (${product.stock_quantity})` : 'Rupture'}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="flex gap-1.5">
                        {product.is_active && (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">Actif</span>
                        )}
                        {product.is_featured && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">Vedette</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/produits/${product.id}/modifier`}
                          className="p-2 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {products.last_page > 1 && (
          <div className="flex items-center justify-center gap-1 p-4 border-t">
            {products.links.map((link: any, i: number) => (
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

ProductsIndex.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default ProductsIndex;
