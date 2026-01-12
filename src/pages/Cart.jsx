import React, { useState } from 'react';
import { useShopStore, formatCurrency } from '../store/ShopContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { Trash2, CreditCard, MapPin, Truck, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { cart, removeFromCart, placeOrder } = useShopStore();
    const navigate = useNavigate();
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const total = cart.reduce((acc, item) => acc + item.price, 0);

    const handleCheckout = (e) => {
        e.preventDefault();
        placeOrder();
        navigate('/tracking');
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-16 md:py-20 text-center">
                <GlassCard className="max-w-md mx-auto p-8 md:p-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <ShoppingBag className="text-slate-400 dark:text-white/30" size={32} />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mb-2 text-slate-800 dark:text-white">Keranjang Kosong</h2>
                    <p className="text-slate-500 dark:text-white/50 mb-6 text-sm md:text-base">Belum ada barang yang ditambahkan.</p>
                    <Button onClick={() => navigate('/')}>Belanja Sekarang</Button>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-6 md:py-8 pb-20 md:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="mb-4 md:mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">
                            Keranjang Anda ({cart.length})
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-white/50 mt-1">
                            Kelola item Anda sebelum checkout
                        </p>
                    </div>

                    <AnimatePresence>
                        {cart.map((item) => (
                            <motion.div
                                key={item.cartId}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, x: -50 }}
                                layout
                            >
                                <GlassCard className="p-3 md:p-4 flex items-center gap-3 md:gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl bg-slate-200 dark:bg-black/50 flex-shrink-0"
                                    />
                                    <div className="flex-grow min-w-0">
                                        <h3 className="font-bold text-base md:text-lg text-slate-800 dark:text-white truncate">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-500 dark:text-white/50 text-xs md:text-sm">
                                            {item.category}
                                        </p>
                                        <div className="mt-2 font-bold text-blue-600 dark:text-cyan-300 text-sm md:text-base">
                                            {formatCurrency(item.price)}
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => removeFromCart(item.cartId)}
                                        className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-500/10 flex-shrink-0"
                                    >
                                        <Trash2 size={18} />
                                    </Button>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Checkout Summary */}
                <div className="lg:col-span-1">
                    <GlassCard className="p-5 md:p-6 lg:sticky lg:top-24">
                        <h3 className="text-lg md:text-xl font-bold mb-6 border-b border-slate-200 dark:border-white/10 pb-4 text-slate-800 dark:text-white">
                            Ringkasan Pesanan
                        </h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm md:text-base text-slate-600 dark:text-white/70">
                                <span>Subtotal</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                            <div className="flex justify-between text-sm md:text-base text-slate-600 dark:text-white/70">
                                <span>Ongkir</span>
                                <span className="text-green-600 dark:text-green-400 font-medium">Gratis</span>
                            </div>
                            <div className="flex justify-between text-lg md:text-xl font-bold pt-4 border-t border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
                                <span>Total</span>
                                <span className="text-blue-600 dark:text-cyan-300">{formatCurrency(total)}</span>
                            </div>
                        </div>

                        {!isCheckingOut ? (
                            <Button className="w-full py-3 text-sm md:text-base" onClick={() => setIsCheckingOut(true)}>
                                Bayar Sekarang
                            </Button>
                        ) : (
                            <motion.form
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                onSubmit={handleCheckout}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-wider text-slate-500 dark:text-white/50 font-bold">
                                        Alamat Pengiriman
                                    </label>
                                    <div className="bg-slate-50 dark:bg-black/20 rounded-xl p-3 flex items-center gap-3 border border-slate-200 dark:border-white/5">
                                        <MapPin size={18} className="text-slate-400 dark:text-white/50 flex-shrink-0" />
                                        <input
                                            required
                                            placeholder="Masukkan alamat lengkap..."
                                            className="bg-transparent w-full text-sm focus:outline-none text-slate-800 dark:text-white placeholder-slate-400"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-wider text-slate-500 dark:text-white/50 font-bold">
                                        Metode Pembayaran
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="bg-blue-50 dark:bg-cyan-500/20 border border-blue-200 dark:border-cyan-500/50 p-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-blue-700 dark:text-cyan-200">
                                            <CreditCard size={16} /> Transfer
                                        </div>
                                        <div className="bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/5 p-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-slate-500 dark:text-white/50">
                                            <Truck size={16} /> COD
                                        </div>
                                    </div>
                                </div>

                                <Button type="submit" className="w-full py-3 mt-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 border-none shadow-lg shadow-blue-500/25">
                                    Konfirmasi Pembayaran
                                </Button>
                            </motion.form>
                        )}
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

export default Cart;
