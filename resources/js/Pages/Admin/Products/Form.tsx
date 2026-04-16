import { useForm, Link, router } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { useMemo } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

interface CollectionOption {
  id: number;
  name: string;
  label: string;
}

interface ProductData {
  id?: number;
  name: string;
  slug?: string;
  collection_id: number | string;
  description: string;
  price: number | string;
  original_price: number | string;
  image: string;
  images?: string[];
  weight: string;
  tags: string[];
  benefits: string[];
  ingredients: string[];
  in_stock: boolean;
  stock_quantity: number | string;
  is_active: boolean;
  is_featured: boolean;
}

interface Props {
  collections: CollectionOption[];
  product: ProductData | null;
}

function ProductForm({ collections, product }: Props) {
  const isEditing = !!product?.id;

  const { data, setData, post, put, processing, errors } = useForm({
    name: product?.name || '',
    collection_id: product?.collection_id || '',
    description: product?.description || '',
    price: product?.price || '',
    original_price: product?.original_price || '',
    image: product?.image || '',
    weight: product?.weight || '',
    tags: product?.tags || [],
    benefits: product?.benefits || [],
    ingredients: product?.ingredients || [],
    in_stock: product?.in_stock ?? true,
    stock_quantity: product?.stock_quantity || 0,
    is_active: product?.is_active ?? true,
    is_featured: product?.is_featured ?? false,
    image_file: null as File | null,
    gallery_files: [] as File[],
  });

  const hasFiles = useMemo(
    () =>
      data.image_file !== null ||
      (Array.isArray(data.gallery_files) && data.gallery_files.length > 0),
    [data.image_file, data.gallery_files]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      if (hasFiles) {
        router.post(
          `/admin/produits/${product!.id}`,
          { ...data, _method: 'put' },
          { forceFormData: true }
        );
      } else {
        put(`/admin/produits/${product!.id}`);
      }
    } else {
      post('/admin/produits', hasFiles ? { forceFormData: true } : undefined);
    }
  };

  const handleArrayField = (field: 'tags' | 'benefits' | 'ingredients', value: string) => {
    const items = value.split(',').map((s) => s.trim()).filter(Boolean);
    setData(field, items);
  };

  const galleryPreviewUrls = useMemo(() => {
    if (!data.gallery_files?.length) return [];
    return data.gallery_files.map((f) => URL.createObjectURL(f));
  }, [data.gallery_files]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/produits"
          className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {isEditing ? 'Modifier le produit' : 'Nouveau produit'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEditing ? `Modification de « ${product!.name} »` : 'Remplissez les informations du produit'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Informations générales</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit *</label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Collection *</label>
                <select
                  value={data.collection_id}
                  onChange={(e) => setData('collection_id', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="">Sélectionner une collection</option>
                  {collections.map((col) => (
                    <option key={col.id} value={col.id}>
                      {col.label}
                    </option>
                  ))}
                </select>
                {errors.collection_id && <p className="text-xs text-red-500 mt-1">{errors.collection_id}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-800">Images</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image principale (fichier)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-800"
                    onChange={(e) => setData('image_file', e.target.files?.[0] ?? null)}
                  />
                  {errors.image_file && <p className="text-xs text-red-500 mt-1">{errors.image_file}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ou URL de l&apos;image (si pas de fichier)
                  </label>
                  <input
                    type="text"
                    value={data.image}
                    onChange={(e) => setData('image', e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                {data.image && (
                  <div className="rounded-lg border border-gray-200 overflow-hidden max-w-xs aspect-square bg-gray-50">
                    <img src={data.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Galerie (images supplémentaires)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-gray-100 file:text-gray-800"
                    onChange={(e) =>
                      setData('gallery_files', e.target.files ? Array.from(e.target.files) : [])
                    }
                  />
                  {errors['gallery_files.0'] && (
                    <p className="text-xs text-red-500 mt-1">{errors['gallery_files.0']}</p>
                  )}
                  {galleryPreviewUrls.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {galleryPreviewUrls.map((url) => (
                        <img key={url} src={url} alt="" className="w-16 h-16 object-cover rounded border" />
                      ))}
                    </div>
                  )}
                </div>
                {isEditing && product?.images && product.images.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Images déjà enregistrées</p>
                    <div className="flex flex-wrap gap-2">
                      {product.images.map((url) => (
                        <a
                          key={url}
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="block w-16 h-16 rounded border overflow-hidden bg-gray-50"
                        >
                          <img src={url} alt="" className="w-full h-full object-cover" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Détails</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags (séparés par des virgules)</label>
                <input
                  type="text"
                  value={(data.tags || []).join(', ')}
                  onChange={(e) => handleArrayField('tags', e.target.value)}
                  placeholder="Bio, Premium, Relaxant..."
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bienfaits (séparés par des virgules)</label>
                <input
                  type="text"
                  value={(data.benefits || []).join(', ')}
                  onChange={(e) => handleArrayField('benefits', e.target.value)}
                  placeholder="Riche en antioxydants..."
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ingrédients (séparés par des virgules)</label>
                <input
                  type="text"
                  value={(data.ingredients || []).join(', ')}
                  onChange={(e) => handleArrayField('ingredients', e.target.value)}
                  placeholder="Thé vert, Menthe..."
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Poids</label>
                <input
                  type="text"
                  value={data.weight}
                  onChange={(e) => setData('weight', e.target.value)}
                  placeholder="100g"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Tarification</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prix (CAD) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={data.price}
                  onChange={(e) => setData('price', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prix barré (CAD)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={data.original_price}
                  onChange={(e) => setData('original_price', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Stock</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantité en stock</label>
                <input
                  type="number"
                  min="0"
                  value={data.stock_quantity}
                  onChange={(e) => setData('stock_quantity', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.in_stock}
                  onChange={(e) => setData('in_stock', e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-sm text-gray-700">En stock</span>
              </label>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Visibilité</h2>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.is_active}
                  onChange={(e) => setData('is_active', e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-sm text-gray-700">Actif (visible sur le site)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.is_featured}
                  onChange={(e) => setData('is_featured', e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-sm text-gray-700">Produit vedette</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            >
              <Save className="w-5 h-5" />
              {processing ? 'Enregistrement...' : isEditing ? 'Mettre à jour' : 'Créer le produit'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

ProductForm.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

export default ProductForm;
