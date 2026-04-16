import { Link, router, usePage } from '@inertiajs/react';
import { Plus, Edit, Trash2, FolderTree, ChevronRight } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface CollectionRow {
  id: number;
  name: string;
  slug: string;
  products_count: number;
}

interface TypeNode {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  images: string[];
  is_active: boolean;
  sort_order: number;
  collections_count: number;
  products_count: number;
  collections: CollectionRow[];
}

interface Flash {
  success?: string;
  error?: string;
}

interface PageProps {
  types: TypeNode[];
  flash?: Flash;
}

interface Props {
  types: TypeNode[];
}

function CategoriesIndex({ types }: Props) {
  const { flash } = usePage().props as unknown as PageProps;

  const handleDeleteType = (id: number, name: string) => {
    if (confirm(`Supprimer la catégorie « ${name} » ? (Impossible s’il reste des collections.)`)) {
      router.delete(`/admin/categories/${id}`);
    }
  };

  const handleDeleteCollection = (id: number, name: string) => {
    if (confirm(`Supprimer la collection « ${name} » ?`)) {
      router.delete(`/admin/collections/${id}`);
    }
  };

  const totalCollections = types.reduce((acc, t) => acc + t.collections.length, 0);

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
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Catégories</h1>
          <p className="text-sm text-gray-500">
            {types.length} catégorie{types.length > 1 ? 's' : ''} · {totalCollections} collection{totalCollections > 1 ? 's' : ''} ·{' '}
            <Link href="/admin/collections" className="text-emerald-700 hover:underline font-medium">
              Gérer les collections
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/collections/creer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-800 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nouvelle collection
          </Link>
          <Link
            href="/admin/categories/creer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nouvelle catégorie
          </Link>
        </div>
      </div>

      <p className="text-sm text-gray-600 max-w-3xl">
        Chaque <strong>catégorie</strong> (Thés, Tisanes, Épices…) regroupe des <strong>collections</strong> (table <code className="text-xs bg-gray-100 px-1 rounded">collections</code>, lien{' '}
        <code className="text-xs bg-gray-100 px-1 rounded">category_id</code>). Le menu boutique et les filtres produits s’appuient sur cette structure.
      </p>

      <div className="space-y-6">
        {types.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12 text-center">
            <FolderTree className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Aucune catégorie</p>
          </div>
        ) : (
          types.map((type) => (
            <div key={type.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="p-4 sm:p-5 border-b border-gray-100 bg-gradient-to-r from-emerald-50/80 to-white">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {type.image && (
                    <div className="w-full sm:w-40 shrink-0 aspect-[16/10] rounded-lg overflow-hidden bg-gray-100">
                      <img src={type.image} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Catégorie</span>
                      {type.is_active ? (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">Actif</span>
                      ) : (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">Inactif</span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 mt-1">{type.name}</h2>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">{type.slug}</p>
                    {type.description && (
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{type.description}</p>
                    )}
                    <p className="text-sm text-gray-600 mt-2">
                      <span className="font-medium text-gray-900">{type.collections_count}</span> collection{type.collections_count > 1 ? 's' : ''} ·{' '}
                      <span className="font-medium text-gray-900">{type.products_count}</span> produit{type.products_count > 1 ? 's' : ''}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <Link
                        href={`/admin/collections/creer?category_id=${type.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Collection
                      </Link>
                      <Link
                        href={`/admin/categories/${type.id}/modifier`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        Modifier
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDeleteType(type.id, type.name)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-600" />
                    Collections (table collections)
                  </h3>
                  <Link
                    href={`/admin/collections?category_id=${type.id}`}
                    className="text-xs text-emerald-700 hover:underline"
                  >
                    Voir la liste filtrée
                  </Link>
                </div>
                {type.collections.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">Aucune collection pour cette catégorie.</p>
                ) : (
                  <ul className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
                    {type.collections.map((col) => (
                      <li
                        key={col.id}
                        className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 sm:px-4 bg-white hover:bg-gray-50/80 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900">{col.name}</p>
                          <p className="text-xs text-gray-500 font-mono">{col.slug}</p>
                          <p className="text-xs text-gray-600 mt-1">
                            {col.products_count} produit{col.products_count > 1 ? 's' : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            href={`/admin/collections/${col.id}/modifier`}
                            className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                            title="Modifier"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteCollection(col.id, col.name)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

CategoriesIndex.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default CategoriesIndex;
