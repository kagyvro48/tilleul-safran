import { useState, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowLeft, CreditCard, Truck, Shield, Check } from 'lucide-react';
import { Button } from '../Components/ui/Button';
import { useCart } from '../context/CartContext';
import MainLayout from '../Layouts/MainLayout';
import {
  formatCad,
  shippingCostCad,
  FREE_SHIPPING_THRESHOLD_CAD,
  SHIPPING_EXPRESS_CAD,
  SHIPPING_RELAY_CAD,
  SHIPPING_STANDARD_CAD,
  type ShippingMethod,
} from '../lib/currency';

function Checkout() {
  const { cart, clearCart } = useCart();
  const [step, setStep] = useState<'info' | 'shipping' | 'payment' | 'confirmation'>('info');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Canada',
    shippingMethod: 'standard' as ShippingMethod,
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
  });

  const shippingCost = useMemo(
    () => shippingCostCad(cart.total, formData.shippingMethod),
    [cart.total, formData.shippingMethod]
  );
  const total = cart.total + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmation');
    clearCart();
  };

  if (cart.items.length === 0 && step !== 'confirmation') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-gray-900">Votre panier est vide</h1>
          <p className="text-gray-600">Ajoutez des produits avant de passer commande</p>
          <Link href="/produits">
            <Button>Voir nos produits</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-lg mx-auto text-center space-y-6 p-8">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Commande confirmée !</h1>
          <p className="text-lg text-gray-600">
            Merci pour votre commande. Vous recevrez un email de confirmation avec les détails de suivi.
          </p>
          <p className="text-sm text-gray-500">
            Numéro de commande : <span className="font-semibold">TS-{Date.now().toString().slice(-8)}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button variant="outline">Retour à l'accueil</Button>
            </Link>
            <Link href="/produits">
              <Button>Continuer mes achats</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const steps = [
    { key: 'info', label: 'Informations' },
    { key: 'shipping', label: 'Livraison' },
    { key: 'payment', label: 'Paiement' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        <Link
          href="/produits"
          className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 mb-4 sm:mb-6 transition-colors text-sm sm:text-base"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="font-medium">Continuer mes achats</span>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Passer la commande</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-6 sm:mb-8 md:mb-12">
          {steps.map((s, index) => (
            <div key={s.key} className="flex items-center">
              <div className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                step === s.key
                  ? 'bg-emerald-600 text-white'
                  : steps.indexOf(steps.find(st => st.key === step)!) > index
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-200 text-gray-500'
              }`}>
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] sm:text-xs font-bold">
                  {steps.indexOf(steps.find(st => st.key === step)!) > index ? '✓' : index + 1}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-6 sm:w-12 h-0.5 mx-1 sm:mx-2 ${
                  steps.indexOf(steps.find(st => st.key === step)!) > index
                    ? 'bg-emerald-400'
                    : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'info' && (
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Informations personnelles</h2>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Adresse *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ville *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Code postal *</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button size="lg" onClick={() => setStep('shipping')} className="flex items-center gap-2">
                    Continuer
                    <Truck className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 'shipping' && (
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Mode de livraison</h2>
                <div className="space-y-3 sm:space-y-4">
                  <label className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    formData.shippingMethod === 'standard' ? 'border-emerald-600 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="standard"
                      checked={formData.shippingMethod === 'standard'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-emerald-600"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">Livraison standard</p>
                      <p className="text-sm text-gray-600">3-5 jours ouvrés</p>
                    </div>
                    <span className="font-semibold text-gray-900 tabular-nums">
                      {cart.total >= FREE_SHIPPING_THRESHOLD_CAD ? 'Gratuite' : formatCad(SHIPPING_STANDARD_CAD)}
                    </span>
                  </label>

                  <label className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    formData.shippingMethod === 'express' ? 'border-emerald-600 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="express"
                      checked={formData.shippingMethod === 'express'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-emerald-600"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">Livraison express</p>
                      <p className="text-sm text-gray-600">1-2 jours ouvrés</p>
                    </div>
                    <span className="font-semibold text-gray-900 tabular-nums">{formatCad(SHIPPING_EXPRESS_CAD)}</span>
                  </label>

                  <label className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    formData.shippingMethod === 'relay' ? 'border-emerald-600 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="relay"
                      checked={formData.shippingMethod === 'relay'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-emerald-600"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">Point relais</p>
                      <p className="text-sm text-gray-600">3-5 jours ouvrés</p>
                    </div>
                    <span className="font-semibold text-gray-900 tabular-nums">
                      {cart.total >= FREE_SHIPPING_THRESHOLD_CAD ? 'Gratuit' : formatCad(SHIPPING_RELAY_CAD)}
                    </span>
                  </label>
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="outline" onClick={() => setStep('info')}>Retour</Button>
                  <Button size="lg" onClick={() => setStep('payment')} className="flex items-center gap-2">
                    Continuer
                    <CreditCard className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <form onSubmit={handleSubmitOrder}>
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Paiement sécurisé</h2>
                  <div className="flex items-center gap-2 mb-4 sm:mb-6 p-2.5 sm:p-3 bg-emerald-50 rounded-lg">
                    <Shield className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm text-emerald-700">Vos données sont protégées par un cryptage SSL 256-bit</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom sur la carte *</label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        placeholder="Jean Dupont"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de carte *</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date d'expiration *</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          placeholder="MM/AA"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVC *</label>
                        <input
                          type="text"
                          name="cardCvc"
                          value={formData.cardCvc}
                          onChange={handleInputChange}
                          placeholder="123"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between">
                    <Button variant="outline" type="button" onClick={() => setStep('shipping')}>Retour</Button>
                    <Button size="lg" type="submit" className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Payer {formatCad(total)}
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 sticky top-20 sm:top-24">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Résumé de la commande</h3>
              <div className="space-y-3 mb-4">
                {cart.items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-2 sm:gap-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-gray-500">Qté: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 tabular-nums">
                      {formatCad(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Sous-total</span>
                  <span className="tabular-nums">{formatCad(cart.total)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Livraison</span>
                  <span className="tabular-nums">
                    {shippingCost === 0 ? 'Gratuite' : formatCad(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t">
                  <span>Total (CAD)</span>
                  <span className="tabular-nums">{formatCad(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Checkout.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default Checkout;
