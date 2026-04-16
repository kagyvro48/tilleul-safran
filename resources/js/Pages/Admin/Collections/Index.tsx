import { Link, router, usePage } from '@inertiajs/react';
import { Plus, Edit, Trash2, Library } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface CollectionRow {
  id: number;
  name: string;
  slug: string;
  category_id: number;
  category_name: string;
  image: string | null;
  is_active: boolean;
  sort_order: number;
  products_count: number;
}

interface CategoryOpt {
  id: number;
  name: string;
}

interface Flash {
  success?: string;
  error?: string;
}

interface PageProps {
  flash?: Flash;
}

interface Props {
  collections: CollectionRow[];
  categories: CategoryOpt[];
  filters: { category_id?: string };
}

function CollectionsIndex({ collections, categories, filters }: Props) {
  const { flash } = usePage().props as unknown as PageProps;

  const handleFilter = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const category_id = fd.get('category_id') as string;
    router.get('/admin/collections', category_id ? { category_id } : {}, { preserveState: true });
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`Supprimer la collection « ${name} » ?`)) {
      router.delete(`/admin/collections/${id}`);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {flash?.success && (
        <div className="rounded-xl bg-emerald-50 text-emerald-800 text-sm px-4 py-3 border border-emerald-100">
          {flash.success}
        </div>
      )}
      {flash?.error && (
        <div className="rounded-xl bg-red-50 text-red-800 text-sm px-4 py-3 border border-red-100">
          {flash.error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Collections</h1>
          <p className="text-sm text-gray-500">
            Table <code className="text-xs bg-gray-100 px-1 rounded">collections</code> — liées à un type (
            <code className="text-xs bg-gray-100 px-1 rounded">category_id</code>)
          </p>
        </div>
        <Link
          href={
            filters.category_id
              ? `/admin/collections/creer?category_id=${filters.category_id}`
              : '/admin/collections/creer'
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouvelle collection
        </Link>
      </div>

      <form onSubmit={handleFilter} className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-600 mb-1">Filtrer par type</label>
          <select
            name="category_id"
            defaultValue={filters.category_id || ''}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Tous les types</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-900 transition-colors"
        >
          Filtrer
        </button>
        <Link
          href="/admin/collections"
          className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 text-center"
        >
          Réinitialiser
        </Link>
      </form>

      {collections.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12 text-center">
          <Library className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Aucune collection</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Type</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Collection</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 hidden md:table-cell">Slug</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700">Produits</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-28">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {collections.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/80">
                    <td className="px-4 py-3 text-gray-800">{row.category_name}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {row.image && (
                          <img src={row.image} alt="" className="w-9 h-9 rounded object-cover border border-gray-100" />
                        )}
                        <span className="font-medium text-gray-900">{row.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 font-mono hidden md:table-cell">{row.slug}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{row.products_count}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/collections/${row.id}/modifier`}
                          className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id, row.name)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
        </div>
      )}
    </div>
  );
}

CollectionsIndex.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default CollectionsIndex;
