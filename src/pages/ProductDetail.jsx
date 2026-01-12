import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShopStore, formatCurrency } from '../store/ShopContext';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { ArrowLeft, ShoppingCart, MapPin, Tag, ShieldCheck, Heart, MessageCircle } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, addToCart } = useShopStore();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const found = products.find(p => p.id === parseInt(id));
        if (found) {
            setProduct(found);
        } else {
            // Fallback for when direct link is visited before context loads or invalid ID
            // For static demo, we might redirect if not found after a short delay
            // For now just show "Not Found" state
        }
    }, [id, products]);

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <GlassCard className="max-w-md mx-auto p-10">
                    <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Produk Tidak Ditemukan</h2>
                    <Button onClick={() => navigate('/')} variant="outline">
                        <ArrowLeft size={16} /> Kembali ke Market
                    </Button>
                </GlassCard>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product);
        // Optional: Show feedback
    };

    const handleChat = () => {
        if (product.sellerPhone) {
            const message = encodeURIComponent(`Halo, saya tertarik dengan produk ${product.title} yang dijual di Seken Te.`);
            const whatsappUrl = `https://wa.me/${product.sellerPhone}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        } else {
            alert('Nomor penjual tidak tersedia.');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 pb-24">
            <Button
                onClick={() => navigate(-1)}
                variant="ghost"
                className="mb-6 pl-0 hover:bg-transparent hover:text-blue-600 dark:hover:text-cyan-300"
            >
                <ArrowLeft size={20} /> Kembali
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Image Section */}
                <div className="space-y-4">
                    <GlassCard className="overflow-hidden p-0 bg-white dark:bg-slate-800/50">
                        <div className="aspect-[4/3] w-full bg-slate-200 dark:bg-slate-900 overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </GlassCard>

                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {/* Mock Thumbnails */}
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-blue-500 transition-all">
                                <img src={product.image} className="w-full h-full object-cover opacity-80 hover:opacity-100" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-blue-600 dark:text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2 block">
                                {product.category}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                                {product.title}
                            </h1>
                        </div>
                        <Button variant="ghost" className="rounded-full p-2 text-slate-400 hover:text-red-500">
                            <Heart size={24} />
                        </Button>
                    </div>

                    <div className="flex items-center gap-4 text-slate-500 dark:text-white/60 text-sm mb-6">
                        {product.location && (
                            <div className="flex items-center gap-1">
                                <MapPin size={16} /> {product.location}
                            </div>
                        )}
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        {product.condition && (
                            <div className="flex items-center gap-1">
                                <Tag size={16} /> {product.condition}
                            </div>
                        )}
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <div className="flex items-center gap-1 text-green-500 dark:text-green-400">
                            <ShieldCheck size={16} /> Penjual Terverifikasi
                        </div>
                    </div>

                    <div className="text-4xl font-bold text-blue-600 dark:text-cyan-300 mb-8">
                        {formatCurrency(product.price)}
                    </div>

                    <GlassCard className="p-6 mb-8 bg-blue-50/50 dark:bg-white/5 border-none">
                        <h3 className="font-bold text-lg mb-3 text-slate-800 dark:text-white">Deskripsi</h3>
                        <p className="text-slate-600 dark:text-white/70 leading-relaxed whitespace-pre-line">
                            {product.description}
                            {'\n\n'}
                            Barang dijamin ori. Bisa COD sekitar lokasi. Nego tipis bensin. Siapa cepat dia dapat.
                        </p>
                    </GlassCard>

                    <div className="mt-auto flex gap-4">
                        <Button onClick={handleAddToCart} className="flex-1 py-4 text-lg">
                            <ShoppingCart className="mr-2" /> Tambah ke Keranjang
                        </Button>
                        <Button onClick={handleChat} variant="outline" className="px-6 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 dark:text-green-400 dark:border-green-400">
                            <MessageCircle className="mr-2" /> Chat Penjual
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
